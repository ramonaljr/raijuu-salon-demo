import { HeroChair } from "@/components/premium/hero-chair";
import { LookbookFaq } from "@/components/premium/lookbook-faq";
import { MenuBuilder } from "@/components/premium/menu-builder";
import { PremiumNav } from "@/components/premium/premium-nav";
import { PremiumShell } from "@/components/premium/premium-shell";
import { StudioPillars } from "@/components/premium/studio-pillars";
import { VisitPan } from "@/components/premium/visit-pan";
import { SiteFooter } from "@/components/site-footer";

export default function MarlowePremiumPage() {
  return (
    <PremiumShell>
      <PremiumNav />
      <main>
        <HeroChair />
        <MenuBuilder />
        <StudioPillars />
        <VisitPan />
        <LookbookFaq />
      </main>
      <SiteFooter tone="dark" />
    </PremiumShell>
  );
}
