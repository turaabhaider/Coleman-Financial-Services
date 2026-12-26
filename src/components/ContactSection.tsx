import React, { useState } from "react";
import { Phone, MapPin, CheckCircle2, ExternalLink } from "lucide-react";
import { BUSINESS_INFO } from "../data/colemanData";

const MAP_QUERY = encodeURIComponent(BUSINESS_INFO.address);
const MAP_EMBED_SRC = `https://www.google.com/maps?q=${MAP_QUERY}&z=13&output=embed`;
const MAP_OPEN_SRC = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-white border-t coleman-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs uppercase tracking-[0.24em] text-[#C5A66A] font-bold">
              Contact
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#14263D]">
              Let&apos;s Start a Conversation.
            </h2>
            <p className="text-sm sm:text-base text-[#647184] leading-relaxed">
              Reach out to {BUSINESS_INFO.name} by phone or submit an inquiry
              below. No unverified email address is published on this page.
            </p>

            <div className="space-y-3 pt-1">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#14263D] text-white hover:bg-[#203E5C] transition-colors shadow-soft"
              >
                <Phone size={18} className="text-[#C5A66A] shrink-0" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#C5A66A] font-bold">
                    Tap to Call
                  </p>
                  <p className="text-sm font-bold">{BUSINESS_INFO.phoneDisplay}</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#F8F7F3] border coleman-line">
                <MapPin size={18} className="text-[#C5A66A] shrink-0" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#647184] font-bold">
                    Office Address
                  </p>
                  <p className="text-sm font-semibold text-[#14263D]">
                    {BUSINESS_INFO.address}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden border coleman-line bg-[#F8F7F3] p-2">
              <div className="h-56 rounded-2xl overflow-hidden">
                <iframe
                  title="Coleman Financial Services Memphis office map"
                  src={MAP_EMBED_SRC}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
              <div className="px-3 pt-2.5 pb-1 flex items-center justify-between text-xs font-semibold text-[#14263D]">
                <span>Memphis, TN 38125</span>
                <a
                  href={MAP_OPEN_SRC}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#C5A66A]"
                >
                  Open Map <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[2rem] bg-[#F8F7F3] border coleman-line p-6 sm:p-10 shadow-soft">
              {submitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#14263D] text-[#C5A66A] flex items-center justify-center mx-auto">
                    <CheckCircle2 size={30} />
                  </div>
                  <h3 className="font-serif text-3xl font-semibold text-[#14263D]">
                    Inquiry Recorded Locally
                  </h3>
                  <p className="text-sm text-[#647184] max-w-md mx-auto leading-relaxed">
                    Your message for{" "}
                    <strong className="text-[#14263D]">
                      {BUSINESS_INFO.name}
                    </strong>{" "}
                    has been reviewed in this prototype. To receive live
                    submissions, connect a verified office email or form
                    endpoint, or call{" "}
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="font-semibold text-[#14263D] underline"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: "",
                        email: "",
                        phone: "",
                        subject: "",
                        message: "",
                      });
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#14263D] text-white text-xs uppercase tracking-wider font-semibold hover:bg-[#203E5C]"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#14263D] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl bg-white border coleman-line text-sm focus:outline-none focus:border-[#14263D]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#14263D] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="901-752-1564"
                        className="w-full px-4 py-3 rounded-xl bg-white border coleman-line text-sm focus:outline-none focus:border-[#14263D]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#14263D] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-white border coleman-line text-sm focus:outline-none focus:border-[#14263D]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#14263D] mb-1.5">
                        Subject *
                      </label>
                      <input
                        type="text"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Initial consultation inquiry"
                        className="w-full px-4 py-3 rounded-xl bg-white border coleman-line text-sm focus:outline-none focus:border-[#14263D]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#14263D] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share how our office can assist you..."
                      className="w-full px-4 py-3 rounded-xl bg-white border coleman-line text-sm focus:outline-none focus:border-[#14263D] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#14263D] text-white text-sm font-semibold hover:bg-[#203E5C] transition-colors shadow-soft"
                  >
                    Send an Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;