import React from "react";
import { UserCheck, MessageSquare, Shield, Handshake } from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "../data/colemanData";

const ICONS = [UserCheck, MessageSquare, Shield, Handshake];

const WhyChooseSection: React.FC = () => {
  return (
    <section className="py-24 bg-white border-b coleman-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs uppercase tracking-[0.24em] text-[#C5A66A] font-bold">
            Client Standards
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#14263D]">
            Why Choose Coleman Financial Services?
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={item.title}
                className="rounded-3xl bg-[#F8F7F3] border coleman-line p-6 shadow-soft space-y-4"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#203E5C] text-[#C5A66A] flex items-center justify-center">
                  <Icon size={20} />
                </div>
                <h3 className="text-2xl font-serif font-semibold text-[#14263D]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#647184] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;