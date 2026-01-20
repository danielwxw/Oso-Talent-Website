"use client";

import { motion } from "framer-motion";
import {
  Zap,
  Wind,
  Monitor,
  Cable,
  Shield,
  Battery,
  Cog,
  Wrench,
  Hammer,
  Truck,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const buildRoles = [
  {
    icon: Zap,
    title: "Electricians",
    description: "Journeymen, masters, apprentices for MV/LV distribution, switchgear, PDUs",
  },
  {
    icon: Wind,
    title: "HVAC/Mechanical",
    description: "Chillers, CRAHs, piping, precision cooling installation",
  },
  {
    icon: Cable,
    title: "Fiber & Cabling",
    description: "Structured cabling, fiber termination, cable tray installation",
  },
  {
    icon: Hammer,
    title: "Ironworkers & Welders",
    description: "Structural steel, equipment supports, AWS-certified welding",
  },
  {
    icon: Truck,
    title: "Rigging & Crane",
    description: "Signal persons, riggers, heavy equipment setting",
  },
];

const opsRoles = [
  {
    icon: Battery,
    title: "UPS/Battery Techs",
    description: "UPS maintenance, battery testing, critical power systems",
  },
  {
    icon: Cog,
    title: "Generator Techs",
    description: "Diesel generator maintenance, fuel systems, ATS",
  },
  {
    icon: Monitor,
    title: "Controls/BMS",
    description: "Building automation, Niagara, Schneider, integration",
  },
  {
    icon: Shield,
    title: "Security/Low Voltage",
    description: "Access control, CCTV, intrusion detection systems",
  },
  {
    icon: Wrench,
    title: "Facility Maintenance",
    description: "General maintenance, rounds, work orders, support",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function RolesWeStaff() {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Roles We Staff</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From ground-up construction to 24/7 operations, we place skilled trades workers across every phase of data center work.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Build/Construction */}
          <div>
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xl font-semibold mb-6 flex items-center"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded bg-primary text-primary-foreground text-sm font-bold mr-3">
                B
              </span>
              Build / Construction
            </motion.h3>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-4"
            >
              {buildRoles.map((role) => (
                <motion.div key={role.title} variants={itemVariants}>
                  <Card className="hover:shadow-md transition-shadow">
                    <CardContent className="flex items-start p-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 mr-4">
                        <role.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{role.title}</h4>
                        <p className="text-sm text-muted-foreground">{role.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Operations/Maintenance */}
          <div>
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xl font-semibold mb-6 flex items-center"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded bg-secondary text-secondary-foreground text-sm font-bold mr-3">
                O
              </span>
              Operations / Maintenance
            </motion.h3>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-4"
            >
              {opsRoles.map((role) => (
                <motion.div key={role.title} variants={itemVariants}>
                  <Card className="hover:shadow-md transition-shadow">
                    <CardContent className="flex items-start p-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary mr-4">
                        <role.icon className="h-5 w-5 text-secondary-foreground" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{role.title}</h4>
                        <p className="text-sm text-muted-foreground">{role.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
