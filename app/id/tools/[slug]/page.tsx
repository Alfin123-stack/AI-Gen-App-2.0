import type { Metadata } from "next";
import { notFound } from "next/navigation";
import templates from "@/app/_utils/template";
import JsonLd from "@/components/seo/JsonLd";
import { ToolDetail } from "@/components/seo/ToolsContent";
import { breadcrumbLd, buildMetadata, clip, webPageLd } from "@/lib/seo";

const locale = "id" as const;

// Hanya slug yang ada yang dibuat (statis); lainnya 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return templates.map((t) => ({ slug: t.slug }));
}

type Props = { params: Promise<{ slug: string }> };

function meta(slug: string) {
  const tpl = templates.find((t) => t.slug === slug);
  if (!tpl) return null;
  const name = tpl.name[locale];
  const cat = tpl.category[locale];
  return {
    tpl,
    title: locale === "id" ? `${name}: Alat AI ${cat}` : `${name}: AI ${cat} Tool`,
    description: clip(tpl.desc[locale]),
    name,
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const m = meta(slug);
  if (!m) return { title: "Not found", robots: { index: false } };
  return buildMetadata({
    path: `/tools/${slug}`,
    locale,
    title: m.title,
    description: m.description,
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const m = meta(slug);
  if (!m) notFound();
  const path = `/tools/${slug}`;
  return (
    <>
      <JsonLd
        data={[
          webPageLd({ name: m.title, description: m.description, path, locale }),
          breadcrumbLd(
            [
              { name: "AIGen", path: "/" },
              { name: locale === "id" ? "Alat" : "Tools", path: "/tools" },
              { name: m.name, path },
            ],
            locale
          ),
        ]}
      />
      <ToolDetail slug={slug} locale={locale} />
    </>
  );
}
