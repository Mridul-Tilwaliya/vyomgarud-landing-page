"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 lg:py-32 bg-charcoal">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-8 text-center">
              <span className="text-white">Mission</span>
              <span className="text-orange">.</span>
            </h2>
            
            <div className="space-y-6 text-lg sm:text-xl text-gray-300 leading-relaxed">
              <p>
                VyomGarud stands at the forefront of unmanned aerial vehicle technology, 
                delivering military-grade systems engineered for precision, reliability, and 
                autonomous operation in the most demanding environments.
              </p>
              <p>
                Our mission is to advance the capabilities of defense and security operations 
                through cutting-edge drone technology. We combine rigorous engineering standards 
                with innovative autonomy systems to create UAV platforms that operate with 
                unmatched precision and reliability.
              </p>
              <p className="text-orange font-semibold">
                Built for those who demand excellence. Engineered for missions that matter.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

