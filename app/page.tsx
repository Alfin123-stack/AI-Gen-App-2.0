import type { Metadata } from "next";
import LandingPage from "@/components/landing/LandingPage";
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata, pageSeo, softwareLd, websiteLd } from "@/lib/seo";

const locale = "en" as const;
const seo = pageSeo("home", locale);

export const metadata: Metadata = buildMetadata({
  path: "/",
  locale,
  title: seo.title,
  description: seo.description,
  absoluteTitle: true,
});

export default function Page() {
  return (
    <>
      <JsonLd data={[websiteLd(locale), softwareLd(locale)]} />
      <LandingPage />
    </>
  );
}
