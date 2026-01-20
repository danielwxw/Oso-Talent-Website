import { Hero } from "@/components/sections/hero";
import { LogoStrip } from "@/components/sections/logo-strip";
import { RolesWeStaff } from "@/components/sections/roles-we-staff";
import { HowItWorks } from "@/components/sections/how-it-works";
import { SafetyCompliance } from "@/components/sections/safety-compliance";
import { Testimonials } from "@/components/sections/testimonials";
import { FAQ } from "@/components/sections/faq";

export default function Home() {
  return (
    <>
      <Hero />
      <LogoStrip />
      <RolesWeStaff />
      <HowItWorks />
      <SafetyCompliance />
      <Testimonials />
      <FAQ />
    </>
  );
}
