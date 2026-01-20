export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: "workers" | "employers" | "general";
}

export const faqs: FAQ[] = [
  {
    id: "1",
    question: "What's the pay structure?",
    answer: "You'll know your exact hourly rate before accepting any position. We pay weekly via direct deposit—no waiting two weeks for your money. Overtime is paid at 1.5x after 40 hours in most states. We're transparent about rates because you deserve to know what you're earning.",
    category: "workers"
  },
  {
    id: "2",
    question: "Do you offer per diem for travel positions?",
    answer: "Yes. Per diem rates are listed clearly in each job posting—typically $125-$150 per day depending on location costs. Per diem is paid weekly along with your regular wages, not lumped into some end-of-project payout. We can also help arrange lodging if you prefer.",
    category: "workers"
  },
  {
    id: "3",
    question: "What shifts are typical for data center work?",
    answer: "It depends on the role. Construction projects usually run day shifts (6 or 7 AM start). Operations roles often have rotating 12-hour shifts or dedicated day/night positions. We'll tell you the exact schedule before you commit—no surprises about suddenly working nights.",
    category: "workers"
  },
  {
    id: "4",
    question: "What about badging and background checks?",
    answer: "Most data centers require security clearance and badging. We handle the paperwork and cover the costs. Background checks typically take 3-5 business days. We'll let you know upfront if a site has specific requirements so you can make an informed decision.",
    category: "workers"
  },
  {
    id: "5",
    question: "Is drug screening required?",
    answer: "Most data center clients require pre-employment drug screening, and some require random testing during employment. This is standard for mission-critical facilities. We'll always tell you the testing requirements before you start the application process.",
    category: "workers"
  },
  {
    id: "6",
    question: "Do you place union and non-union workers?",
    answer: "We work with both union and non-union projects depending on the site and client requirements. We're neutral on this—we match workers with appropriate opportunities regardless of union status. Each job posting clearly indicates the labor agreement situation.",
    category: "workers"
  },
  {
    id: "7",
    question: "How quickly can you fill positions?",
    answer: "For standard requests, we typically present qualified candidates within 48-72 hours. For urgent needs or larger crews, we can often mobilize faster. Our network includes workers who are between projects and ready to start immediately with current certifications.",
    category: "employers"
  },
  {
    id: "8",
    question: "How do you verify qualifications?",
    answer: "We verify every license, certification, and credential before presenting candidates. This includes state electrical licenses, EPA certifications, OSHA training, welding certs, and specialized credentials. We also conduct reference checks with previous supervisors—not just HR contacts.",
    category: "employers"
  },
  {
    id: "9",
    question: "What if a worker doesn't work out?",
    answer: "If someone isn't meeting expectations, tell us immediately. We'll either work with them to correct the issue or provide a replacement. We don't charge for workers who don't complete their first week. Our reputation depends on sending you people who perform.",
    category: "employers"
  },
  {
    id: "10",
    question: "Do your workers understand data center requirements?",
    answer: "Our recruiters have industry experience—they know what 'hot aisle/cold aisle' means and why you can't just shut down a UPS. We specifically recruit workers with mission-critical facility experience, and we train our team on data center operations so they can properly screen candidates.",
    category: "employers"
  },
  {
    id: "11",
    question: "What safety certifications do your workers have?",
    answer: "Minimum requirements include OSHA-10 for all field workers, OSHA-30 for leads and supervisors. Many of our workers also hold NFPA 70E electrical safety certification, confined space, and fall protection training. We can also coordinate additional site-specific training as needed.",
    category: "general"
  },
  {
    id: "12",
    question: "What geographic areas do you cover?",
    answer: "We place workers in data center markets nationwide, with particularly deep networks in Virginia, Texas, Arizona, Nevada, Ohio, Georgia, and the Pacific Northwest. For construction projects, many of our workers are willing to travel with appropriate per diem packages.",
    category: "general"
  }
];

export const workerFaqs = faqs.filter(faq => faq.category === "workers" || faq.category === "general");
export const employerFaqs = faqs.filter(faq => faq.category === "employers" || faq.category === "general");
