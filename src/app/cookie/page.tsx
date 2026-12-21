import type { Metadata } from "next";

import { LegalPage } from "@/components/legal/LegalPage";
import { cookiePage } from "@/content/legal";

export const metadata: Metadata = {
  title: cookiePage.metaTitle,
  description: cookiePage.metaDescription,
  alternates: { canonical: cookiePage.path },
};

export default function Page() {
  return <LegalPage page={cookiePage} />;
}
