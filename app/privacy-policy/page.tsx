import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { privacyPolicyContent } from "@/data/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: privacyPolicyContent.description,
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return <LegalPageLayout content={privacyPolicyContent} />;
}
