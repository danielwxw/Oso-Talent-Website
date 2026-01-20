import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  Users,
  Shield,
  Target,
  ArrowRight,
  CheckCircle2,
  Zap,
  Award,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "OSO Talent specializes in skilled trades staffing for data centers. We connect electricians, HVAC techs, and critical facilities workers with mission-critical projects.",
  openGraph: {
    title: "About OSO Talent | Skilled Trades Staffing for Data Centers",
    description:
      "We specialize in connecting skilled trades workers with data center projects. Learn about our mission and approach.",
  },
};

const values = [
  {
    icon: Target,
    title: "Specialization",
    description:
      "We focus exclusively on data centers and critical facilities. Our recruiters understand the difference between a commercial electrician and one who works on PDUs and switchgear.",
  },
  {
    icon: Shield,
    title: "Safety First",
    description:
      "Every worker we place holds current OSHA certification. We verify credentials, coordinate background checks, and ensure compliance with site requirements.",
  },
  {
    icon: Zap,
    title: "Speed Without Shortcuts",
    description:
      "We move fast—presenting qualified candidates in 48-72 hours—but we never skip verification steps. Speed comes from process, not from cutting corners.",
  },
  {
    icon: Award,
    title: "Respect for the Trade",
    description:
      "We treat workers like the professionals they are. Clear pay rates, weekly checks, honest communication. No games, no surprises.",
  },
];

const stats = [
  { value: "500+", label: "Workers Placed" },
  { value: "50+", label: "Data Center Projects" },
  { value: "15+", label: "States Covered" },
  { value: "98%", label: "Client Retention" },
];

const differentiators = [
  "Recruiters with actual industry experience",
  "Technical screening that goes beyond keywords",
  "Same-day response to all inquiries",
  "Transparent pricing with no hidden fees",
  "Worker advocacy alongside employer service",
  "Long-term relationship focus over transaction volume",
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Skilled trades staffing for{" "}
              <span className="text-primary">mission-critical facilities</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              OSO Talent connects data center operators and contractors with qualified 
              electricians, HVAC technicians, controls specialists, and skilled trades workers.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Data centers are the backbone of the digital economy. They demand 
                  99.999% uptime, and that uptime depends on skilled workers who 
                  understand mission-critical environments.
                </p>
                <p>
                  We started OSO Talent because we saw a gap. Traditional staffing 
                  agencies treated data center jobs like any other commercial project. 
                  They sent workers who didn&apos;t understand why you can&apos;t just cut power 
                  to troubleshoot, or why a cooling failure at 2 AM is an emergency.
                </p>
                <p>
                  Our team comes from the industry. We&apos;ve worked on data center construction 
                  sites. We&apos;ve managed critical facilities operations. We know what it takes 
                  to keep a Tier III+ facility running, and we recruit workers who get it.
                </p>
                <p>
                  For employers, that means qualified candidates who understand the stakes. 
                  For workers, it means jobs with clear expectations, fair pay, and respect 
                  for their expertise.
                </p>
              </div>
            </div>
            <div className="bg-muted rounded-2xl p-8">
              <h3 className="font-semibold text-lg mb-6">What Sets Us Apart</h3>
              <ul className="space-y-4">
                {differentiators.map((item) => (
                  <li key={item} className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-3 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How We Work</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our approach is simple: specialize, verify, and respect everyone involved.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {values.map((value) => (
              <Card key={value.title}>
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Who We Serve</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-8">
                <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 mb-6">
                  <Building2 className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">For Employers</h3>
                <p className="text-muted-foreground mb-4">
                  Data center operators, colocation providers, general contractors, 
                  EPCs, and critical facilities teams who need qualified workers fast.
                </p>
                <ul className="space-y-2 text-sm mb-6">
                  <li className="flex items-center">
                    <CheckCircle2 className="h-4 w-4 text-primary mr-2" />
                    Hyperscale operators
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="h-4 w-4 text-primary mr-2" />
                    Colocation providers
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="h-4 w-4 text-primary mr-2" />
                    General contractors and EPCs
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="h-4 w-4 text-primary mr-2" />
                    MEP and specialty contractors
                  </li>
                </ul>
                <Button asChild>
                  <Link href="/employers">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-secondary mb-6">
                  <Users className="h-7 w-7 text-secondary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-4">For Workers</h3>
                <p className="text-muted-foreground mb-4">
                  Skilled trades professionals who want quality jobs with fair pay, 
                  clear expectations, and respect for their expertise.
                </p>
                <ul className="space-y-2 text-sm mb-6">
                  <li className="flex items-center">
                    <CheckCircle2 className="h-4 w-4 text-primary mr-2" />
                    Electricians (journeymen, masters)
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="h-4 w-4 text-primary mr-2" />
                    HVAC and mechanical technicians
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="h-4 w-4 text-primary mr-2" />
                    Controls and BMS specialists
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="h-4 w-4 text-primary mr-2" />
                    Critical power technicians
                  </li>
                </ul>
                <Button variant="outline" asChild>
                  <Link href="/workers">
                    Find Jobs
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to work together?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Whether you&apos;re looking to hire or looking for work, we&apos;d like to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/contact">
                  Get in Touch
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/roles">Browse Open Roles</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
