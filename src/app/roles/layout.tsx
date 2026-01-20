import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Open Roles - Data Center Jobs",
  description:
    "Browse open data center jobs for electricians, HVAC technicians, controls specialists, fiber techs, and more. Clear pay rates, verified employers, positions nationwide.",
  openGraph: {
    title: "Open Roles - Data Center Jobs | OSO Talent",
    description:
      "Browse open data center jobs. Clear pay rates, verified employers, positions nationwide.",
  },
};

export default function RolesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
