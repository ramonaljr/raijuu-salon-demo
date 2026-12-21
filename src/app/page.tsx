import { BookingSplit } from "@/components/premium/booking-split";
import { ClosingCta } from "@/components/premium/closing-cta";
import { FaqSection } from "@/components/premium/faq-section";
import { HeroChair } from "@/components/premium/hero-chair";
import { LookbookSection } from "@/components/premium/lookbook-section";
import { MenuBuilder } from "@/components/premium/menu-builder";
import { PremiumNav } from "@/components/premium/premium-nav";
import { PremiumShell } from "@/components/premium/premium-shell";
import { StudioManifesto } from "@/components/premium/studio-manifesto";
import { StylistsSection } from "@/components/premium/stylists-section";
import { TransformationsSection } from "@/components/premium/transformations-section";
import { VisitTimeline } from "@/components/premium/visit-timeline";
import { WhyMarlowe } from "@/components/premium/why-marlowe";
import { SiteFooter } from "@/components/site-footer";

export default function MarlowePremiumPage() {
  return (
    <PremiumShell>
      <PremiumNav />
      <main>
        <HeroChair />
        <StudioManifesto />
        <MenuBuilder />
        <WhyMarlowe />
        <TransformationsSection />
        <StylistsSection />
        <VisitTimeline />
        <LookbookSection />
        <FaqSection />
        <BookingSplit />
        <ClosingCta />
      </main>
      <SiteFooter tone="dark" />
    </PremiumShell>
  );
}
