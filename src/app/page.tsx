import Hero from "@/components/sections/Hero";
import Concerns from "@/components/sections/Concerns";
import TrialBenefits from "@/components/sections/TrialBenefits";
import MidCTA from "@/components/sections/MidCTA";
import StudioFeatures from "@/components/sections/StudioFeatures";
import Pricing from "@/components/sections/Pricing";
import TrialFlow from "@/components/sections/TrialFlow";
import FAQ from "@/components/sections/FAQ";
import BookingCTA from "@/components/sections/BookingCTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <Concerns />
      <TrialBenefits />
      <MidCTA />
      <StudioFeatures />
      <Pricing />
      <TrialFlow />
      <FAQ />
      <BookingCTA />
    </main>
  );
}
