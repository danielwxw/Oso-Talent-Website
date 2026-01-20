"use client";

import { motion } from "framer-motion";
import { ClipboardList, UserCheck, Rocket, Search, FileCheck, Briefcase } from "lucide-react";

const employerSteps = [
  {
    icon: ClipboardList,
    step: "1",
    title: "Tell us what you need",
    description: "Share job requirements, certifications needed, start date, and crew size. We'll confirm details within 4 hours.",
  },
  {
    icon: UserCheck,
    step: "2",
    title: "Review qualified candidates",
    description: "We present pre-screened workers with verified licenses, OSHA certs, and relevant experience. No resume spam.",
  },
  {
    icon: Rocket,
    step: "3",
    title: "Workers show up ready",
    description: "Background checks done, drug screens cleared, PPE in hand. Your crew arrives prepared to work day one.",
  },
];

const workerSteps = [
  {
    icon: Search,
    step: "1",
    title: "Browse open roles",
    description: "Find positions that match your skills and preferences. Clear pay rates, locations, and schedules listed upfront.",
  },
  {
    icon: FileCheck,
    step: "2",
    title: "Submit your info",
    description: "Share your experience, licenses, and certifications. We verify credentials and handle the paperwork.",
  },
  {
    icon: Briefcase,
    step: "3",
    title: "Start earning",
    description: "Accept an offer, complete orientation, and get to work. Weekly pay, no surprises on your check.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Simple process, fast results. Whether you&apos;re hiring or looking for work.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* For Employers */}
          <div>
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xl font-semibold mb-8 text-center lg:text-left"
            >
              For Employers
            </motion.h3>
            <div className="space-y-8">
              {employerSteps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start"
                >
                  <div className="flex-shrink-0 mr-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                      {step.step}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">{step.title}</h4>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* For Workers */}
          <div>
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xl font-semibold mb-8 text-center lg:text-left"
            >
              For Workers
            </motion.h3>
            <div className="space-y-8">
              {workerSteps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start"
                >
                  <div className="flex-shrink-0 mr-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground font-bold">
                      {step.step}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">{step.title}</h4>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
