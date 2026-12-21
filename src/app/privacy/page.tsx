import type { Metadata } from "next";

import { LegalPage } from "@/components/legal/LegalPage";
import { privacyPage } from "@/content/legal";

export const metadata: Metadata = {
  title: privacyPage.metaTitle,
  description: privacyPage.metaDescription,
  alternates: { canonical: privacyPage.path },
};

export default function Page() {
  return <LegalPage page={privacyPage} />;
}
