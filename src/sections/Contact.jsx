import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Mail, Phone, Download, MapPin } from "lucide-react";
import { siteConfig } from "../data/config";
import GithubIcon from "../components/icons/GithubIcon";

const LinkedinIcon = ({ size = 20, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY_FORM = { name: "", email: "", subject: "", message: "", _gotcha: "" };

const Contact = () => {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [status, setStatus] = useState("idle");
  const [errors, setErrors] = useState({});
  const endpointId = import.meta.env.VITE_FORMSPREE_ID;

  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    formData.subject || "Portfolio enquiry"
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
  )}`;

  useEffect(() => {
    if (status !== "success") return;
    const t = setTimeout(() => {
      setStatus("idle");
      setFormData(EMPTY_FORM);
    }, 5000);
    return () => clearTimeout(t);
  }, [status]);

  const validate = () => {
    if (formData._gotcha) return false;
    const newErrors = {};

    if (!formData.name || formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters.";
    }
    if (!formData.email || !EMAIL_REGEX.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.subject || formData.subject.trim().length < 3) {
      newErrors.subject = "Add a short subject.";
    }
    if (!formData.message || formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (!endpointId) {
      setStatus("fallback");
      return;
    }

    setStatus("loading");
    try {
      const response = await fetch(`https://formspree.io/f/${endpointId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      });
      setStatus(response.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
    if (status === "error") setStatus("idle");
  };

  return (
    <section role="region" aria-label="Contact information" className="relative w-full h-auto min-h-screen overflow-y-auto pb-20 snap-none md:snap-start flex flex-col md:flex-row gap-6 md:gap-10 lg:gap-16 items-center justify-center px-4 sm:px-8 md:px-10 lg:px-16 py-16 md:overflow-visible">
      <div className="w-full flex flex-col md:flex-row md:items-center md:justify-center md:h-full md:max-h-none md:overflow-visible max-h-[72vh] overflow-y-auto hide-scrollbar">
        <div className="w-full pb-6 md:pb-0 md:w-2/5">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-sys-cyan font-mono text-xs tracking-widest mb-6"
            aria-hidden="true"
          >
            07 // CONTACT
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="text-2xl sm:text-4xl md:text-6xl font-bold text-white leading-tight"
          >
            Let&apos;s Build
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-2xl sm:text-4xl md:text-6xl font-bold text-white leading-tight"
          >
            Something
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="text-2xl sm:text-4xl md:text-6xl font-bold text-sys-cyan leading-tight"
          >
            Together.
          </motion.h1>

          <div className="flex items-center gap-2 mt-4 font-mono text-[10px] text-gray-600 tracking-widest uppercase">
            <MapPin size={11} className="text-sys-cyan/60" />
            {siteConfig.location}
            <span className="text-gray-800">·</span>
            <span className="text-green-400/70">{siteConfig.availability}</span>
          </div>

          <div className="grid grid-cols-2 gap-2 md:gap-3 mt-8">
            <a href={`mailto:${siteConfig.email}`} aria-label={`Send email to ${siteConfig.email}`} className="col-span-2 flex items-center gap-4 glass-panel rounded-2xl p-4 sm:p-5 border border-white/[0.06] hover:border-[#EA4335]/30 transition-all duration-300 cursor-pointer group">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#EA4335]/20 flex items-center justify-center flex-shrink-0">
                <Mail size={24} className="text-[#EA4335]" />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[9px] text-gray-500 tracking-[0.2em] uppercase mb-0.5">Email</div>
                <div className="text-white text-[10px] sm:text-sm font-medium truncate">{siteConfig.email}</div>
              </div>
            </a>

            <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} aria-label={`Call ${siteConfig.phone}`} className="flex items-center gap-3 glass-panel rounded-2xl p-3.5 sm:p-4 border border-white/[0.06] hover:border-sys-cyan/20 transition-all duration-300 cursor-pointer group">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-sys-cyan/10 flex items-center justify-center flex-shrink-0">
                <Phone size={16} className="text-sys-cyan" />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[9px] text-gray-500 tracking-[0.2em] uppercase mb-0.5">Phone</div>
                <div className="text-white text-[10px] sm:text-xs font-medium truncate">{siteConfig.phone}</div>
              </div>
            </a>

            <a href={siteConfig.socials.github} target="_blank" rel="noreferrer" aria-label="Visit GitHub profile" className="flex items-center gap-3 glass-panel rounded-2xl p-3.5 sm:p-4 border border-white/[0.06] hover:border-sys-cyan/20 transition-all duration-300 cursor-pointer group">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                <GithubIcon size={17} className="text-white" />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[9px] text-gray-500 tracking-[0.2em] uppercase mb-0.5">GitHub</div>
                <div className="text-white text-[10px] sm:text-xs font-medium truncate">{siteConfig.githubUsername}</div>
              </div>
            </a>

            <a href={siteConfig.socials.linkedin} target="_blank" rel="noreferrer" aria-label="Visit LinkedIn profile" className="flex items-center gap-3 glass-panel rounded-2xl p-3.5 sm:p-4 border border-white/[0.06] hover:border-sys-cyan/20 transition-all duration-300 cursor-pointer group">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#0A66C2]/20 flex items-center justify-center flex-shrink-0">
                <LinkedinIcon size={16} className="text-[#0A66C2]" />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[9px] text-gray-500 tracking-[0.2em] uppercase mb-0.5">LinkedIn</div>
                <div className="text-white text-[10px] sm:text-xs font-medium truncate">adhavan-tsb</div>
              </div>
            </a>

            <a href={siteConfig.resumeUrl} download={siteConfig.resumeDownloadName} aria-label="Download resume PDF" className="flex items-center gap-3 glass-panel rounded-2xl p-3.5 sm:p-4 border border-white/[0.06] hover:border-sys-purple/20 transition-all duration-300 cursor-pointer group">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-sys-purple/10 flex items-center justify-center flex-shrink-0">
                <Download size={16} className="text-sys-purple" />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[9px] text-gray-500 tracking-[0.2em] uppercase mb-0.5">Resume</div>
                <div className="text-white text-[10px] sm:text-xs font-medium truncate">PDF</div>
              </div>
            </a>
          </div>
        </div>

        <div className="w-full md:w-3/5">
          <AnimatePresence mode="wait">
            {status === "success" || status === "fallback" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex flex-col items-center justify-center gap-4 glass-panel rounded-2xl p-8 border border-white/5"
              >
                {status === "success" ? (
                  <>
                    <CheckCircle2 className="w-12 h-12 text-sys-cyan" />
                    <div className="font-mono text-sm text-sys-cyan tracking-widest">MESSAGE TRANSMITTED</div>
                    <div className="text-gray-400 text-sm text-center">Message sent. I&apos;ll get back to you soon.</div>
                  </>
                ) : (
                  <>
                    <Mail className="w-12 h-12 text-sys-cyan" />
                    <div className="font-mono text-sm text-sys-cyan tracking-widest">EMAIL READY TO SEND</div>
                    <div className="text-gray-400 text-sm text-center">
                      Open your email app with the message drafted, then send it. Nothing has been sent automatically.
                    </div>
                    <a
                      href={mailtoHref}
                      aria-label="Open email app with drafted message"
                      className="font-mono text-xs text-sys-cyan hover:underline"
                    >
                      OPEN EMAIL APP →
                    </a>
                    <button
                      onClick={() => {
                        setStatus("idle");
                        setFormData(EMPTY_FORM);
                      }}
                      className="mt-2 font-mono text-[10px] text-gray-500 hover:text-white uppercase tracking-widest transition-colors"
                    >
                      Write another message
                    </button>
                  </>
                )}
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="glass-panel rounded-2xl p-5 pb-8 sm:p-8 border border-white/5 overflow-visible"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.5 }}
                noValidate
              >
                {status === "error" && (
                  <div className="mb-5 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
                    Something went wrong. Please try again or email me directly.
                  </div>
                )}

                <div className="mb-4 md:mb-0">
                  <input
                    type="text"
                    aria-label="Your name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    className="w-full bg-transparent border border-white/10 md:border-t-0 md:border-l-0 md:border-r-0 md:border-b p-3 md:py-3.5 md:px-0 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-sys-cyan/50 rounded-lg md:rounded-none transition-colors duration-300"
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1 font-mono">{errors.name}</p>}
                </div>

                <div className="mt-0 md:mt-4 mb-4 md:mb-0">
                  <input
                    type="email"
                    aria-label="Your email address"
                    placeholder="Email"
                    value={formData.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className="w-full bg-transparent border border-white/10 md:border-t-0 md:border-l-0 md:border-r-0 md:border-b p-3 md:py-3.5 md:px-0 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-sys-cyan/50 rounded-lg md:rounded-none transition-colors duration-300"
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1 font-mono">{errors.email}</p>}
                </div>

                <div className="mt-0 md:mt-4 mb-4 md:mb-0">
                  <input
                    type="text"
                    aria-label="Subject"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={(e) => updateField("subject", e.target.value)}
                    className="w-full bg-transparent border border-white/10 md:border-t-0 md:border-l-0 md:border-r-0 md:border-b p-3 md:py-3.5 md:px-0 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-sys-cyan/50 rounded-lg md:rounded-none transition-colors duration-300"
                  />
                  {errors.subject && <p className="text-red-400 text-xs mt-1 font-mono">{errors.subject}</p>}
                </div>

                <div className="mt-0 md:mt-4 mb-2 md:mb-0">
                  <textarea
                    maxLength={500}
                    rows={4}
                    aria-label="Your message"
                    placeholder="Message"
                    value={formData.message}
                    onChange={(e) => updateField("message", e.target.value)}
                    className="w-full bg-transparent border border-white/10 md:border-t-0 md:border-l-0 md:border-r-0 md:border-b p-3 md:py-3.5 md:px-0 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-sys-cyan/50 rounded-lg md:rounded-none transition-colors duration-300 resize-none min-h-[110px]"
                  />
                  <div className="flex justify-between mt-1">
                    {errors.message && <span className="text-red-400 font-mono text-xs">{errors.message}</span>}
                    <span className={`font-mono text-xs ml-auto ${formData.message.length > 480 ? "text-red-400" : "text-gray-600"}`}>
                      {formData.message.length}/500
                    </span>
                  </div>
                </div>

                <input
                  type="text"
                  name="_gotcha"
                  value={formData._gotcha}
                  onChange={(e) => updateField("_gotcha", e.target.value)}
                  style={{ display: "none" }}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <button
                  aria-label="Send message"
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full mt-5 md:mt-6 py-3 md:py-4 rounded-full bg-white text-black font-mono text-sm font-bold tracking-widest uppercase hover:bg-sys-cyan transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                >
                  {status === "loading" ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      SENDING...
                    </>
                  ) : endpointId ? (
                    "SEND MESSAGE →"
                  ) : (
                    "COMPOSE EMAIL →"
                  )}
                </button>

                {!endpointId && (
                  <p className="mt-3 text-center font-mono text-[9px] text-gray-600 tracking-wider">
                    Creates a prefilled email link. No message is sent automatically.
                  </p>
                )}
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="absolute bottom-4 md:bottom-6 left-0 right-0 flex justify-center px-4 z-10">
        <div className="font-mono text-[9px] sm:text-[10px] text-gray-700 tracking-wider flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-3 text-center">
          <div className="flex items-center gap-2 sm:gap-3">
            <span>© {new Date().getFullYear()} Adhavan T S B</span>
            <span className="text-gray-800">·</span>
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-sys-cyan transition-colors duration-200"
              aria-label="Visit Adhavan's GitHub profile"
            >
              GitHub
            </a>
          </div>
          <span className="hidden sm:inline text-gray-800">·</span>
          <span className="mt-0.5 sm:mt-0">Designed &amp; Built by Adhavan</span>
        </div>
      </div>
    </section>
  );
};

export default Contact;
