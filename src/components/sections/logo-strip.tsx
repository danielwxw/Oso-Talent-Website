"use client";

import { motion } from "framer-motion";

const placeholderLogos = [
  "Hyperscale Builder",
  "DataCore",
  "CriticalEdge",
  "Vault DC",
  "PowerGrid Systems",
  "NexGen Colo",
];

export function LogoStrip() {
  return (
    <section className="py-12 border-y bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-muted-foreground mb-8"
        >
          Trusted by data center operators, general contractors, and critical facilities teams
        </motion.p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {placeholderLogos.map((logo, index) => (
            <motion.div
              key={logo}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-center"
            >
              <div className="h-8 px-4 flex items-center justify-center bg-muted rounded">
                <span className="text-sm font-medium text-muted-foreground">{logo}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
