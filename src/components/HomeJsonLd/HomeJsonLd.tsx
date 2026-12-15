import { JsonLd } from "@/components/JsonLd/JsonLd";
import { homePageSchemas } from "@/lib/schema";

export function HomeJsonLd() {
  return <JsonLd data={[...homePageSchemas]} />;
}
