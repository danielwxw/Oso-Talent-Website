import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  Clock,
  DollarSign,
  Calendar,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Briefcase,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { roles, getRoleBySlug, roleCategories, roleTypes } from "@/data/roles";

interface RolePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return roles.map((role) => ({
    slug: role.slug,
  }));
}

export async function generateMetadata({ params }: RolePageProps): Promise<Metadata> {
  const { slug } = await params;
  const role = getRoleBySlug(slug);

  if (!role) {
    return {
      title: "Role Not Found",
    };
  }

  return {
    title: `${role.title} - ${role.location}`,
    description: `${role.title} position in ${role.location}. ${role.payRange}. ${role.description.slice(0, 150)}...`,
    openGraph: {
      title: `${role.title} - ${role.location} | OSO Talent`,
      description: `${role.payRange}. ${role.shift}. ${role.description.slice(0, 150)}...`,
    },
  };
}

export default async function RolePage({ params }: RolePageProps) {
  const { slug } = await params;
  const role = getRoleBySlug(slug);

  if (!role) {
    notFound();
  }

  return (
    <>
      {/* Header */}
      <section className="py-8 bg-gradient-to-b from-background to-muted/30 border-b">
        <div className="container mx-auto px-4">
          <Link
            href="/roles"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to all roles
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant={role.category === "build" ? "default" : "secondary"}>
                  {roleCategories[role.category]}
                </Badge>
                <Badge variant="outline">{roleTypes[role.type]}</Badge>
                {role.urgent && (
                  <Badge variant="destructive" className="flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    Urgent Hiring
                  </Badge>
                )}
              </div>

              <h1 className="text-3xl md:text-4xl font-bold mb-4">{role.title}</h1>

              <div className="flex flex-wrap gap-4 text-muted-foreground">
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-2" />
                  {role.location}
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-2" />
                  {role.shift}
                </div>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2" />
                  Posted {new Date(role.postedDate).toLocaleDateString()}
                </div>
              </div>
            </div>

            <div className="lg:text-right">
              <div className="text-3xl font-bold text-primary mb-2">{role.payRange}</div>
              {role.perDiem && (
                <p className="text-muted-foreground mb-4">+ {role.perDiem}</p>
              )}
              <Button size="lg" asChild>
                <Link href="/contact">Apply Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Description */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Briefcase className="h-5 w-5 mr-2" />
                    About This Role
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {role.description}
                  </p>
                </CardContent>
              </Card>

              {/* Requirements */}
              <Card>
                <CardHeader>
                  <CardTitle>Requirements</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {role.requirements.map((req, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-primary mr-3 mt-0.5 shrink-0" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Responsibilities */}
              <Card>
                <CardHeader>
                  <CardTitle>Responsibilities</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {role.responsibilities.map((resp, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-muted-foreground mr-3 mt-0.5 shrink-0" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Benefits */}
              <Card>
                <CardHeader>
                  <CardTitle>What You&apos;ll Get</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {role.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mr-3 mt-0.5 shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Apply Card */}
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <div className="text-2xl font-bold text-primary mb-1">
                      {role.payRange}
                    </div>
                    {role.perDiem && (
                      <p className="text-sm text-muted-foreground">
                        + {role.perDiem}
                      </p>
                    )}
                  </div>

                  <Separator className="my-4" />

                  <div className="space-y-3 text-sm mb-6">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Location</span>
                      <span className="font-medium">{role.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Schedule</span>
                      <span className="font-medium">{role.shift}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Type</span>
                      <span className="font-medium">{roleTypes[role.type]}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Category</span>
                      <span className="font-medium">{roleCategories[role.category]}</span>
                    </div>
                  </div>

                  <Button className="w-full" size="lg" asChild>
                    <Link href="/contact">Apply for This Role</Link>
                  </Button>

                  <p className="text-xs text-muted-foreground text-center mt-4">
                    We&apos;ll be in touch within 24 hours
                  </p>
                </CardContent>
              </Card>

              {/* Quick Facts */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Quick Facts</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div className="flex items-start">
                    <DollarSign className="h-4 w-4 text-primary mr-2 mt-0.5" />
                    <div>
                      <p className="font-medium">Weekly Pay</p>
                      <p className="text-muted-foreground">Direct deposit every Friday</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Building2 className="h-4 w-4 text-primary mr-2 mt-0.5" />
                    <div>
                      <p className="font-medium">Mission-Critical Facility</p>
                      <p className="text-muted-foreground">Work at a top-tier data center</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle2 className="h-4 w-4 text-primary mr-2 mt-0.5" />
                    <div>
                      <p className="font-medium">Verified Employer</p>
                      <p className="text-muted-foreground">Background-checked client</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Questions about this role?</h2>
            <p className="text-muted-foreground mb-6">
              Talk to a recruiter who understands the trade. We&apos;ll give you straight answers.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild>
                <Link href="/contact">Contact a Recruiter</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/roles">Browse More Roles</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
