import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Privacy Policy",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main id="main" className="flex-1 py-20 md:py-28">
      <Container className="flex max-w-[760px] flex-col items-start gap-6">
        <h1 className="m-0 text-[clamp(32px,3.6vw,50px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-emerald">
          Privacy Policy
        </h1>
        <p className="m-0 text-lg text-text-muted">Content coming soon.</p>
        <Button href="/" variant="text-link">
          ← Back to homepage
        </Button>
      </Container>
    </main>
  );
}
