import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { termsContent } from "@/data/legal";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: termsContent.description,
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

export default function TermsAndConditionsPage() {
  return <LegalPageLayout content={termsContent} />;
}
