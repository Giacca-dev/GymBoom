import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail, Phone } from "lucide-react";

import { TrackedLink } from "@/components/analytics/TrackedLink";
import { Logo } from "@/components/layout/Logo";
import { pressable, pressableGlow } from "@/components/ui/motion/interactions";
import { footer } from "@/content/footer";
import { legalUi } from "@/content/legal";
import { site, ui } from "@/content/site";
import type { Cta, LegalBlock, LegalPageContent } from "@/content/types";
import { cn } from "@/lib/utils";

const isExternal = (href: string) => /^https?:\/\//.test(href);

/** Link interno (next/link) o esterno (nuova scheda, segnalato agli screen reader). */
function SmartLink({ link, className }: { link: Cta; className?: string }) {
  if (isExternal(link.href)) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
        {link.label}
        <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
        <span className="sr-only"> {legalUi.newTabLabel}</span>
      </a>
    );
  }
  return (
    <Link href={link.href} className={className}>
      {link.label}
      <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
    </Link>
  );
}

function Block({ block }: { block: LegalBlock }) {
  switch (block.type) {
    case "p":
      return <p className="leading-relaxed text-muted-ink text-pretty">{block.text}</p>;

    case "list":
      return (
        <ul className="space-y-3">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 leading-relaxed text-muted-ink">
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-boom" />
              <span className="text-pretty">{item}</span>
            </li>
          ))}
        </ul>
      );

    case "table":
      return (
        // Su mobile la tabella scorre in orizzontale dentro il proprio contenitore
        <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <table className="w-full min-w-[34rem] border-separate border-spacing-0 overflow-hidden rounded-2xl border border-chalk-2 bg-white text-left text-sm">
            <caption className="sr-only">{block.caption}</caption>
            <thead>
              <tr>
                {block.headers.map((header) => (
                  <th
                    key={header}
                    scope="col"
                    className="bg-ink px-4 py-3 text-xs font-semibold tracking-[0.12em] text-white uppercase"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join("|")} className="align-top">
                  {row.map((cell, index) => (
                    <td
                      key={`${index}-${cell}`}
                      className={cn(
                        "border-t border-chalk-2 px-4 py-3 leading-relaxed",
                        index === 0 ? "font-semibold text-ink" : "text-muted-ink",
                      )}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "links":
      return (
        <ul className="flex flex-wrap gap-3">
          {block.items.map((link) => (
            <li key={link.href}>
              <SmartLink
                link={link}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-boom hover:text-boom-ink",
                  pressable,
                )}
              />
            </li>
          ))}
        </ul>
      );
  }
}

export function LegalPage({ page }: { page: LegalPageContent }) {
  return (
    <>
      <a
        href="#contenuto"
        className="sr-only rounded-full bg-boom px-5 py-3 text-sm font-semibold text-ink shadow-card focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60]"
      >
        {ui.skipToContent}
      </a>

      <header className="dark border-b border-white/10 bg-ink text-white">
        <div className="container-gb flex h-16 items-center justify-between gap-4 lg:h-20">
          <Link href="/" className="shrink-0 rounded-sm">
            <Logo className="h-5 lg:h-6" />
          </Link>
          <Link
            href={legalUi.backHome.href}
            className={cn(
              "group inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm font-semibold hover:border-boom hover:text-boom",
              pressable,
            )}
          >
            <ArrowLeft
              aria-hidden="true"
              className="size-4 transition-[translate] duration-300 ease-boom motion-safe:group-hover:-translate-x-0.5"
            />
            {legalUi.backHome.label}
          </Link>
        </div>
      </header>

      <main id="contenuto" tabIndex={-1} className="flex-1 bg-chalk outline-none">
        <div className="dark bg-ink pt-14 pb-16 text-white lg:pt-20 lg:pb-24">
          <div className="container-gb">
            <p className="eyebrow">{page.eyebrow}</p>
            <h1 className="mt-5 text-display-lg">{page.title}</h1>
            <p className="mt-4 text-sm text-muted-dark">
              {legalUi.updatedLabel} <time>{page.updatedAt}</time>
            </p>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/85 text-pretty">
              {page.intro}
            </p>
          </div>
        </div>

        <div className="container-gb grid gap-12 py-16 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16 lg:py-24">
          <nav aria-label={legalUi.tocLabel} className="self-start lg:sticky lg:top-8">
            <p className="text-xs font-semibold tracking-[0.2em] text-muted-ink uppercase">
              {legalUi.tocTitle}
            </p>
            <ol className="mt-4 space-y-1 border-l border-chalk-2">
              {page.sections.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="-ml-px flex gap-3 border-l-2 border-transparent py-1.5 pl-4 text-sm text-muted-ink transition-colors duration-200 hover:border-boom hover:text-ink"
                  >
                    <span aria-hidden="true" className="font-display text-base leading-5 text-boom-ink">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="max-w-3xl min-w-0 space-y-14">
            {page.sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-title`}
                className="scroll-mt-8"
              >
                <h2 id={`${section.id}-title`} className="flex items-baseline gap-4 text-display-md text-ink">
                  <span aria-hidden="true" className="text-boom-ink">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.title}
                </h2>
                <div className="mt-6 space-y-5">
                  {section.blocks.map((block, blockIndex) => (
                    <Block key={`${section.id}-${blockIndex}`} block={block} />
                  ))}
                </div>
              </section>
            ))}

            <aside
              aria-labelledby="contatti-privacy"
              className="dark rounded-3xl bg-ink p-8 text-white shadow-card sm:p-10"
            >
              <h2 id="contatti-privacy" className="text-display-md">
                {legalUi.contactTitle}
              </h2>
              <p className="mt-4 leading-relaxed text-muted-dark">{legalUi.contactText}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <TrackedLink
                  event="gb_email_click"
                  params={{ position: "legal", link_text: site.email }}
                  href={`mailto:${site.email}`}
                  className={cn(
                    "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-boom px-6 text-sm font-semibold text-ink hover:bg-boom-600",
                    pressableGlow,
                  )}
                >
                  <Mail aria-hidden="true" className="size-4" />
                  {site.email}
                </TrackedLink>
                <TrackedLink
                  event="gb_phone_click"
                  params={{ position: "legal", link_text: site.phone }}
                  href={site.phoneHref}
                  className={cn(
                    "inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-6 text-sm font-semibold hover:border-boom hover:text-boom",
                    pressable,
                  )}
                >
                  <Phone aria-hidden="true" className="size-4" />
                  {site.phone}
                </TrackedLink>
              </div>
            </aside>
          </article>
        </div>
      </main>

      <footer className="dark border-t border-white/10 bg-ink text-white">
        <div className="container-gb flex flex-col gap-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted-dark">{footer.copyright}</p>
          <nav aria-label={legalUi.legalNavLabel}>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {footer.legalLinks.map((link) => {
                const current = link.href === page.path;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={current ? "page" : undefined}
                      className={cn(
                        "transition-colors duration-200 hover:text-boom",
                        current ? "font-semibold text-white" : "text-muted-dark",
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </footer>
    </>
  );
}
