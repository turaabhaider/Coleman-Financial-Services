import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Compass, Headphones, FileText, ArrowUpRight } from "lucide-react";
import { SERVICE_PILLARS } from "../data/colemanData";

const ICONS = [Briefcase, Compass, Headphones, FileText];

const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-[#F8F7F3]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b coleman-line">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs uppercase tracking-[0.24em] text-[#C5A66A] font-bold">
              Services
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#14263D]">
              Flexible Client-Focused Capabilities
            </h2>
          </div>
          <p className="text-sm text-[#647184] max-w-md">
            Structured to adapt cleanly as specific service lines and office
            offerings are confirmed.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICE_PILLARS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-3xl bg-white border coleman-line p-6 shadow-soft flex flex-col justify-between gap-6 hover:border-[#C5A66A] transition-colors"
              >
                <div className="space-y-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#14263D] text-[#C5A66A] flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-2xl font-serif font-semibold text-[#14263D] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#647184] leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-4 border-t coleman-line flex items-center justify-between gap-2">
                  <span className="text-[11px] text-[#647184]">
                    {item.note}
                  </span>
                  <a
                    href="#contact"
                    aria-label={`Inquire about ${item.title}`}
                    className="text-[#14263D] hover:text-[#C5A66A]"
                  >
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;