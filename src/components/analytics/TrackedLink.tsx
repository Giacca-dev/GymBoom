"use client";

import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";

import { trackEvent, type EventParams } from "@/lib/analytics";

type TrackedLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  /** Nome evento dataLayer (es. "select_content", "gb_phone_click"). */
  event: string;
  /** Parametri dell'evento (content_type, item_id, position...). */
  params?: EventParams;
  children: ReactNode;
};

/**
 * `<a>` con tracking dataLayer al click, pensata per l'uso dentro Server Component
 * (Footer, Header, LegalPage, Trainers...) dove non si possono passare handler onClick.
 *
 * Il push è sincrono e in questi casi la pagina NON viene scaricata
 * (anchor `#sezione`, `tel:`, `mailto:`, `target="_blank"`), quindi l'evento
 * arriva a GTM senza perdere hit.
 */
export function TrackedLink({ event, params, onClick, children, ...rest }: TrackedLinkProps) {
  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    trackEvent(event, params);
    onClick?.(e);
  }

  return (
    <a {...rest} onClick={handleClick}>
      {children}
    </a>
  );
}
