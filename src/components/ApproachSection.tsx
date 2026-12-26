import React from "react";
import { APPROACH_STEPS } from "../data/colemanData";

const ApproachSection: React.FC = () => {
  return (
    <section id="approach" className="py-24 bg-[#14263D] text-[#F8F7F3]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs uppercase tracking-[0.24em] text-[#C5A66A] font-bold">
            Our Approach
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif font-medium text-white">
            Four Deliberate Steps
          </h2>
        </div>

        <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div
            className="hidden lg:block absolute top-7 left-[12%] right-[12%] h-px bg-[#C5A66A]/40"
            aria-hidden="true"
          />
          {APPROACH_STEPS.map((item) => (
            <div
              key={item.step}
              className="relative rounded-3xl bg-[#203E5C]/70 border border-white/10 p-6 pt-12 text-center space-y-2"
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-[#C5A66A] text-[#14263D] border-4 border-[#14263D] flex items-center justify-center font-serif text-xl font-bold shadow-soft">
                {item.step}
              </div>
              <h3 className="text-2xl font-serif font-semibold text-white">
                {item.title}
              </h3>
              <p className="text-sm text-[#F8F7F3]/80 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ApproachSection;