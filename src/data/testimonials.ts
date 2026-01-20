export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  title: string;
  company: string;
  type: "employer" | "worker";
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    quote: "We were three weeks behind on our electrical install when we called OSO. They had 12 licensed electricians on-site within 5 days. Every one of them showed up with OSHA-30, drug screens cleared, and ready to badge. We finished on schedule.",
    name: "Marcus Chen",
    title: "Project Superintendent",
    company: "Hyperscale Builder Group",
    type: "employer"
  },
  {
    id: "2",
    quote: "Other staffing agencies sent us warm bodies. OSO sent us actual data center technicians who understood what 99.999% uptime means. Our critical facilities team finally has the bench strength we need.",
    name: "Jennifer Walsh",
    title: "Senior Facilities Manager",
    company: "Regional Colo Provider",
    type: "employer"
  },
  {
    id: "3",
    quote: "Clear pay rate from day one, per diem hit my account every Friday, and they actually told me what site rules to expect before I showed up. First staffing company that treated me like a professional, not a number.",
    name: "Robert Martinez",
    title: "Lead Electrician",
    company: "15 years in the trade",
    type: "worker"
  },
  {
    id: "4",
    quote: "The GC wanted to rush our crew through safety orientation. OSO's site rep pushed back and made sure we did it right. That's when I knew these guys actually care about their workers going home safe.",
    name: "David Thompson",
    title: "HVAC Technician",
    company: "8 years data center experience",
    type: "worker"
  },
  {
    id: "5",
    quote: "I've worked with a dozen staffing companies over 20 years. OSO is the first one where the recruiter actually knew what a PDU is and could talk technical. Makes the whole process faster when you're not explaining basics.",
    name: "Kevin O'Brien",
    title: "Controls Technician",
    company: "12 years in critical facilities",
    type: "worker"
  },
  {
    id: "6",
    quote: "Our emergency generator maintenance contract needed coverage in 48 hours when our vendor dropped the ball. OSO had two qualified techs on a plane that night. That's the kind of response you need in this business.",
    name: "Sarah Kim",
    title: "Director of Operations",
    company: "Enterprise Data Center Portfolio",
    type: "employer"
  }
];
