"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal-dark border-t border-white/10 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">
                <span className="text-white">Vyom</span>
                <span className="text-orange">Garud</span>
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Advanced UAV systems engineered for precision, reliability, and autonomous operation.
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#about" className="text-gray-400 hover:text-orange transition-colors text-sm">
                    About
                  </a>
                </li>
                <li>
                  <a href="#capabilities" className="text-gray-400 hover:text-orange transition-colors text-sm">
                    Capabilities
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-gray-400 hover:text-orange transition-colors text-sm">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="mailto:contact@vyomgarud.com" className="hover:text-orange transition-colors">
                    contact@vyomgarud.com
                  </a>
                </li>
                <li>
                  <a href="tel:+918881444693" className="hover:text-orange transition-colors">
                    +91 8881444693
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8">
            <p className="text-center text-gray-400 text-sm">
              © {currentYear} VyomGarud. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

