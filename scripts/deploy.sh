#!/bin/bash
# Deploys the site without a browser: test, build, upload over SFTP, purge the Cloudflare cache, check the live pages.
#   npm run deploy              full deploy
#   npm run deploy -- --dry-run test, build and list what would be uploaded; changes nothing online
# The passwords live in the macOS Keychain (DEPLOY.md §3d), never in this repo. Nothing on the server is deleted,
# and api/config.php (server only) is never uploaded.
set -euo pipefail
cd "$(dirname "$0")/.."

DOMAIN=dragoscatana.com
SFTP_HOST=ftp-a5349bf4.registeredsite.com
SFTP_USER=claudedeploy   # rooted at the web root, so out/ goes to /, not /htdocs
KNOWN_HOSTS="$PWD/scripts/deploy_known_hosts"
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0 Safari/537.36"

fail() { echo "DEPLOY FAILED: $*" >&2; exit 1; }
secret() {
  security find-generic-password -a "$1" -s "$2" -w 2>/dev/null ||
    fail "no '$2' in the Keychain. Add it with: security add-generic-password -U -a $1 -s $2 -w"
}

DRY=""
case "${1:-}" in
  "") ;;
  --dry-run) DRY="--dry-run" ;;
  *) fail "unknown option $1" ;;
esac

command -v lftp >/dev/null || fail "lftp is missing: brew install lftp"
SFTP_PASSWORD="$(secret "$SFTP_USER" dragoscatana-sftp)"
CF_TOKEN="$(secret cloudflare dragoscatana-cf-purge)"

# What goes live must be what is committed.
if [ -z "$DRY" ] && [ -n "$(git status --porcelain --untracked-files=no)" ]; then
  fail "there are uncommitted changes; commit them first"
fi

echo "== Test and build"
npm test
npm run build
for f in index.html .htaccess sitemap.xml api/contact.php api/form-contract.json; do
  [ -s "out/$f" ] || fail "out/$f is missing after the build"
done
[ ! -e out/api/config.php ] || fail "out/api/config.php must not exist"

echo "== Upload${DRY:+ (dry run)}"
# Hashed assets first, so a new page never points to a file that isn't there yet.
LFTP_PASSWORD="$SFTP_PASSWORD" lftp <<EOF || fail "upload stopped; run the deploy again (it is safe to repeat)"
set cmd:fail-exit yes
set net:timeout 30
set net:max-retries 3
set net:reconnect-interval-base 5
set sftp:auto-confirm no
set sftp:connect-program "ssh -a -x -o StrictHostKeyChecking=yes -o UserKnownHostsFile='\"$KNOWN_HOSTS\"' -o PubkeyAuthentication=no"
open --user $SFTP_USER --env-password sftp://$SFTP_HOST
mirror -R --verbose=1 $DRY --overwrite --no-perms --parallel=4 out/_next /_next
mirror -R --verbose=1 $DRY --overwrite --no-perms --parallel=4 --transfer-all --exclude ^_next/ --exclude ^api/config\\.php\$ --exclude-glob .DS_Store out /
bye
EOF
[ -z "$DRY" ] || { echo "Dry run finished: nothing was changed online."; exit 0; }

echo "== Purge the Cloudflare cache"
cf() { printf 'header = "Authorization: Bearer %s"\n' "$CF_TOKEN" | curl -sS -m 30 -K - -H "Content-Type: application/json" "$@"; }
ZONE="$(cf "https://api.cloudflare.com/client/v4/zones?name=$DOMAIN" | node -p 'JSON.parse(require("fs").readFileSync(0,"utf8")).result?.[0]?.id ?? ""')"
[ -n "$ZONE" ] || fail "files are uploaded, but the Cloudflare zone was not found (token expired?)"
cf -X POST "https://api.cloudflare.com/client/v4/zones/$ZONE/purge_cache" --data '{"purge_everything":true}' |
  node -e 'const r=JSON.parse(require("fs").readFileSync(0,"utf8"));if(!r.success){console.error(JSON.stringify(r.errors));process.exit(1)}' ||
  fail "files are uploaded, but the cache purge failed; old pages can show for up to 2 hours"

echo "== Check the live pages"
sleep 5
UA="$UA" DOMAIN="$DOMAIN" node scripts/deploy-check.mjs || fail "files are uploaded, but the live check failed (see above)"
echo "DEPLOYED $(git rev-parse --short HEAD) to https://$DOMAIN"
