import {
  Dumbbell,
  Flame,
  HeartPulse,
  Timer,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";

import type { BenefitIcon } from "@/content/types";

/** Mappa nome icona (contenuti) → componente lucide. Usata da Benefits e Media. */
export const benefitIcons: Record<BenefitIcon, LucideIcon> = {
  dumbbell: Dumbbell,
  "heart-pulse": HeartPulse,
  users: Users,
  timer: Timer,
  flame: Flame,
  trophy: Trophy,
};
