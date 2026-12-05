import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbLd, buildMetadata, pageSeo, webPageLd } from "@/lib/seo";
import Membership from "@/app/membership/_components/Membership";

const locale = "en" as const;
const seo = pageSeo("membership", locale);

export const metadata: Metadata = buildMetadata({
  path: "/membership",
  locale,
  title: seo.title,
  description: seo.description,
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          webPageLd({ name: seo.title, description: seo.description, path: "/membership", locale }),
          breadcrumbLd(
            [
              { name: "AIGen", path: "/" },
              { name: seo.title, path: "/membership" },
            ],
            locale
          ),
        ]}
      />
      <Membership />
    </>
  );
}
