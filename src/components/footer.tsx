import Link from "next/link";
import { Zap, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const footerLinks = {
  company: [
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Careers", href: "/contact" },
  ],
  forEmployers: [
    { name: "Request Talent", href: "/contact" },
    { name: "How It Works", href: "/employers" },
    { name: "Safety & Compliance", href: "/employers#safety" },
  ],
  forWorkers: [
    { name: "Browse Roles", href: "/roles" },
    { name: "Get Hired", href: "/workers" },
    { name: "FAQs", href: "/workers#faq" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      {/* CTA Section */}
      <div className="border-b border-background/10">
        <div className="container mx-auto px-4 py-16">
          <div className="flex flex-col items-center text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold max-w-2xl">
              Ready to build your data center workforce?
            </h2>
            <p className="text-background/70 max-w-xl text-lg">
              Whether you need one technician or a full crew, we deliver qualified skilled trades workers ready to start.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/contact">Request Talent</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-background/20 text-background hover:bg-background/10" asChild>
                <Link href="/roles">Browse Open Roles</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-background">
                <Zap className="h-5 w-5 text-foreground" />
              </div>
              <span className="text-xl font-bold">OSO Talent</span>
            </Link>
            <p className="mt-4 text-background/70 max-w-sm">
              Skilled trades staffing for mission-critical data centers. Electricians, HVAC techs, controls specialists, and more.
            </p>
            <div className="mt-6 space-y-3">
              <div className="flex items-center text-background/70">
                <Mail className="h-4 w-4 mr-3" />
                <a href="mailto:hello@osotalent.com" className="hover:text-background">
                  hello@osotalent.com
                </a>
              </div>
              <div className="flex items-center text-background/70">
                <Phone className="h-4 w-4 mr-3" />
                <a href="tel:+18005551234" className="hover:text-background">
                  (800) 555-1234
                </a>
              </div>
              <div className="flex items-center text-background/70">
                <MapPin className="h-4 w-4 mr-3" />
                <span>Serving data centers nationwide</span>
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-background/70 hover:text-background transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">For Employers</h3>
            <ul className="space-y-3">
              {footerLinks.forEmployers.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-background/70 hover:text-background transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">For Workers</h3>
            <ul className="space-y-3">
              {footerLinks.forWorkers.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-background/70 hover:text-background transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-background/10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-background/50 text-sm">
              © {new Date().getFullYear()} OSO Talent. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-background/50">
              <Link href="/privacy" className="hover:text-background">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-background">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
