import Link from "next/link";
import { ArrowUp, ExternalLink, Mail, MapPin, Phone } from "lucide-react";

import { TrackedLink } from "@/components/analytics/TrackedLink";
import { CookieSettingsTrigger } from "@/components/cookie/CookieSettingsTrigger";
import { Logo } from "@/components/layout/Logo";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { socialIcons } from "@/components/sections/social-icons";
import { RevealGroup, RevealItem, RevealText, pressable } from "@/components/ui/motion";
import { Separator } from "@/components/ui/separator";
import { footer, newsletter } from "@/content/footer";
import { openingHours } from "@/content/hours";
import { nav, site, ui } from "@/content/site";
import { cn } from "@/lib/utils";

const linkClass =
  "rounded-sm text-muted-dark transition-colors duration-300 hover:text-white";

/**
 * Footer — nero. Fascia newsletter, griglia 4 colonne (brand, contatti,
 * orari con ancora #orari, link + mappa) e riga finale copyright.
 * Niente new Date(): il copyright arriva già completo dai contenuti.
 */
export function Footer() {
  const { address } = site;

  return (
    <footer id="contatti" className="dark scroll-mt-20 bg-ink text-white">
      <div className="container-gb">
        {/* Newsletter */}
        <RevealGroup
          as="section"
          aria-labelledby="newsletter-title"
          className="grid gap-8 border-b border-white/10 py-16 md:py-20 lg:grid-cols-12 lg:items-center lg:gap-16"
        >
          <div className="lg:col-span-6">
            <RevealText id="newsletter-title" text={newsletter.title} className="text-display-lg" />
            <RevealItem as="p" className="mt-4 max-w-lg text-lg leading-relaxed text-muted-dark">
              {newsletter.description}
            </RevealItem>
          </div>
          <RevealItem className="lg:col-span-6">
            <NewsletterForm content={newsletter} />
          </RevealItem>
        </RevealGroup>

        {/* Griglia principale */}
        <RevealGroup className="grid gap-12 py-16 md:grid-cols-2 md:gap-x-10 lg:grid-cols-4 lg:gap-x-12 lg:py-20">
          {/* (a) Brand */}
          <RevealItem>
            <a href="#home" aria-label={site.name} className="inline-flex rounded-sm">
              <Logo className="h-8 w-auto" />
            </a>
            <p className="mt-5 max-w-xs leading-relaxed text-muted-dark">{footer.claim}</p>
            <ul className="mt-6 flex gap-3">
              {site.socials.map((social) => {
                const Icon = socialIcons[social.platform];
                return (
                  <li key={social.platform}>
                    <TrackedLink
                      event="select_content"
                      params={{ content_type: "social", item_id: social.platform, position: "footer" }}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className={cn(
                        "flex size-11 items-center justify-center rounded-full border border-white/15 text-white hover:border-boom hover:bg-boom hover:text-ink",
                        pressable,
                      )}
                    >
                      <Icon className="size-5" />
                    </TrackedLink>
                  </li>
                );
              })}
            </ul>
          </RevealItem>

          {/* (b) Contatti */}
          <RevealItem>
            <h3 className="text-display-md">{footer.contactsTitle}</h3>
            <address className="mt-5 not-italic">
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-boom" />
                  <span className="text-muted-dark">
                    {address.street}
                    <br />
                    {`${address.zip} ${address.city} (${address.province})`}
                  </span>
                </li>
                <li className="flex gap-3">
                  <Phone aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-boom" />
                  <TrackedLink
                    event="gb_phone_click"
                    params={{ position: "footer", link_text: site.phone }}
                    href={site.phoneHref}
                    className={linkClass}
                  >
                    {site.phone}
                  </TrackedLink>
                </li>
                <li className="flex gap-3">
                  <Mail aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-boom" />
                  <TrackedLink
                    event="gb_email_click"
                    params={{ position: "footer", link_text: site.email }}
                    href={`mailto:${site.email}`}
                    className={`${linkClass} break-all`}
                  >
                    {site.email}
                  </TrackedLink>
                </li>
              </ul>
            </address>
          </RevealItem>

          {/* (c) Orari */}
          <RevealItem id="orari" className="scroll-mt-24">
            <h3 className="text-display-md">{footer.hoursTitle}</h3>
            <dl className="mt-5 divide-y divide-white/10">
              {openingHours.map((slot) => (
                <div key={slot.days} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-2.5 first:pt-0">
                  <dt className="text-muted-dark">{slot.days}</dt>
                  <dd className="font-semibold tabular-nums">{slot.hours}</dd>
                </div>
              ))}
            </dl>
          </RevealItem>

          {/* (d) Link */}
          <RevealItem>
            <h3 id="footer-links-title" className="text-display-md">
              {footer.linksTitle}
            </h3>
            <nav aria-labelledby="footer-links-title" className="mt-5">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                {nav.map((item) => (
                  <li key={item.href}>
                    <TrackedLink
                      event="select_content"
                      params={{ content_type: "nav", item_id: item.label, position: "footer" }}
                      href={item.href}
                      className={linkClass}
                    >
                      {item.label}
                    </TrackedLink>
                  </li>
                ))}
              </ul>
            </nav>
            <TrackedLink
              event="gb_maps_click"
              params={{ position: "footer" }}
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white hover:border-boom hover:text-boom",
                pressable,
              )}
            >
              {footer.mapLabel}
              <ExternalLink aria-hidden="true" className="size-4" />
            </TrackedLink>
          </RevealItem>
        </RevealGroup>

        <Separator className="bg-white/10" />

        {/* Riga finale */}
        <div className="flex flex-col gap-4 py-8 text-sm text-muted-dark md:flex-row md:items-center md:justify-between">
          <p>{footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {footer.legalLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <CookieSettingsTrigger label="Gestione cookie" />
              </li>
            </ul>
            <a
              href="#home"
              className="group inline-flex items-center gap-2 rounded-full font-semibold text-white transition-colors duration-300 hover:text-boom"
            >
              {ui.backToTop}
              <ArrowUp
                aria-hidden="true"
                className="size-4 transition-transform duration-300 ease-boom motion-safe:group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
