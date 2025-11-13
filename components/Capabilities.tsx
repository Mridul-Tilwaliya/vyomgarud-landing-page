"use client";

import { motion } from "framer-motion";
import { Shield, Zap, Radar, Cpu } from "lucide-react";

const capabilities = [
  {
    icon: Shield,
    title: "Military-Grade Security",
    description: "Advanced encryption and secure communication protocols ensuring mission-critical data protection and operational security.",
    color: "from-orange to-orange-dark"
  },
  {
    icon: Radar,
    title: "Advanced Autonomy",
    description: "AI-powered flight systems with real-time decision making, obstacle avoidance, and autonomous mission execution capabilities.",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Zap,
    title: "Precision Engineering",
    description: "Rigorous testing and quality assurance processes delivering UAV systems with exceptional durability and performance standards.",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: Cpu,
    title: "Real-Time Intelligence",
    description: "Integrated sensor suites and processing units providing actionable intelligence and situational awareness for tactical operations.",
    color: "from-green-500 to-emerald-500"
  }
];

export default function Capabilities() {
  return (
    <section id="capabilities" className="py-20 sm:py-24 lg:py-32 bg-charcoal-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            <span className="text-white">Capabilities</span>
            <span className="text-orange">.</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Comprehensive UAV solutions engineered for defense and security applications
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {capabilities.map((capability, index) => {
            const Icon = capability.icon;
            return (
              <motion.div
                key={index}
                className="group relative bg-charcoal-light border border-white/10 rounded-xl p-8 hover:border-orange/50 transition-all duration-300 overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${capability.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                <div className="relative z-10">
                  <div className="mb-6">
                    <div className="w-14 h-14 bg-orange/10 rounded-lg flex items-center justify-center group-hover:bg-orange/20 transition-colors">
                      <Icon className="w-7 h-7 text-orange" />
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-orange transition-colors">
                    {capability.title}
                  </h3>
                  
                  <p className="text-gray-400 leading-relaxed">
                    {capability.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

