import type { Metadata } from "next";
import Link from "next/link";
import { 
  Clock, 
  Shield, 
  BadgeCheck, 
  Users, 
  CheckCircle2, 
  ArrowRight,
  Building2,
  HardHat,
  Zap,
  Phone
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { employerFaqs } from "@/data/faqs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Hire Skilled Trades Workers",
  description:
    "Request qualified electricians, HVAC techs, and critical facilities workers for your data center project. Pre-screened, OSHA-certified, background-checked. 48-72 hour placement.",
  openGraph: {
    title: "Hire Skilled Trades Workers | OSO Talent",
    description:
      "Request qualified electricians, HVAC techs, and critical facilities workers for your data center project. Pre-screened, OSHA-certified, background-checked.",
  },
};

const benefits = [
  {
    icon: Clock,
    title: "48-72 Hour Placement",
    description: "We present qualified candidates within 2-3 business days. Urgent needs handled faster.",
  },
  {
    icon: BadgeCheck,
    title: "Verified Credentials",
    description: "Every license, certification, and credential verified before we present a candidate.",
  },
  {
    icon: Shield,
    title: "Safety Compliant",
    description: "OSHA-certified workers. Background checks and drug screening standard.",
  },
  {
    icon: Users,
    title: "Scalable Crews",
    description: "Need one tech or fifty? We scale to your project requirements.",
  },
];

const industries = [
  { icon: Building2, name: "Hyperscale Operators" },
  { icon: Building2, name: "Colocation Providers" },
  { icon: HardHat, name: "General Contractors" },
  { icon: Zap, name: "Critical Facilities Teams" },
  { icon: Building2, name: "EPCs" },
  { icon: HardHat, name: "MEP Contractors" },
];

const process = [
  {
    step: "1",
    title: "Submit Your Request",
    description: "Tell us the role, certifications needed, location, start date, and crew size. We respond within 4 hours.",
  },
  {
    step: "2",
    title: "Review Candidates",
    description: "We send you pre-screened profiles with verified credentials and relevant experience. No resume flooding.",
  },
  {
    step: "3",
    title: "Select Your Team",
    description: "Interview candidates if you want, or trust our vetting. Either way, you make the final call.",
  },
  {
    step: "4",
    title: "Workers Arrive Ready",
    description: "Background checks done, drug screens cleared, OSHA certs current. They show up prepared to work.",
  },
];

const guarantees = [
  "No charge for workers who don't complete their first week",
  "Replacement workers provided if performance issues arise",
  "Weekly status updates on all placements",
  "Dedicated account manager for projects over 10 workers",
  "On-site support available for large deployments",
];

export default function EmployersPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Staff your data center projects with{" "}
              <span className="text-primary">qualified workers</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              We supply pre-screened electricians, HVAC techs, controls specialists, and more. 
              Verified credentials, OSHA-certified, ready to badge. Get candidates in 48-72 hours.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/contact">
                  Request Talent
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="tel:+18005551234">
                  <Phone className="mr-2 h-4 w-4" />
                  Call Us Now
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-12 border-y bg-muted/30">
        <div className="container mx-auto px-4">
          <p className="text-center text-sm text-muted-foreground mb-6">
            Trusted by data center operators, general contractors, and critical facilities teams
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
            {industries.map((industry) => (
              <div key={industry.name} className="flex items-center text-muted-foreground">
                <industry.icon className="h-5 w-5 mr-2" />
                <span className="text-sm font-medium">{industry.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Work With OSO</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We specialize in data center staffing. Our recruiters understand mission-critical requirements.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit) => (
              <Card key={benefit.title}>
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Simple process from request to deployment. We handle the complexity.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {process.map((item) => (
                <div key={item.step} className="flex items-start">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold mr-4">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Safety Section */}
      <section className="py-20 md:py-28" id="safety">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-primary/10 mb-6">
                <Shield className="h-7 w-7 text-primary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Safety & Compliance Built In
              </h2>
              <p className="text-muted-foreground text-lg mb-6">
                Data centers demand reliable, safe workers. We handle screening, verification, 
                and compliance documentation so you can focus on the project.
              </p>
              <ul className="space-y-3">
                {[
                  "OSHA-10 minimum for all workers, OSHA-30 for leads",
                  "National criminal background checks",
                  "Pre-employment drug screening",
                  "License and certification verification",
                  "Badging documentation support",
                  "Site-specific training coordination",
                ].map((item) => (
                  <li key={item} className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-2 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-muted rounded-2xl p-8">
              <h3 className="font-semibold text-lg mb-4">Our Guarantee</h3>
              <ul className="space-y-4">
                {guarantees.map((item) => (
                  <li key={item} className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-3 mt-0.5 shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Questions About Hiring
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Common questions from employers about our process and workers.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {employerFaqs.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id}>
                  <AccordionTrigger className="text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to staff your project?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Tell us what you need. We&apos;ll have qualified candidates in your inbox within 48-72 hours.
            </p>
            <Button size="lg" asChild>
              <Link href="/contact">
                Request Talent Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
