import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbLd, buildMetadata, pageSeo, webPageLd } from "@/lib/seo";
import TryAI from "@/app/gen-ai/_components/TryAI";

const locale = "en" as const;
const seo = pageSeo("playground", locale);

export const metadata: Metadata = buildMetadata({
  path: "/gen-ai",
  locale,
  title: seo.title,
  description: seo.description,
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          webPageLd({ name: seo.title, description: seo.description, path: "/gen-ai", locale }),
          breadcrumbLd(
            [
              { name: "AIGen", path: "/" },
              { name: seo.title, path: "/gen-ai" },
            ],
            locale
          ),
        ]}
      />
      <TryAI />
    </>
  );
}
