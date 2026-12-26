import React from "react";
import { Check, ArrowRight } from "lucide-react";

const PILLARS = [
  "Individual attention.",
  "Clear communication.",
  "Client-focused solutions.",
  "Professional service.",
  "Long-term relationships.",
];

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white border-y coleman-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-[2rem] overflow-hidden bg-[#F8F7F3] p-3 border coleman-line shadow-soft">
              <img
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1100&q=80"
                alt="Professional client meeting environment"
                loading="lazy"
                className="w-full h-[380px] sm:h-[450px] object-cover rounded-[1.5rem]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs uppercase tracking-[0.24em] text-[#C5A66A] font-bold">
              About Us
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#14263D]">
              A More Personal Approach to Financial Services.
            </h2>
            <p className="text-base text-[#647184] leading-relaxed">
              Coleman Financial Services is focused on providing professional
              client support and personalized service in Memphis, Tennessee—built
              around clarity, respect, and attentive communication.
            </p>

            <ul className="space-y-3 pt-1">
              {PILLARS.map((pillar) => (
                <li key={pillar} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#14263D] text-[#C5A66A] flex items-center justify-center shrink-0">
                    <Check size={13} />
                  </span>
                  <span className="text-sm font-semibold text-[#14263D]">
                    {pillar}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#203E5C] text-white text-sm font-semibold hover:bg-[#14263D] transition-colors shadow-soft group"
              >
                Schedule a Conversation
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;