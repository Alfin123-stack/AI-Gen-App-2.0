import Link from "next/link";
import templates from "@/app/_utils/template";
import Chip from "@/components/ui/Chip";
import { localePath, type Locale } from "@/lib/locale";

/**
 * Halaman publik untuk setiap alat (indeks + detail). Dirender di server
 * sebagai HTML statis agar mudah dibaca mesin pencari, lengkap dengan
 * breadcrumb, tautan internal, dan tautan ke versi bahasa lain.
 */
const T = {
  en: {
    home: "Home",
    tools: "Tools",
    indexTitle: "AI writing tools for every kind of writing",
    indexIntro:
      "Each tool is a single short form. Type a few words and get a draft you can edit and save. Pick the one that matches what you are writing.",
    how: "How it works",
    steps: (labels: string) => [
      "Open the tool and sign in to start.",
      `Fill in ${labels}.`,
      "Get a draft, edit it, and find it later in your history.",
    ],
    inputs: "What you type",
    example: "Example",
    cta: "Use this tool",
    ctaNote: "Sign in to use it and keep your results in your history.",
    playground: "Try the free playground",
    related: "Related tools",
    all: "All tools",
    other: "Bahasa Indonesia",
    toolOf: (cat: string) => `AI ${cat} tool`,
    count: (n: number) => `${n} tools`,
  },
  id: {
    home: "Beranda",
    tools: "Alat",
    indexTitle: "Alat tulis AI untuk setiap jenis tulisan",
    indexIntro:
      "Setiap alat hanyalah satu form singkat. Ketik beberapa kata dan dapatkan draf yang bisa diedit dan disimpan. Pilih yang sesuai dengan tulisan Anda.",
    how: "Cara kerja",
    steps: (labels: string) => [
      "Buka alat dan masuk untuk memulai.",
      `Isi ${labels}.`,
      "Dapatkan draf, edit, dan temukan lagi nanti di riwayat Anda.",
    ],
    inputs: "Yang Anda ketik",
    example: "Contoh",
    cta: "Gunakan alat ini",
    ctaNote: "Masuk untuk memakainya dan menyimpan hasil di riwayat Anda.",
    playground: "Coba playground gratis",
    related: "Alat terkait",
    all: "Semua alat",
    other: "English",
    toolOf: (cat: string) => `Alat AI ${cat}`,
    count: (n: number) => `${n} alat`,
  },
} as const;

const wrap = "mx-auto w-full max-w-[1032px] px-4 sm:px-6";

function Breadcrumb({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="type-small text-subtle">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((it, i) => (
          <li key={it.name} className="flex items-center gap-2">
            {it.href ? (
              <Link href={it.href} className="transition-colors hover:text-mineral">
                {it.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-mineral">
                {it.name}
              </span>
            )}
            {i < items.length - 1 && <span aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function LangLink({ path, locale }: { path: string; locale: Locale }) {
  const other: Locale = locale === "en" ? "id" : "en";
  return (
    <Link
      href={localePath(path, other)}
      hrefLang={other}
      lang={other}
      className="type-small rounded-full border border-mineral/20 px-3 py-1 text-mineral transition-colors hover:bg-mineral/10">
      {T[locale].other}
    </Link>
  );
}

export function ToolsIndex({ locale }: { locale: Locale }) {
  const t = T[locale];
  const groups = new Map<string, typeof templates>();
  templates.forEach((tpl) => {
    const key = tpl.category[locale];
    groups.set(key, [...(groups.get(key) ?? []), tpl]);
  });

  return (
    <main className={`${wrap} py-10 sm:py-16`}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Breadcrumb items={[{ name: t.home, href: localePath("/", locale) }, { name: t.tools }]} />
        <LangLink path="/tools" locale={locale} />
      </div>

      <header className="mt-8 max-w-[720px]">
        <Chip>{t.count(templates.length)}</Chip>
        <h1 className="type-display mt-5 text-mineral">{t.indexTitle}</h1>
        <p className="type-body mt-5 text-subtle">{t.indexIntro}</p>
      </header>

      <div className="mt-14 flex flex-col gap-12">
        {[...groups.entries()].map(([cat, list]) => (
          <section key={cat} aria-labelledby={`cat-${cat}`}>
            <h2 id={`cat-${cat}`} className="type-heading text-mineral">
              {cat}
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((tpl) => (
                <li key={tpl.slug}>
                  <Link
                    href={localePath(`/tools/${tpl.slug}`, locale)}
                    className="surface-gradient flex h-full flex-col gap-3 p-5 transition-colors duration-300 hover:border-mineral/30 sm:p-6">
                    <span className="type-feature text-mineral">{tpl.name[locale]}</span>
                    <span className="type-small line-clamp-3 text-subtle">{tpl.desc[locale]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}

export function ToolDetail({ slug, locale }: { slug: string; locale: Locale }) {
  const t = T[locale];
  const tpl = templates.find((x) => x.slug === slug);
  if (!tpl) return null;

  const labels = tpl.form.map((f) => f.label[locale]);
  const labelText =
    labels.length > 1
      ? `${labels.slice(0, -1).join(", ")} ${locale === "id" ? "dan" : "and"} ${labels[labels.length - 1]}`
      : labels[0] ?? "";
  const related = templates.filter((x) => x.slug !== slug && x.category.en === tpl.category.en);
  const more = (related.length ? related : templates.filter((x) => x.slug !== slug)).slice(0, 6);
  const path = `/tools/${slug}`;

  return (
    <main className={`${wrap} py-10 sm:py-16`}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Breadcrumb
          items={[
            { name: t.home, href: localePath("/", locale) },
            { name: t.tools, href: localePath("/tools", locale) },
            { name: tpl.name[locale] },
          ]}
        />
        <LangLink path={path} locale={locale} />
      </div>

      <header className="mt-8 max-w-[760px]">
        <Chip tone="blue">{tpl.category[locale]}</Chip>
        <h1 className="type-display mt-5 text-mineral">{tpl.name[locale]}</h1>
        <p className="type-body mt-5 text-subtle">{tpl.desc[locale]}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href={`/dashboard/template/${slug}`}
            className="type-button inline-flex h-11 items-center justify-center rounded-full bg-kunyit px-7 text-kunyit-ink transition-opacity hover:opacity-90">
            {t.cta}
          </Link>
          <Link
            href={localePath("/gen-ai", locale)}
            className="type-button inline-flex h-11 items-center justify-center rounded-full border border-mineral/20 px-7 text-mineral transition-colors hover:bg-mineral/10">
            {t.playground}
          </Link>
        </div>
        <p className="type-small mt-3 text-faint">{t.ctaNote}</p>
      </header>

      <div className="mt-16 grid gap-6 lg:grid-cols-2">
        <section aria-labelledby="how" className="surface-outline p-5 sm:p-6">
          <h2 id="how" className="type-heading text-mineral">
            {t.how}
          </h2>
          <ol className="mt-5 flex flex-col gap-3">
            {t.steps(labelText).map((s, i) => (
              <li key={s} className="type-small flex gap-3 text-mineral/85">
                <span className="type-caption mt-1 text-faint">{String(i + 1).padStart(2, "0")}</span>
                {s}
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="inputs" className="surface-outline p-5 sm:p-6">
          <h2 id="inputs" className="type-heading text-mineral">
            {t.inputs}
          </h2>
          <dl className="mt-5 flex flex-col gap-4">
            {tpl.form.map((f) => (
              <div key={f.name}>
                <dt className="type-small text-mineral">{f.label[locale]}</dt>
                {f.placeholder?.[locale] && (
                  <dd className="type-small mt-1 text-subtle">
                    {t.example}: {f.placeholder[locale]}
                  </dd>
                )}
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section aria-labelledby="related" className="mt-16">
        <h2 id="related" className="type-heading text-mineral">
          {t.related}
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {more.map((x) => (
            <li key={x.slug}>
              <Link
                href={localePath(`/tools/${x.slug}`, locale)}
                className="surface-gradient flex h-full flex-col gap-2 p-5 transition-colors duration-300 hover:border-mineral/30">
                <span className="type-feature text-mineral">{x.name[locale]}</span>
                <span className="type-small line-clamp-2 text-subtle">{x.desc[locale]}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href={localePath("/tools", locale)}
          className="type-small mt-6 inline-block text-mineral underline-offset-4 hover:underline">
          {t.all}
        </Link>
      </section>
    </main>
  );
}
