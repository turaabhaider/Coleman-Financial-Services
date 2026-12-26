import React, { useState } from "react";
import { Phone, MapPin, X } from "lucide-react";
import { BUSINESS_INFO, NAV_LINKS } from "../data/colemanData";

const Footer: React.FC = () => {
  const [legalModal, setLegalModal] = useState<"privacy" | "terms" | null>(
    null
  );

  return (
    <footer className="bg-[#14263D] text-[#F8F7F3]/85 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-serif text-3xl font-semibold text-white">
              {BUSINESS_INFO.name}
            </h3>
            <p className="text-sm text-[#F8F7F3]/75 leading-relaxed max-w-sm">
              Personalized financial guidance and attentive client service in
              Memphis, Tennessee.
            </p>
            <p className="inline-flex items-center gap-1.5 text-xs text-[#C5A66A]">
              <MapPin size={14} />
              {BUSINESS_INFO.address}
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg text-white mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#C5A66A] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-white mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-white hover:text-[#C5A66A]"
                >
                  <Phone size={15} /> {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex flex-wrap gap-4 pt-1 text-xs">
                <button
                  type="button"
                  onClick={() => setLegalModal("privacy")}
                  className="text-[#F8F7F3]/75 hover:text-[#C5A66A] underline underline-offset-4"
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => setLegalModal("terms")}
                  className="text-[#F8F7F3]/75 hover:text-[#C5A66A] underline underline-offset-4"
                >
                  Terms of Use
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F8F7F3]/65">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights
            reserved.
          </p>
          <p className="text-[#C5A66A]">
            Prototype by Dixio for Coleman Financial Services
          </p>
        </div>
      </div>

      {legalModal && (
        <div
          className="fixed inset-0 z-50 bg-[#14263D]/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={legalModal === "privacy" ? "Privacy Policy" : "Terms of Use"}
          onClick={() => setLegalModal(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-lg w-full rounded-3xl bg-white text-[#14263D] p-6 sm:p-8 shadow-card space-y-4"
          >
            <div className="flex items-center justify-between border-b coleman-line pb-3">
              <h3 className="font-serif text-2xl font-semibold">
                {legalModal === "privacy" ? "Privacy Policy" : "Terms of Use"}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close notice"
                className="p-1.5 rounded-full hover:bg-[#F8F7F3]"
              >
                <X size={18} />
              </button>
            </div>
            <p className="text-sm text-[#647184] leading-relaxed">
              {legalModal === "privacy"
                ? "Information entered into this prototype inquiry form is used solely to preview client communication workflows and is not transmitted to an external database by this static build."
                : "This website prototype is provided for informational review. Service availability, specific offerings, and consultation terms are subject to confirmation with Coleman Financial Services."}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;