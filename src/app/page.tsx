import { JsonLdSchema } from "@/components/public/JsonLdSchema";
import { PublicHomeClient } from "@/components/public/PublicHomeClient";

export default function HomePage() {
  return (
    <>
      <JsonLdSchema />
      <PublicHomeClient />
    </>
  );
}
