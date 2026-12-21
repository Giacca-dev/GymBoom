import type { JSX, SVGProps } from "react";

import type { SocialPlatform } from "@/content/types";

/**
 * Icone social originali (lucide-react non include più i loghi dei brand).
 * Disegno a tratto 24x24, stesso stile delle icone lucide: currentColor,
 * stroke 2, terminazioni arrotondate. Decorative: il nome accessibile
 * va sul link che le contiene (aria-label).
 */
type IconProps = SVGProps<SVGSVGElement>;

function BaseIcon({ children, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.25" cy="6.75" r="0.75" fill="currentColor" stroke="none" />
    </BaseIcon>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M15.5 3.5H14a4 4 0 0 0-4 4V21" />
      <path d="M6.5 11H15" />
    </BaseIcon>
  );
}

export function YoutubeIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="2" y="5" width="20" height="14" rx="4.5" />
      <path d="M10 9.25v5.5L14.75 12Z" fill="currentColor" />
    </BaseIcon>
  );
}

export const socialIcons: Record<SocialPlatform, (props: IconProps) => JSX.Element> = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  youtube: YoutubeIcon,
};
