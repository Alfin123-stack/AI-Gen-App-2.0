import templates from "@/app/_utils/template";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FormTemplate from "./_components/form/FormTemplate";

// Next.js 15: params berupa Promise. Halaman privat, jadi tidak diindeks
// (versi publik ada di /tools/[slug]).
type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const template = templates.find((t) => t.slug === slug);
  return {
    title: template ? template.name.en : "Template not found",
    robots: { index: false, follow: false },
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const template = templates.find((t) => t.slug === slug);

  if (!template) {
    return notFound();
  }

  return <FormTemplate template={template} />;
}
