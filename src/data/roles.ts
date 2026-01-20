export interface Role {
  id: string;
  slug: string;
  title: string;
  location: string;
  type: "full-time" | "contract" | "temp-to-perm";
  category: "build" | "operations";
  shift: string;
  payRange: string;
  perDiem?: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  benefits: string[];
  postedDate: string;
  urgent?: boolean;
}

export const roles: Role[] = [
  {
    id: "1",
    slug: "lead-electrician-phoenix",
    title: "Lead Electrician",
    location: "Phoenix, AZ",
    type: "full-time",
    category: "build",
    shift: "Day Shift (6AM-4PM)",
    payRange: "$42-52/hr",
    perDiem: "$150/day for travelers",
    description: "Lead a crew of 4-6 electricians on a hyperscale data center build in Phoenix. You'll handle medium voltage switchgear, PDU installations, and critical power distribution. Must be comfortable working in a fast-paced environment with strict safety protocols.",
    requirements: [
      "Arizona Journeyman or Master Electrician License",
      "5+ years commercial/industrial experience",
      "Data center or mission-critical facility experience preferred",
      "Medium voltage experience (15kV+)",
      "OSHA-30 certified",
      "Ability to read and interpret electrical drawings",
      "Clean background check (badging required)"
    ],
    responsibilities: [
      "Lead installation of electrical distribution systems",
      "Coordinate with general contractor and other trades",
      "Ensure crew compliance with safety protocols",
      "Perform quality checks on all installations",
      "Manage material logistics for your crew",
      "Mentor apprentices and junior electricians"
    ],
    benefits: [
      "Weekly pay via direct deposit",
      "Per diem for travelers",
      "Health insurance after 60 days",
      "Overtime available",
      "Tool allowance"
    ],
    postedDate: "2024-01-15",
    urgent: true
  },
  {
    id: "2",
    slug: "hvac-technician-ashburn",
    title: "HVAC/Mechanical Technician",
    location: "Ashburn, VA",
    type: "full-time",
    category: "operations",
    shift: "Rotating 12-hour shifts",
    payRange: "$38-48/hr",
    description: "Maintain and troubleshoot critical cooling systems at a Tier III+ data center in Ashburn. You'll work on chillers, CRAHs, CRACs, and precision cooling units keeping servers at optimal temperatures 24/7.",
    requirements: [
      "EPA 608 Universal Certification",
      "5+ years HVAC experience",
      "Experience with chillers (500+ ton)",
      "BMS/controls experience preferred",
      "Valid driver's license",
      "Ability to pass background check and drug screening"
    ],
    responsibilities: [
      "Perform preventive maintenance on cooling equipment",
      "Respond to alarms and troubleshoot issues",
      "Monitor BMS for temperature anomalies",
      "Coordinate with vendors for major repairs",
      "Maintain detailed maintenance logs",
      "Participate in emergency response drills"
    ],
    benefits: [
      "Competitive base pay + shift differential",
      "Full medical, dental, vision",
      "401(k) with 4% match",
      "Paid training and certifications",
      "Stable, long-term position"
    ],
    postedDate: "2024-01-12"
  },
  {
    id: "3",
    slug: "fiber-cabling-technician-dallas",
    title: "Fiber/Network Cabling Technician",
    location: "Dallas, TX",
    type: "contract",
    category: "build",
    shift: "Day Shift (7AM-5PM)",
    payRange: "$28-36/hr",
    perDiem: "$125/day",
    description: "Install structured cabling infrastructure in a new data center build. Work includes fiber optic installation, termination, testing, and cable management. Fast-paced project with 6+ months of work.",
    requirements: [
      "BICSI Installer 1 or equivalent experience",
      "3+ years structured cabling experience",
      "Fiber termination and testing (OTDR)",
      "Experience with cable tray and ladder rack",
      "Comfortable working at heights",
      "Own basic hand tools"
    ],
    responsibilities: [
      "Install fiber and copper cabling per specifications",
      "Terminate and test fiber connections",
      "Label and document all installations",
      "Maintain clean and organized work areas",
      "Follow cable management standards",
      "Report progress to project lead daily"
    ],
    benefits: [
      "Weekly pay",
      "Per diem for travelers",
      "Overtime available (50+ hours common)",
      "Safety bonuses",
      "Long-term project stability"
    ],
    postedDate: "2024-01-14",
    urgent: true
  },
  {
    id: "4",
    slug: "controls-bms-technician-chicago",
    title: "Controls/BMS Technician",
    location: "Chicago, IL",
    type: "full-time",
    category: "operations",
    shift: "Day Shift with on-call rotation",
    payRange: "$45-55/hr",
    description: "Program, maintain, and troubleshoot building automation systems for a portfolio of data centers. Deep knowledge of Tridium Niagara, Schneider, or Siemens platforms required.",
    requirements: [
      "5+ years BMS/controls experience",
      "Niagara N4 certification preferred",
      "Strong networking knowledge (IP, BACnet, Modbus)",
      "PLC programming experience",
      "Electrical troubleshooting skills",
      "Excellent documentation habits"
    ],
    responsibilities: [
      "Program and commission BMS systems",
      "Integrate new equipment into existing BMS",
      "Troubleshoot control sequences and sensor issues",
      "Develop and maintain system graphics",
      "Train operations staff on BMS functions",
      "Create and update system documentation"
    ],
    benefits: [
      "Competitive salary",
      "Company vehicle or car allowance",
      "Full benefits package",
      "Certification reimbursement",
      "Flexible schedule"
    ],
    postedDate: "2024-01-10"
  },
  {
    id: "5",
    slug: "ups-battery-technician-atlanta",
    title: "UPS/Battery Technician",
    location: "Atlanta, GA",
    type: "full-time",
    category: "operations",
    shift: "Day Shift with emergency call-out",
    payRange: "$35-45/hr",
    description: "Maintain UPS systems and battery strings at multiple data center sites. Perform testing, replacements, and emergency repairs to ensure continuous power availability.",
    requirements: [
      "3+ years UPS maintenance experience",
      "Experience with large UPS systems (500kVA+)",
      "VRLA and lithium-ion battery experience",
      "Electrical testing equipment proficiency",
      "NFPA 70E training",
      "Valid driver's license"
    ],
    responsibilities: [
      "Perform preventive maintenance on UPS systems",
      "Conduct battery capacity testing",
      "Replace failed batteries and components",
      "Respond to UPS alarms and failures",
      "Coordinate with OEM vendors",
      "Maintain detailed service records"
    ],
    benefits: [
      "Stable employment",
      "Company truck and tools provided",
      "Health and dental insurance",
      "On-call pay",
      "Growth opportunities"
    ],
    postedDate: "2024-01-08"
  },
  {
    id: "6",
    slug: "generator-technician-seattle",
    title: "Generator Technician",
    location: "Seattle, WA",
    type: "full-time",
    category: "operations",
    shift: "Day Shift with 24/7 on-call",
    payRange: "$40-50/hr",
    description: "Maintain diesel generators and associated switchgear at critical facilities. Ensure backup power systems are ready to support 100% load transfer at a moment's notice.",
    requirements: [
      "5+ years generator maintenance experience",
      "Experience with large diesel generators (2MW+)",
      "Paralleling switchgear knowledge",
      "Fuel system maintenance experience",
      "Strong mechanical aptitude",
      "Clean driving record"
    ],
    responsibilities: [
      "Perform weekly generator exercising",
      "Conduct annual load bank testing",
      "Maintain fuel quality and storage systems",
      "Troubleshoot and repair generator issues",
      "Coordinate fuel deliveries",
      "Document all maintenance activities"
    ],
    benefits: [
      "Competitive pay",
      "Full benefits",
      "Paid certifications",
      "Stable schedule",
      "Growth path to lead tech"
    ],
    postedDate: "2024-01-11"
  },
  {
    id: "7",
    slug: "security-low-voltage-tech-denver",
    title: "Security/Low Voltage Technician",
    location: "Denver, CO",
    type: "contract",
    category: "build",
    shift: "Day Shift (7AM-4PM)",
    payRange: "$30-38/hr",
    perDiem: "$135/day",
    description: "Install access control, CCTV, and intrusion detection systems in a new data center. Work with Lenel, Genetec, and similar enterprise security platforms.",
    requirements: [
      "3+ years low voltage experience",
      "Experience with enterprise security systems",
      "IP camera and NVR installation",
      "Access control programming",
      "Structured cabling skills",
      "Ability to obtain security clearance"
    ],
    responsibilities: [
      "Install security cameras and access control devices",
      "Terminate and test low voltage cabling",
      "Program access control panels",
      "Configure IP cameras and NVR",
      "Coordinate with security consultants",
      "Complete as-built documentation"
    ],
    benefits: [
      "Weekly pay",
      "Per diem for qualified travelers",
      "Overtime opportunities",
      "Project completion bonus",
      "Safety incentives"
    ],
    postedDate: "2024-01-13"
  },
  {
    id: "8",
    slug: "maintenance-technician-reno",
    title: "Facility Maintenance Technician",
    location: "Reno, NV",
    type: "full-time",
    category: "operations",
    shift: "Night Shift (6PM-6AM)",
    payRange: "$32-40/hr",
    description: "General maintenance support for a 24/7 data center operation. Handle work orders, preventive maintenance, and support critical systems technicians during emergencies.",
    requirements: [
      "3+ years facility maintenance experience",
      "Basic electrical and mechanical skills",
      "HVAC fundamentals knowledge",
      "Comfortable with night shift schedule",
      "Strong work ethic and reliability",
      "Background check required"
    ],
    responsibilities: [
      "Complete daily work orders",
      "Perform general building maintenance",
      "Assist critical systems technicians",
      "Monitor facility rounds",
      "Respond to facility alarms",
      "Maintain clean and safe work environment"
    ],
    benefits: [
      "Night shift differential (+15%)",
      "Full benefits after 90 days",
      "Consistent schedule (4x10)",
      "Training and advancement",
      "Stable long-term position"
    ],
    postedDate: "2024-01-09"
  },
  {
    id: "9",
    slug: "ironworker-welder-columbus",
    title: "Ironworker/Welder",
    location: "Columbus, OH",
    type: "contract",
    category: "build",
    shift: "Day Shift (6AM-4:30PM)",
    payRange: "$35-45/hr",
    perDiem: "$140/day",
    description: "Structural steel work on a large-scale data center project. Install steel framing, equipment supports, and cable tray supports. Welding certification required.",
    requirements: [
      "Journeyman Ironworker or 5+ years experience",
      "AWS D1.1 welding certification",
      "OSHA-30 certified",
      "Fall protection trained",
      "Ability to read structural drawings",
      "Own hand tools and welding hood"
    ],
    responsibilities: [
      "Erect structural steel per drawings",
      "Fabricate and install equipment supports",
      "Perform field welding as required",
      "Install cable tray supports",
      "Maintain safe work practices",
      "Coordinate with other trades"
    ],
    benefits: [
      "Competitive scale rates",
      "Weekly pay",
      "Per diem for travelers",
      "Long-term project (12+ months)",
      "Overtime available"
    ],
    postedDate: "2024-01-14",
    urgent: true
  },
  {
    id: "10",
    slug: "rigging-crane-operator-portland",
    title: "Rigging/Crane Signalperson",
    location: "Portland, OR",
    type: "contract",
    category: "build",
    shift: "Day Shift (7AM-5PM)",
    payRange: "$32-40/hr",
    perDiem: "$130/day",
    description: "Support heavy equipment setting and material handling at a data center construction site. Work closely with crane operators to safely position generators, switchgear, and mechanical equipment.",
    requirements: [
      "NCCCO Signalperson certification",
      "3+ years rigging experience",
      "Knowledge of lift plans and load charts",
      "Experience with heavy equipment setting",
      "Strong communication skills",
      "OSHA-30 certified"
    ],
    responsibilities: [
      "Direct crane operations safely",
      "Rig equipment for lifting",
      "Verify lift plans before operations",
      "Inspect rigging equipment daily",
      "Coordinate with equipment vendors",
      "Maintain clear communication with crane operator"
    ],
    benefits: [
      "Weekly pay",
      "Per diem for travelers",
      "Consistent work schedule",
      "Safety-focused environment",
      "Project duration 8+ months"
    ],
    postedDate: "2024-01-12"
  }
];

export const roleCategories = {
  build: "Build/Construction",
  operations: "Operations/Maintenance"
} as const;

export const roleTypes = {
  "full-time": "Full-Time",
  "contract": "Contract",
  "temp-to-perm": "Temp-to-Perm"
} as const;

export function getRoleBySlug(slug: string): Role | undefined {
  return roles.find(role => role.slug === slug);
}

export function getRolesByCategory(category: "build" | "operations"): Role[] {
  return roles.filter(role => role.category === category);
}

export function filterRoles(filters: {
  category?: string;
  type?: string;
  location?: string;
  search?: string;
}): Role[] {
  return roles.filter(role => {
    if (filters.category && filters.category !== "all" && role.category !== filters.category) {
      return false;
    }
    if (filters.type && filters.type !== "all" && role.type !== filters.type) {
      return false;
    }
    if (filters.location && filters.location !== "all" && !role.location.toLowerCase().includes(filters.location.toLowerCase())) {
      return false;
    }
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      return (
        role.title.toLowerCase().includes(searchLower) ||
        role.location.toLowerCase().includes(searchLower) ||
        role.description.toLowerCase().includes(searchLower)
      );
    }
    return true;
  });
}

export const locations = [...new Set(roles.map(role => role.location))];
