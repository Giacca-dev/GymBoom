import { promoItems } from "@/content/promo";
import { Spark } from "@/components/layout/Logo";
import { Marquee } from "@/components/ui/motion";

/**
 * Fascia promo con loop CSS infinito (Marquee, Server Component).
 * Ogni metà del nastro ripete i messaggi 2 volte (larghezza sufficiente anche su schermi larghi);
 * solo la prima copia è esposta agli screen reader. Con reduced-motion resta statica e centrata.
 */
export function PromoMarquee() {
  return (
    <Marquee as="ul" repeat={2} className="bg-boom py-4 text-ink md:py-5">
      {promoItems.map((item) => (
        <li key={item.text} className="flex items-center">
          <span className="px-5 whitespace-nowrap text-display-md sm:px-8 motion-reduce:whitespace-normal motion-reduce:text-center">
            {item.text}
          </span>
          <Spark className="h-7 w-3.5 sm:h-8 sm:w-4" />
        </li>
      ))}
    </Marquee>
  );
}
