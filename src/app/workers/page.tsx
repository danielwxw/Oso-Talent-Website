import type { Metadata } from "next";
import Link from "next/link";
import {
  DollarSign,
  Calendar,
  Shield,
  CheckCircle2,
  ArrowRight,
  Briefcase,
  Clock,
  CreditCard,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { workerFaqs } from "@/data/faqs";
import { roles } from "@/data/roles";
import { RoleCard } from "@/components/role-card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Get Hired - Jobs for Skilled Trades Workers",
  description:
    "Find data center jobs for electricians, HVAC technicians, controls specialists, and more. Clear pay rates, weekly direct deposit, per diem for travelers. Browse open roles now.",
  openGraph: {
    title: "Get Hired - Data Center Jobs | OSO Talent",
    description:
      "Find data center jobs for electricians, HVAC technicians, controls specialists. Clear pay rates, weekly direct deposit, per diem for travelers.",
  },
};

const benefits = [
  {
    icon: DollarSign,
    title: "Clear Pay Rates",
    description: "Know your exact rate before you accept. No surprises, no games with your check.",
  },
  {
    icon: CreditCard,
    title: "Weekly Pay",
    description: "Direct deposit every Friday. Per diem paid weekly, not at project end.",
  },
  {
    icon: Building2,
    title: "Quality Projects",
    description: "Work at top-tier data centers for major operators and contractors.",
  },
  {
    icon: Shield,
    title: "Safety First",
    description: "We partner with companies that prioritize safety. Your wellbeing matters.",
  },
];

const whyJoin = [
  "Transparent pay—rate posted upfront, no bait and switch",
  "Weekly direct deposit, every Friday",
  "Per diem for travel positions paid weekly",
  "We handle badging paperwork and costs",
  "Recruiters who actually understand the trade",
  "Respect for your time and experience",
  "Long-term relationships, not one-and-done placements",
];

const urgentRoles = roles.filter((role) => role.urgent).slice(0, 3);
const featuredRoles = roles.filter((role) => !role.urgent).slice(0, 3);

export default function WorkersPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4">Now hiring nationwide</Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Data center jobs for{" "}
              <span className="text-primary">skilled trades workers</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Electricians, HVAC techs, controls specialists, cabling pros—we connect you 
              with quality data center projects. Clear pay rates, weekly checks, real support.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/roles">
                  Browse Open Roles
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/contact">Submit Your Info</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 border-y bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">100+</p>
              <p className="text-sm text-muted-foreground">Open Positions</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">15+</p>
              <p className="text-sm text-muted-foreground">States Covered</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">$28-55</p>
              <p className="text-sm text-muted-foreground">Hourly Range</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">Weekly</p>
              <p className="text-sm text-muted-foreground">Direct Deposit</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Work With OSO</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We treat workers like professionals, not numbers. Here&apos;s what you get.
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

      {/* Urgent Roles */}
      {urgentRoles.length > 0 && (
        <section className="py-20 md:py-28 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
              <div>
                <Badge variant="destructive" className="mb-4">Urgent Hiring</Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-2">
                  Start This Week
                </h2>
                <p className="text-muted-foreground text-lg">
                  These positions need to be filled immediately.
                </p>
              </div>
              <Button variant="outline" asChild className="mt-4 md:mt-0">
                <Link href="/roles">View All Roles</Link>
              </Button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {urgentRoles.map((role, index) => (
                <RoleCard key={role.id} role={role} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How It Works */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                How to Get Started
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Simple process. No runaround. We respect your time.
              </p>

              <div className="space-y-6">
                {[
                  {
                    icon: Briefcase,
                    title: "Browse open roles",
                    description: "Find positions that match your skills, location preferences, and schedule.",
                  },
                  {
                    icon: Clock,
                    title: "Submit your info",
                    description: "Share your experience and certifications. We verify credentials quickly.",
                  },
                  {
                    icon: Calendar,
                    title: "Accept an offer",
                    description: "Review the details—pay, schedule, location. Accept when you're ready.",
                  },
                  {
                    icon: DollarSign,
                    title: "Start earning",
                    description: "Complete orientation, get to work. Paid weekly, every Friday.",
                  },
                ].map((step, index) => (
                  <div key={step.title} className="flex items-start">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold mr-4">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">{step.title}</h3>
                      <p className="text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-muted rounded-2xl p-8">
              <h3 className="font-semibold text-lg mb-4">What We Offer</h3>
              <ul className="space-y-4">
                {whyJoin.map((item) => (
                  <li key={item} className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-3 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button className="w-full" asChild>
                  <Link href="/roles">
                    Browse Open Roles
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Roles */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">Featured Roles</h2>
              <p className="text-muted-foreground text-lg">
                Popular positions across the country.
              </p>
            </div>
            <Button variant="outline" asChild className="mt-4 md:mt-0">
              <Link href="/roles">View All Roles</Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredRoles.map((role, index) => (
              <RoleCard key={role.id} role={role} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28" id="faq">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Questions About Working With Us
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Straight answers about pay, schedules, and what to expect.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {workerFaqs.map((faq) => (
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
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to find your next job?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Browse open roles and apply today. We&apos;ll be in touch within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/roles">
                  Browse Open Roles
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/contact">Contact a Recruiter</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
