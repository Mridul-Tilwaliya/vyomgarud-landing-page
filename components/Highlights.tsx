"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const highlights = [
  {
    title: "99.9% Uptime Reliability",
    description: "Mission-critical systems designed for continuous operation in extreme conditions"
  },
  {
    title: "Sub-Meter Precision",
    description: "Advanced GPS and sensor fusion delivering centimeter-level accuracy for tactical operations"
  },
  {
    title: "Real-Time Command & Control",
    description: "Secure, low-latency communication systems enabling instant response and mission adaptation"
  }
];

export default function Highlights() {
  return (
    <section className="py-20 sm:py-24 lg:py-32 bg-charcoal">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
              <span className="text-white">Why</span>{" "}
              <span className="text-orange">VyomGarud</span>
              <span className="text-white">.</span>
            </h2>
          </motion.div>

          <div className="space-y-8">
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-6 p-6 rounded-lg bg-charcoal-light border border-white/5 hover:border-orange/30 transition-all duration-300"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ x: 10 }}
              >
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-8 h-8 text-orange" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {highlight.title}
                  </h3>
                  <p className="text-gray-400 text-lg leading-relaxed">
                    {highlight.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

