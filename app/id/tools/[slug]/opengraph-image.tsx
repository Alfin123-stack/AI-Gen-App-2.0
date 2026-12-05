import templates from "@/app/_utils/template";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "AIGen tool";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tpl = templates.find((t) => t.slug === slug);
  const locale = "id" as const;
  return renderOg({
    title: tpl ? tpl.name[locale] : "AIGen",
    subtitle: tpl
      ? locale === "id"
        ? `Alat AI ${tpl.category[locale]} · AIGen`
        : `AI ${tpl.category[locale]} tool · AIGen`
      : "AI writing tools",
  });
}
