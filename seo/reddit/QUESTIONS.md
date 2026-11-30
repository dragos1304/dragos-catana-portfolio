# Întrebări reale de pe Reddit (RO): site-uri, SEO, GEO

Colectat pe 29 noiembrie 2026, ca bază pentru secțiunile de întrebări frecvente de pe dragoscatana.com.
Nimic de aici nu este încă pe site. Adăugarea în `lib/faqs.ts` sau în pagini este un pas separat, aprobat de Dragoș.

## Cum am adunat datele și cât de sigure sunt

- **Sursa:** căutare web Firecrawl cu `site:reddit.com` (21 de căutări, 44 de credite). Reddit nu se deschide în browserul încorporat, iar WebSearch îl refuză.
- **Ce am verificat:** fiecare fir de mai jos a apărut în indexul de căutare cu titlul și un fragment din postare. Citatele sunt din acele fragmente.
- **Ce NU am verificat:** nu am deschis niciun fir. Firecrawl nu poate citi paginile Reddit, iar citirea prin API-ul de date Reddit a fost blocată de verificarea de permisiuni a sesiunii. Așadar **numărul de comentarii, voturile și dacă firul mai primește răspunsuri (arhivat/blocat) sunt necunoscute**. Deschide firul înainte să răspunzi.
- **Date:** cu „~” sunt estimate după ID-ul postării (ID-urile Reddit cresc în ordine) și după reperele din fragmente, de exemplu „1y ago” sau o dată menționată în text. Pot greși cu câteva săptămâni.
- **Frecvență:** „fire” înseamnă câte fire distincte în limba română am găsit pe aceeași întrebare. Probele sunt subțiri pentru temele GEO, Google Maps și recenzii: 1–3 fire fiecare.
- Am exclus firele în engleză traduse automat de Reddit (`?tl=ro`), pentru că nu sunt scrise de români.
- Nu sunt trecute nume de utilizator.
- Răspunsurile propuse pentru fiecare fir sunt în [REPLIES.md](REPLIES.md).

## Clasament

| # | Întrebare | Fire RO | Cel mai recent | Pagina potrivită | Există deja pe site? |
|---|---|---|---|---|---|
| 1 | Cât costă un site de prezentare pentru o firmă mică? | 7 | ~iun. 2025 | /servicii/creare-website/ | Da („Cât costă un site web?”) |
| 2 | Ce platformă aleg pentru un magazin online mic? | 8 | ~mai 2026 | /servicii/creare-website/ | Parțial („Ce platformă să aleg?”) |
| 3 | De ce diferă atât de mult ofertele pentru un site? | 3 | ~iul. 2025 | /servicii/creare-website/ | Nu |
| 4 | Cum aleg un web designer ca să nu iau țeapă? | 2 | ~iul. 2025 | /servicii/creare-website/ | Parțial („Cine deține site-ul?”) |
| 5 | Pe ce platformă fac site-ul ca să apară primul în Google? | 3 | ~mai 2025 | /servicii/creare-website/ | Parțial („Site-ul va fi găsit în Google?”) |
| 6 | Agenție SEO sau freelancer? | 2 | ~aug. 2026 | /servicii/seo-vizibilitate-ai/ | Nu |
| 7 | SEO sau reclame plătite, cu buget mic? | 3 | ~oct. 2026 | /servicii/seo-vizibilitate-ai/ | Nu |
| 8 | Trebuie să mă ocup și de GEO sau ajunge SEO-ul? | 3 | ~sep. 2026 | articol GEO + /servicii/seo-vizibilitate-ai/ | Parțial („Ce este GEO sau AEO?”) |
| 9 | Cum îmi verific firma pe Google Maps? | 1 | ~nov. 2026 | articol Google Business Profile | Nu |
| 10 | Cum răspund la o recenzie negativă pe Google? | 2 | ~aug. 2026 | articol Google Business Profile | Nu |
| 11 | Merită să cumpăr recenzii Google? | 1 | ~aug. 2026 | articol Google Business Profile | Nu |
| 12 | Cum găsesc clienți online pentru o firmă mică? | 2 | ~nov. 2026 | /servicii/seo-vizibilitate-ai/ | Nu |
| 13 | Am magazin online, dar nu vin comenzi. Ce fac greșit? | 2 | ~nov. 2026 | /servicii/redesign-website/ | Nu |
| 14 | Mai are rost să plătesc pe cineva, când există AI și site-uri ieftine? | 2 | ~sep. 2026 | /servicii/creare-website/ | Nu |
| 15 | Mai merită să cumpăr articole pe site-uri mari? | 1 | ~sep. 2026 | /servicii/seo-vizibilitate-ai/ | Nu |
| 16 | Ce fac cu site-ul înainte și după un core update Google? | 3 | ~nov. 2026 | articol Search Console | Nu |
| 17 | De ce mi s-a schimbat scorul Lighthouse dacă n-am modificat nimic? | 1 | ~nov. 2026 | /lucrari/cheesy-media/ sau articolul despre site depășit | Nu |
| 18 | Cine îmi face modificări la WooCommerce dacă nu știu cod? | 1 | ~mai 2026 | /servicii/mentenanta-site/ | Parțial („Lucrezi cu WordPress?”) |
| 19 | Site pentru cabinet stomatologic: la ce să mă aștept? | 1 | ~dec. 2023 | /servicii/website-clinici-medicale/ | Parțial (întrebările AI de pe pagina de clinici) |
| 20 | Apar reclame în ChatGPT în România și mă privesc? | 1 | ~oct. 2026 | articol AI Mode / GEO | Nu |

Nu am găsit fire în română despre site-uri pentru avocați (am căutat). Pentru pagina de avocatură nu există încă dovezi de pe Reddit.

---

## 1. Cât costă un site de prezentare pentru o firmă mică?

- **Variante văzute:** „Cat m-ar costa un site personalizat de prezentare pentru o firma mica (cu tot cu host si suport)?”; „Cam cat costa sa iti faci un site?”; „Cat costa un site ca acesta?”; „Cat costa in site de prezentare?”; „Am primit oferta de a construi un website de ecommerce”.
- **Frecvență:** cea mai des întâlnită temă (7 fire, 2022–2025, mai ales în r/programare). Firele se trimit unul la altul, deci au trafic.
- **Surse:**
  - https://www.reddit.com/r/programare/comments/1lkvw40/pret_site_web_de_prezentare/ (~iun. 2025)
  - https://www.reddit.com/r/programare/comments/1hpn869/pret_pentru_in_site_de_prezentare_e_posibil_asa/ (~ian. 2025)
  - https://www.reddit.com/r/programare/comments/1ae60c6/cat_costa_un_site_ca_acesta/ (~ian. 2024)
  - https://www.reddit.com/r/programare/comments/18ceudm/cat_costa_in_site_de_prezentare/ (~dec. 2023)
  - https://www.reddit.com/r/Romania/comments/14f75xn/cam_cat_costa_sa_iti_faci_un_site/ (~iun. 2023)
  - https://www.reddit.com/r/programare/comments/uyfy8r/am_primit_oferta_de_a_construi_un_website_de/ (~mai 2022)
  - https://www.reddit.com/r/programare/comments/1lpc5zp/cei_cu_preturile_astea_la_siteuri/ (~iul. 2025)
- **Pagina:** /servicii/creare-website/ (are deja „Cât costă un site web?”). Pe prima pagină există „Cât costă un site sau optimizarea SEO?”.
- **Există deja:** da, dar răspunsul spune doar că prețul depinde de proiect. Se poate completa cu ce influențează prețul și cu costurile anuale.
- **Răspuns propus:** Prețul depinde de patru lucruri: numărul de pagini, cine scrie textele, funcțiile în plus (programări, formulare, mai multe limbi) și platforma. Pe lângă prețul de început, întreabă și ce plătești în fiecare an: domeniu, găzduire, actualizări. Nu public prețuri fixe. Primești o ofertă clară după o discuție scurtă.

## 2. Ce platformă aleg pentru un magazin online mic?

- **Variante văzute:** „Sfaturi magazin online mic (10-15 produse) – Ce platformă să aleg”; „Ce platforme E-commerce recomandati/folositi?”; „Recomandare kit / platforma magazin online usor de configurat si utilizat”; „Ce platformă vi se pare potrivită? (Shopify și MerchantPro)”; „Shopify sau Gomag, încă oscilez”; „Sa migrez pe alta platforma de e-commerce gen WooCommerce sau GoMag?”.
- **Frecvență:** 8 fire, 2020–2026, în r/programare, r/RoAntreprenoriat, r/Romania și r/robyte. Este tema cu cea mai constantă cerere, iar 4 dintre fire sunt din 2026.
- **Surse:**
  - https://www.reddit.com/r/programare/comments/1qb4kbs/sfaturi_magazin_online_mic_1015_produse_ce/ (~ian. 2026)
  - https://www.reddit.com/r/RoAntreprenoriat/comments/1tae9df/am_%C3%AEnchis_magazinul_fizic_ca_s%C4%83_mut_totul_pe/ (~mai 2026)
  - https://www.reddit.com/r/RoAntreprenoriat/comments/1t4mf85/site_propriu/ (~apr. 2026)
  - https://www.reddit.com/r/programare/comments/1r1r803/sfat_platforma_ecommerce/ (~feb. 2026)
  - https://www.reddit.com/r/programare/comments/1c0ii0c/implementare_sameday_cu_magazine_online/ (~apr. 2024)
  - https://www.reddit.com/r/programare/comments/1023kdt/recomandare_kit_platforma_magazin_online_usor_de/ (~ian. 2023)
  - https://www.reddit.com/r/robyte/comments/s1a2l6/ai_facut_vreun_magazin_online_ce_ai_folosit_tips/ (~ian. 2022)
  - https://www.reddit.com/r/Romania/comments/irvaxm/ce_platforme_ecommerce_recomandatifolositi/ (~sep. 2020)
- **Pagina:** /servicii/creare-website/ („Ce platformă să aleg?” vorbește doar despre Shopify la magazine).
- **Există deja:** parțial.
- **Răspuns propus:** Pentru un magazin mic, alegi după cât timp vrei să petreci cu partea tehnică. Shopify pornește repede și se ocupă singur de mentenanță. WooCommerce îți dă mai mult control, dar actualizările sunt treaba ta. Platformele românești, ca Gomag sau MerchantPro, vin de obicei cu curierii și facturarea locală integrate. Înainte să alegi, verifică integrarea cu curierul și cu programul de facturare și dacă îți poți exporta produsele și comenzile.

## 3. De ce diferă atât de mult ofertele pentru un site?

- **Variante văzute:** „E posibil ca firmele de IT din Romania sa ceara 3800 intre 6000 de euro + tva... Pt un simplu [site de prezentare]?”; „Ce-i cu preturile astea la site-uri?”.
- **Frecvență:** 3 fire (inclusiv cel despre prețul site-ului de prezentare, unde un comentariu spune să nu ai pretenții de SEO la un site ieftin). Subiectul stârnește discuții aprinse.
- **Surse:**
  - https://www.reddit.com/r/programare/comments/1hpn869/pret_pentru_in_site_de_prezentare_e_posibil_asa/ (~ian. 2025)
  - https://www.reddit.com/r/programare/comments/1lpc5zp/cei_cu_preturile_astea_la_siteuri/ (~iul. 2025)
  - https://www.reddit.com/r/programare/comments/1lkvw40/pret_site_web_de_prezentare/ (~iun. 2025)
- **Pagina:** /servicii/creare-website/.
- **Există deja:** nu.
- **Răspuns propus:** Diferența vine din ce intră în ofertă. O ofertă mare include de obicei textele, un design făcut de la zero, mai multe runde de modificări, SEO de bază și suport după lansare. Una mică înseamnă de regulă o temă gata făcută, în care pui tu conținutul. Compară ofertele pe aceeași listă: pagini, texte, modificări, ce primești după lansare și pe numele cui sunt domeniul și găzduirea.

## 4. Cum aleg un web designer ca să nu iau țeapă?

- **Variante văzute:** „a plătit 1600 euro pe un site și i-a dat țeapa”; în același fir, cineva spune că încă așteaptă site-ul. Tema apare și indirect, în firele despre prețuri.
- **Frecvență:** 2 fire, dintre care unul este trimis de altele. Probe subțiri, dar întrebarea are greutate.
- **Surse:**
  - https://www.reddit.com/r/programare/comments/1lpc5zp/cei_cu_preturile_astea_la_siteuri/ (~iul. 2025)
  - https://www.reddit.com/r/programare/comments/1cypgz2/pot_fi_data_in_judecata_pentru_ca_nu_le_place/ (~mai 2024; aceeași problemă privită din partea celui care a făcut site-ul: contract și acceptanță)
- **Pagina:** /servicii/creare-website/ (are „Cine deține site-ul?”).
- **Există deja:** parțial. Nu există încă un răspuns despre contract, plata în tranșe și etape.
- **Răspuns propus:** Cere ca domeniul și găzduirea să fie pe numele tău, cu acces la tine. Semnează un contract scurt, care spune ce se livrează și până când, și plătește în tranșe, după etape pe care le poți vedea: design aprobat, site pe un link de test, lansare. La mine, domeniul, conținutul și găzduirea sunt pe numele tău, iar asta scrie în ofertă.

## 5. Pe ce platformă fac site-ul ca să apară primul în Google?

- **Variante văzute:** „Ce stack imi recomandati avand in vedere ca scopul principal este sa fie un simplu site de prezentare care sa apara pe prima pagina in primele 3 recomandari?”; „fac cu HTML, CSS si JS sau merg mai bine pe wordpress?”; Wix, Webflow, Squarespace, Google Sites, WordPress, comparate în firul despre cost.
- **Frecvență:** 3 fire.
- **Surse:**
  - https://www.reddit.com/r/programare/comments/1kwuuf3/website_stack_for_seo/ (~mai 2025)
  - https://www.reddit.com/r/programare/comments/1atze7b/website_pentru_primul_client/ (~feb. 2024)
  - https://www.reddit.com/r/Romania/comments/14f75xn/cam_cat_costa_sa_iti_faci_un_site/ (~iun. 2023)
- **Pagina:** /servicii/creare-website/ („Site-ul va fi găsit în Google?”) și articolul „Ce este SEO?”.
- **Există deja:** parțial.
- **Răspuns propus:** Platforma contează mai puțin decât crezi. Google poate pune în primele rezultate un site pe WordPress, pe un builder sau în cod, dacă este rapid pe telefon și clar. Contează mai mult să ai câte o pagină pentru fiecare serviciu, profilul de Google Business completat și site-ul adăugat în Google Search Console. Nimeni nu poate garanta primele locuri.

## 6. Agenție SEO sau freelancer?

- **Variante văzute:** „Care este experiența voastră cu agențiile de SEO? Freelancer sau agenție, ce să aleg?”; „SEO este un domeniu cu foarte mult «snake oil»” (din firul „Seo? Sper că am nimerit locul”).
- **Frecvență:** 2 fire, unul recent (2026).
- **Surse:**
  - https://www.reddit.com/r/marketingRO/comments/1vctueh/care_este_experienta_voastra_cu_agentiile_de_seo/ (~aug. 2026)
  - https://www.reddit.com/r/programare/comments/1nwvjhu/seo_sper_ca_am_nimerit_locul/ (~oct. 2025)
- **Pagina:** /servicii/seo-vizibilitate-ai/ (are „Ce face un consultant SEO, concret?”).
- **Există deja:** nu ca întrebare, doar ce face consultantul.
- **Răspuns propus:** Contează mai mult cum lucrează omul decât dacă este agenție sau freelancer. Cere o listă cu ce se face concret în fiecare lună, un raport cu clicurile și cererile primite, nu doar cu poziții, și dreptul de a pleca oricând, cu tot ce s-a făcut rămânând la tine. Dacă cineva îți promite locul 1, caută pe altcineva.

## 7. SEO sau reclame plătite, cu buget mic?

- **Variante văzute:** „Ads - Meta & Google” (comentariu: pune la punct SEO înainte de reclame); „Ca antreprenor român, investești și în organic sau doar în paid?”; „SEO alone nu știu dacă e soluția… SEO + ads”.
- **Frecvență:** 3 fire.
- **Surse:**
  - https://www.reddit.com/r/RoAntreprenoriat/comments/1wy6zet/ads_meta_google/ (~oct. 2026)
  - https://www.reddit.com/r/antreprenoriat/comments/1wcmffv/ca_antreprenor_roman_investesti_si_in_organic_sau/ (~sep. 2026)
  - https://www.reddit.com/r/programare/comments/1ej72m7/sfaturi_pentru_magazin_online/ (~aug. 2024)
- **Pagina:** /servicii/seo-vizibilitate-ai/.
- **Există deja:** nu.
- **Răspuns propus:** Nu trebuie să alegi una dintre ele. Reclamele aduc oameni imediat, dar se opresc odată cu bugetul. SEO-ul durează luni, dar rezultatele rămân. Cu buget mic, repară întâi pagina pe care ajung oamenii, pornește reclame mici pe căutări precise, iar căutările care aduc cereri le transformi în pagini pe site.

## 8. Trebuie să mă ocup și de GEO sau ajunge SEO-ul?

- **Variante văzute:** „Investești… și în alte metode prin care să fii vizibil online, precum content marketing sau SEO/GEO?”; „Poți ignora GEO și să rămâi doar la SEO clasic?”; postări din r/marketingRO despre cum să abordezi GEO.
- **Frecvență:** 3 fire, toate din 2026. Tema este nouă și crește, dar o parte din postări sunt știri, nu întrebări ale proprietarilor de afaceri.
- **Surse:**
  - https://www.reddit.com/r/antreprenoriat/comments/1wcmffv/ca_antreprenor_roman_investesti_si_in_organic_sau/ (~sep. 2026)
  - https://www.reddit.com/r/OptimizareSEO/comments/1vy9uud/po%C8%9Bi_ignori_geo_%C8%99i_s%C4%83_r%C4%83m%C3%A2i_doar_la_seo_clasic_ce/ (~aug. 2026)
  - https://www.reddit.com/r/marketingRO/ (postări fixate despre SEO/GEO; firul exact nu este identificat)
- **Pagina:** articolul „Ce este GEO (optimizarea pentru motoare AI) și cum diferă de SEO” și /servicii/seo-vizibilitate-ai/ („Ce este GEO sau AEO?”).
- **Există deja:** parțial. Există definiția, dar nu răspunsul la „trebuie să fac ceva separat?”.
- **Răspuns propus:** Pentru o afacere locală, GEO continuă SEO-ul, nu îl înlocuiește. Asistenții AI folosesc în mare parte aceleași surse ca Google: site-ul tău, profilul Google, recenziile și mențiunile. Ce faci în plus: răspunsuri clare pe site la întrebările clienților, aceleași date despre firmă peste tot și, din când în când, verifici dacă ChatGPT te recomandă.

## 9. Cum îmi verific firma pe Google Maps?

- **Variante văzute:** „Validare Google Maps” (fragmentul vorbește despre cerințele de credibilitate și autoritate ale Google în domeniul autorului).
- **Frecvență:** 1 fir în română, foarte recent. Probe subțiri. În subredditurile în engleză, întrebarea este foarte frecventă (r/GoogleMyBusiness).
- **Surse:**
  - https://www.reddit.com/r/RoAntreprenoriat/comments/1xohs7j/validare_google_maps/ (~nov. 2026)
- **Pagina:** articolul „Google Business Profile: ghid pas cu pas pentru afaceri locale”.
- **Există deja:** nu ca întrebare frecventă. Verifică dacă articolul acoperă verificarea prin video.
- **Răspuns propus:** Revendici sau creezi profilul în Google Business Profile, cu numele real al firmei, apoi alegi metoda de verificare pe care ți-o oferă Google: de obicei un clip video cu locația, uneori telefon, e-mail sau carte poștală. În clip arată intrarea cu numele firmei, interiorul și o dovadă că lucrezi acolo. Dacă verificarea este respinsă, corectezi datele și încerci din nou din același profil, nu creezi altul.

## 10. Cum răspund la o recenzie negativă pe Google?

- **Variante văzute:** discuții despre afaceri care răspund agresiv la recenzii de o stea (un restaurant din Oradea; un avocat care amenință cu judecata pentru o recenzie proastă).
- **Frecvență:** 2 fire, ambele sunt discuții, nu întrebări directe. Subiectul atrage mult public, dar probele pentru „întrebare” sunt indirecte.
- **Surse:**
  - https://www.reddit.com/r/Romania/comments/1v4hrsk/restaurant_homofob_la_oradea_raspunde_la/ (~aug. 2026)
  - https://www.reddit.com/r/Roumanie/comments/1thkezv/te_dau_in_judecata_ca_imi_dai_recenzie_proasta_si/ (~mai 2026)
- **Pagina:** articolul Google Business Profile. Merge și pe paginile de clinici și de avocatură.
- **Există deja:** nu.
- **Răspuns propus:** Răspunde calm, în una-două zile, pe scurt. Mulțumește, recunoaște ce a fost real și spune ce ai schimbat, apoi oferă un telefon sau un e-mail pentru restul discuției. Dacă recenzia este falsă sau jignitoare, o raportezi din profil. Viitorii clienți citesc răspunsul tău la fel de atent ca recenzia.

## 11. Merită să cumpăr recenzii Google?

- **Variante văzute:** „Mai cumperi și niște Google reviews, un SEO manager care-ți face site-ul… ez money” (spus ironic, într-un fir despre o idee de afacere).
- **Frecvență:** 1 fir. Probe subțiri, dar ideea circulă.
- **Surse:**
  - https://www.reddit.com/r/antreprenoriat/comments/1vw403g/idee_afacere_50000/ (~aug. 2026)
- **Pagina:** articolul Google Business Profile.
- **Există deja:** nu.
- **Răspuns propus:** Nu. Google șterge des recenziile false și poate sancționa profilul, iar în Uniunea Europeană comandarea sau publicarea de recenzii false este o practică comercială interzisă. Recenziile reale se strâng simplu: le ceri clienților mulțumiți imediat după serviciu, cu un link direct sau un cod QR, și răspunzi la fiecare.

## 12. Cum găsesc clienți online pentru o firmă mică?

- **Variante văzute:** „Cum ați găsi clienți noi pentru o firmă mică de transport frigorific?”; „Cum vă promovați proiectele de pe piața din România?”.
- **Frecvență:** 2 fire, unul foarte recent.
- **Surse:**
  - https://www.reddit.com/r/RoAntreprenoriat/comments/1xtuese/cum_a%C8%9Bi_g%C4%83si_clien%C8%9Bi_noi_pentru_o_firm%C4%83_mic%C4%83_de/ (~nov. 2026)
  - https://www.reddit.com/r/programare/comments/1hvpoyf/cum_va_promovati_proiectele_de_pe_piata_din/ (~ian. 2025)
- **Pagina:** /servicii/seo-vizibilitate-ai/ sau prima pagină.
- **Există deja:** nu.
- **Răspuns propus:** Începe cu locurile unde clienții te caută deja: un profil de Google Business complet și o pagină pe site pentru fiecare serviciu, cu zona deservită și cu modul în care se cere o ofertă. Pentru clienți firme, contactul direct rămâne cel mai rapid. Site-ul și profilul te ajută să pari serios când te caută după ce i-ai contactat.

## 13. Am magazin online, dar nu vin comenzi. Ce fac greșit?

- **Variante văzute:** „What is wrong with my Shopify?” (în r/RoAntreprenoriat, autor român: câteva luni, 3 comenzi, reclame pe Meta fără rezultat); „SEO alone nu știu dacă e soluția să ai succes cu magazinul”.
- **Frecvență:** 2 fire.
- **Surse:**
  - https://www.reddit.com/r/RoAntreprenoriat/comments/1y1t3e1/what_is_wrong_with_my_shopify/ (~nov. 2026; titlu în engleză)
  - https://www.reddit.com/r/programare/comments/1ej72m7/sfaturi_pentru_magazin_online/ (~aug. 2024)
- **Pagina:** /servicii/redesign-website/ sau un articol viitor despre magazine.
- **Există deja:** nu.
- **Răspuns propus:** Uită-te în statisticile magazinului la trei numere: câți oameni intră, câți adaugă în coș și câți ajung la plată. Unde scade numărul, acolo este problema: reclama aduce oamenii greșiți, pagina de produs nu convinge pe telefon sau finalizarea comenzii este greoaie. Verifică pe telefon prețul cu livrare, termenul de livrare, retururile și plata ramburs.

## 14. Mai are rost să plătesc pe cineva, când există AI și site-uri ieftine?

- **Variante văzute:** „Agențiile web mor… văd tot mai mulți care propun site-uri la cheie [foarte ieftin]”; „Am primit un proiect făcut integral cu AI”.
- **Frecvență:** 2 fire, din perspectiva celor care fac site-uri. Proprietarii de afaceri pun întrebarea mai rar direct.
- **Surse:**
  - https://www.reddit.com/r/programare/comments/1w1o5vx/agentiile_web_mor/ (~sep. 2026)
  - https://www.reddit.com/r/programare/comments/1ovwrf9/story_time_am_primit_un_proiect_f%C4%83cut_integral_cu/ (~nov. 2025)
- **Pagina:** /servicii/creare-website/ sau /despre/.
- **Există deja:** nu.
- **Răspuns propus:** Un site făcut cu AI sau dintr-o temă ieftină te ajută să exiști online. De multe ori problemele apar după: cine îl actualizează, pe numele cui este domeniul, dacă are pagini pentru fiecare serviciu și dacă Google îl găsește. Când plătești pe cineva, plătești pentru partea asta: ce pui pe site ca să te găsească oamenii și să te contacteze.

## 15. Mai merită să cumpăr articole pe site-uri mari?

- **Variante văzute:** „Mai merită să cumperi articole pe site-uri mari după schimbarea [regulilor Google]?”
- **Frecvență:** 1 fir (postare de tip analiză, nu întrebarea unui proprietar).
- **Surse:**
  - https://www.reddit.com/r/OptimizareSEO/comments/1wcr0vy/mai_merit%C4%83_s%C4%83_cumperi_articole_pe_siteuri_mari/ (~sep. 2026)
- **Pagina:** /servicii/seo-vizibilitate-ai/.
- **Există deja:** nu.
- **Răspuns propus:** Pentru o afacere locală, de obicei nu este primul lucru pe care îl faci. Un articol plătit ajută doar dacă site-ul are cititori din publicul tău și articolul are sens acolo. Înainte să plătești, întreabă câți oameni din orașul sau domeniul tău citesc site-ul și dacă articolul rămâne online.

## 16. Ce fac cu site-ul înainte și după un core update Google?

- **Variante văzute:** „Core update în decembrie, anunțat din timp. Ce faci cu site-ul până atunci?”; „Core update noiembrie 2026: publici acum paginile de Black Friday sau…”; „Google March 2026 Core Update a început”.
- **Frecvență:** 3 fire, toate în r/OptimizareSEO și toate de tip știre. Pare să fie același stil de autor. Interesul proprietarilor de afaceri este nemăsurat.
- **Surse:**
  - https://www.reddit.com/r/OptimizareSEO/comments/1y5hz1v/core_update_%C3%AEn_decembrie_anun%C8%9Bat_din_timp_ce_faci/ (~25 nov. 2026)
  - https://www.reddit.com/r/OptimizareSEO/comments/1xtsrhw/core_update_noiembrie_2026_publici_acum_paginile/ (~nov. 2026)
  - https://www.reddit.com/r/OptimizareSEO/comments/1s6uk30/google_march_2026_core_update_a_inceput_rolling/ (~mar. 2026)
- **Pagina:** articolul „Google Search Console pe înțeles”.
- **Există deja:** nu.
- **Răspuns propus:** Nu face schimbări grăbite. Notează în Search Console clicurile și aparițiile din ultimele trei luni, ca să ai cu ce compara, și nu schimba adresele paginilor în timpul update-ului. Judecă rezultatul la una-două săptămâni după ce update-ul s-a încheiat, nu în primele zile.

## 17. De ce mi s-a schimbat scorul Lighthouse dacă n-am modificat nimic?

- **Variante văzute:** „De ce ți-a sărit scorul Lighthouse deși n-ai schimbat nimic în site?”
- **Frecvență:** 1 fir (știre, ~nov. 2026).
- **Surse:**
  - https://www.reddit.com/r/OptimizareSEO/comments/1xnz64x/de_ce_%C8%9Bia_s%C4%83rit_scorul_lighthouse_de%C8%99i_nai/ (~nov. 2026)
- **Pagina:** /lucrari/cheesy-media/ (studiul de caz folosește scoruri Lighthouse) sau articolul „10 semne că site-ul tău este depășit”.
- **Există deja:** nu. Notă: întrebarea „Cât de rapid este noul site?” din studiul de caz spune deja data măsurătorii (18 noiembrie 2026), ceea ce ajută.
- **Răspuns propus:** Scorul din PageSpeed Insights este o simulare și se poate schimba când Google modifică felul în care testează, chiar dacă site-ul a rămas la fel. De aceea, un scor are sens doar cu data măsurătorii. Rulează testul de două-trei ori și, dacă ai destul trafic, uită-te și la datele reale de la vizitatori (Core Web Vitals).

## 18. Cine îmi face modificări la WooCommerce dacă nu știu cod?

- **Variante văzute:** „Gestionez un magazin online realizat în WooCommerce, dar nu știu să lucrez în cod și avem nevoie de unele implementări custom”.
- **Frecvență:** 1 fir.
- **Surse:**
  - https://www.reddit.com/r/programare/comments/1thqxcx/servicii_custom_wordpress/ (~mai 2026)
- **Pagina:** /servicii/mentenanta-site/ („Lucrezi cu WordPress?”, „Faci mentenanță și pentru site-uri pe care nu le-ai construit tu?”).
- **Există deja:** parțial.
- **Răspuns propus:** Scrie lista exactă de modificări, cu un exemplu pentru fiecare. Cere ca ele să fie făcute într-o temă-copil sau într-un plugin separat, ca să nu se piardă la actualizări, și să fie testate întâi pe o copie a magazinului. Fă un backup complet înainte și păstrează-l la tine.

## 19. Site pentru cabinet stomatologic: la ce să mă aștept?

- **Variante văzute:** „Sunt medic dentist și aș dori să îmi fac un site de prezentare pentru cabinet. Cam la ce să mă aștept?”
- **Frecvență:** 1 fir, mai vechi (probabil arhivat).
- **Surse:**
  - https://www.reddit.com/r/programare/comments/18ceudm/cat_costa_in_site_de_prezentare/ (~dec. 2023)
- **Pagina:** /servicii/website-clinici-medicale/.
- **Există deja:** parțial (pagina răspunde la „Cine face site-uri pentru clinici…?” și la întrebări despre programări).
- **Răspuns propus:** Un site de cabinet care aduce programări are câte o pagină pentru fiecare tratament, medicii cu poze reale, adresa, programul și un buton de apel vizibil pe telefon, plus programare online sau un formular scurt. Textele trebuie să respecte regulile de publicitate ale colegiului profesional. Nu public prețuri fixe: primești o ofertă după o discuție scurtă.

## 20. Apar reclame în ChatGPT în România și mă privesc?

- **Variante văzute:** „Reclamele din ChatGPT au ajuns în România. Cine le vede, cât…” (fragmentul spune că apar doar la conturile Free și Go).
- **Frecvență:** 1 fir (știre).
- **Surse:**
  - https://www.reddit.com/r/OptimizareSEO/comments/1xazrid/reclamele_din_chatgpt_au_ajuns_%C3%AEn_rom%C3%A2nia_cine_le/ (~oct. 2026)
- **Pagina:** articolul „AI Mode și AI Overviews în Google” sau articolul GEO.
- **Există deja:** nu.
- **Răspuns propus:** De urmărit, nu de scris încă. Verifică informațiile despre reclamele din ChatGPT în sursele oficiale OpenAI înainte de a le pune pe site. Fără reply propus.
