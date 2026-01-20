"use client";

import { motion } from "framer-motion";
import { Shield, BadgeCheck, FileCheck, BookOpen, HardHat, Lock } from "lucide-react";

const safetyItems = [
  {
    icon: HardHat,
    title: "OSHA-First Culture",
    description: "Every worker holds current OSHA-10 minimum. Leads and supervisors carry OSHA-30. We verify before deployment.",
  },
  {
    icon: BadgeCheck,
    title: "Background Checks",
    description: "National criminal background screening for all workers. Results returned in 3-5 business days. We cover the cost.",
  },
  {
    icon: Lock,
    title: "Badging Ready",
    description: "Workers arrive prepared for site badging requirements. We coordinate documentation and clearance timelines.",
  },
  {
    icon: FileCheck,
    title: "Drug Screening",
    description: "Pre-employment testing standard. Random and post-incident testing available per client requirements.",
  },
  {
    icon: BookOpen,
    title: "Site-Specific Training",
    description: "We can coordinate additional safety training—confined space, fall protection, NFPA 70E—before workers arrive.",
  },
  {
    icon: Shield,
    title: "Compliance Documentation",
    description: "Full documentation packages available: certifications, training records, I-9s. Audit-ready files on request.",
  },
];

export function SafetyCompliance() {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-primary/10 mb-4">
            <Shield className="h-7 w-7 text-primary" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Safety & Compliance</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Data centers run on uptime, and uptime depends on safe, qualified workers. We take safety seriously so you can focus on the build.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {safetyItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted mr-4">
                <item.icon className="h-5 w-5 text-foreground" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
