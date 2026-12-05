import { GeoPage, geoMetadata } from "@/components/pages/GeoPage";

export const metadata = geoMetadata("en");
export default function Page() {
  return <GeoPage lang="en" />;
}
