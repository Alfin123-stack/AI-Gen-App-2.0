import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { ToolsIndex } from "@/components/seo/ToolsContent";
import { breadcrumbLd, buildMetadata, pageSeo, webPageLd } from "@/lib/seo";

const locale = "id" as const;
const seo = pageSeo("tools", locale);

export const metadata: Metadata = buildMetadata({
  path: "/tools",
  locale,
  title: seo.title,
  description: seo.description,
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          webPageLd({ name: seo.title, description: seo.description, path: "/tools", locale }),
          breadcrumbLd(
            [
              { name: "AIGen", path: "/" },
              { name: locale === "id" ? "Alat" : "Tools", path: "/tools" },
            ],
            locale
          ),
        ]}
      />
      <ToolsIndex locale={locale} />
    </>
  );
}
