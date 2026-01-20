import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone, MapPin, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with OSO Talent. Request skilled trades workers for your data center project or inquire about open positions. We respond within 4 hours.",
  openGraph: {
    title: "Contact OSO Talent | Data Center Staffing",
    description:
      "Request skilled trades workers for your data center project or inquire about jobs. We respond within 4 hours.",
  },
};

const contactMethods = [
  {
    icon: Phone,
    title: "Call Us",
    value: "(800) 555-1234",
    href: "tel:+18005551234",
    description: "Mon-Fri 7AM-6PM EST",
  },
  {
    icon: Mail,
    title: "Email Us",
    value: "hello@osotalent.com",
    href: "mailto:hello@osotalent.com",
    description: "We respond within 4 hours",
  },
  {
    icon: Clock,
    title: "Response Time",
    value: "Within 4 hours",
    description: "For all employer inquiries",
  },
  {
    icon: MapPin,
    title: "Coverage",
    value: "Nationwide",
    description: "15+ states with active projects",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Let&apos;s talk
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Need skilled trades workers for your data center project? Looking for your next job? 
              We respond to all inquiries within 4 hours during business hours.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-8 border-y bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {contactMethods.map((method) => (
              <div key={method.title} className="text-center">
                <method.icon className="h-6 w-6 mx-auto mb-2 text-primary" />
                <p className="text-sm text-muted-foreground">{method.title}</p>
                {method.href ? (
                  <a
                    href={method.href}
                    className="font-semibold hover:text-primary transition-colors"
                  >
                    {method.value}
                  </a>
                ) : (
                  <p className="font-semibold">{method.value}</p>
                )}
                <p className="text-xs text-muted-foreground mt-1">{method.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Forms */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Employer Form */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Request Talent</CardTitle>
                <p className="text-sm text-muted-foreground">
                  For employers looking to hire skilled trades workers
                </p>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="employer-first-name">First Name</Label>
                      <Input id="employer-first-name" placeholder="John" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="employer-last-name">Last Name</Label>
                      <Input id="employer-last-name" placeholder="Smith" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="employer-company">Company</Label>
                    <Input id="employer-company" placeholder="Your company name" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="employer-email">Work Email</Label>
                    <Input id="employer-email" type="email" placeholder="john@company.com" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="employer-phone">Phone</Label>
                    <Input id="employer-phone" type="tel" placeholder="(555) 123-4567" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="employer-type">What type of company?</Label>
                    <Select>
                      <SelectTrigger id="employer-type">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="operator">Data Center Operator</SelectItem>
                        <SelectItem value="colo">Colocation Provider</SelectItem>
                        <SelectItem value="gc">General Contractor</SelectItem>
                        <SelectItem value="epc">EPC</SelectItem>
                        <SelectItem value="mep">MEP Contractor</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="employer-roles">What roles do you need?</Label>
                    <Textarea
                      id="employer-roles"
                      placeholder="E.g., 5 journeyman electricians, 2 HVAC techs for a project in Phoenix starting March 1..."
                      rows={4}
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    Submit Request
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    We&apos;ll respond within 4 business hours
                  </p>
                </form>
              </CardContent>
            </Card>

            {/* Worker Form */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Get Hired</CardTitle>
                <p className="text-sm text-muted-foreground">
                  For skilled trades workers looking for data center jobs
                </p>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="worker-first-name">First Name</Label>
                      <Input id="worker-first-name" placeholder="John" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="worker-last-name">Last Name</Label>
                      <Input id="worker-last-name" placeholder="Smith" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="worker-email">Email</Label>
                    <Input id="worker-email" type="email" placeholder="john@email.com" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="worker-phone">Phone</Label>
                    <Input id="worker-phone" type="tel" placeholder="(555) 123-4567" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="worker-trade">Primary Trade</Label>
                    <Select>
                      <SelectTrigger id="worker-trade">
                        <SelectValue placeholder="Select your trade" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="electrician">Electrician</SelectItem>
                        <SelectItem value="hvac">HVAC/Mechanical</SelectItem>
                        <SelectItem value="controls">Controls/BMS</SelectItem>
                        <SelectItem value="fiber">Fiber/Cabling</SelectItem>
                        <SelectItem value="ups">UPS/Battery</SelectItem>
                        <SelectItem value="generator">Generator</SelectItem>
                        <SelectItem value="security">Security/Low Voltage</SelectItem>
                        <SelectItem value="ironworker">Ironworker/Welder</SelectItem>
                        <SelectItem value="rigging">Rigging/Crane</SelectItem>
                        <SelectItem value="maintenance">Facility Maintenance</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="worker-location">Current Location</Label>
                    <Input id="worker-location" placeholder="City, State" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="worker-travel">Willing to travel?</Label>
                    <Select>
                      <SelectTrigger id="worker-travel">
                        <SelectValue placeholder="Select option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="local">Local only (no travel)</SelectItem>
                        <SelectItem value="regional">Regional (within 100 miles)</SelectItem>
                        <SelectItem value="travel">Willing to travel with per diem</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="worker-experience">Experience & Certifications</Label>
                    <Textarea
                      id="worker-experience"
                      placeholder="E.g., 8 years as a journeyman electrician, OSHA-30, experience with medium voltage switchgear..."
                      rows={4}
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    Submit Info
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    We&apos;ll be in touch within 24 hours
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Have questions?</h2>
            <p className="text-muted-foreground mb-6">
              Check out our FAQ sections for employers and workers, or give us a call.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="outline" asChild>
                <Link href="/employers">Employer FAQ</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/workers#faq">Worker FAQ</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
