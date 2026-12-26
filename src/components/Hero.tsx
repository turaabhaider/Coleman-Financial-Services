import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { BUSINESS_INFO } from "../data/colemanData";

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative -mt-20 min-h-[92vh] flex flex-col justify-end overflow-hidden bg-[#14263D] text-[#F8F7F3]"
    >
      <img
        src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=85"
        alt="Architectural financial consulting interior with warm lighting"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      <div
        className="absolute inset-0 bg-gradient-to-b from-[#0F1E31]/80 via-[#14263D]/45 to-[#0F1E31]/95"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full pt-36 pb-12 sm:pb-16 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="space-y-4 max-w-5xl"
        >
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#C5A66A] font-semibold">
            Private Client Advisory · Memphis, Tennessee
          </p>
          <h1 className="text-4xl sm:text-6xl xl:text-[4.85rem] font-serif font-medium leading-[1.03] text-white">
            Financial Guidance Built Around Your Goals.
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="rounded-3xl bg-[#14263D]/85 backdrop-blur-xl border border-[#C5A66A]/35 p-6 sm:p-8 shadow-card grid lg:grid-cols-12 gap-6 items-center"
        >
          <p className="lg:col-span-6 text-sm sm:text-base text-[#F8F7F3]/85 leading-relaxed">
            Professional, personalized financial services designed around your
            needs, priorities, and long-term objectives.
          </p>

          <div className="lg:col-span-6 flex flex-col sm:flex-row lg:justify-end items-stretch sm:items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#C5A66A] text-[#14263D] text-xs uppercase tracking-[0.18em] font-bold hover:bg-white transition-colors group"
            >
              Get in Touch
              <ArrowRight
                size={15}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-white/25 text-white text-xs uppercase tracking-[0.18em] font-semibold hover:border-[#C5A66A] hover:text-[#C5A66A] transition-colors"
            >
              Learn More
            </a>
          </div>

          <div className="lg:col-span-12 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#F8F7F3]/75">
            <span className="inline-flex items-center gap-2">
              <MapPin size={14} className="text-[#C5A66A] shrink-0" />
              {BUSINESS_INFO.address}
            </span>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 font-semibold text-white hover:text-[#C5A66A] transition-colors"
            >
              <Phone size={14} className="text-[#C5A66A] shrink-0" />
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;