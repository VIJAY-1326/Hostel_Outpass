
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Mail,
  Phone,
  Clock3,
  Send,
  MessageSquare,
  Building2,
  GraduationCap,
  CheckCircle2,
} from "lucide-react";

const contactDetails = [
  {
    icon: MapPin,
    title: "Campus Address",
    value: "Aditya Institute of Technology and Management",
    detail: "Tekkali, Andhra Pradesh, India",
  },
  {
    icon: Mail,
    title: "Email",
    value: "Contact the institution",
    detail: "Use the official website for verified email details.",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "Institutional Enquiries",
    detail: "Refer to the official website for contact numbers.",
  },
  {
    icon: Clock3,
    title: "Office Hours",
    value: "Institutional Working Hours",
    detail: "Please confirm current timings with the institution.",
  },
];

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-10">
      <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#B38B4D]">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#142A46] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-sm leading-8 text-slate-500">
          {description}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Demo form only. Connect an API or email service for actual submission.
    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <main className="overflow-hidden bg-white text-slate-800">

      {/* HERO */}
      <section className="relative bg-[#0B1D33]">
        <div className="absolute inset-0 bg-gradient-to-r from-[#091A30] via-[#0B1D33] to-[#16395F]" />

        <div className="absolute right-0 top-0 h-full w-1/2 overflow-hidden opacity-20">
          <div className="absolute right-[-100px] top-[-140px] h-[450px] w-[450px] rounded-full border border-white/30" />
          <div className="absolute right-[-20px] top-[-60px] h-[300px] w-[300px] rounded-full border border-white/20" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <div className="mb-7 flex items-center gap-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E3C98F]">
                Contact Us
              </p>
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[60px]">
              Let's Start a
              <span className="block text-[#E3C98F]">Conversation.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-sm leading-8 text-blue-100/75 sm:text-base">
              Have questions about the Hostel Outpass Management
              System? Reach out to the institution for assistance
              and official information.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#contact-form"
                className="group inline-flex items-center gap-3 rounded-md bg-[#D6B878] px-7 py-4 text-sm font-bold text-[#142A46] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E8D19E]"
              >
                Send an Enquiry
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </a>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-md border border-white/35 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                About AITAM
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CONTACT DETAILS */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Get in Touch"
            title="We are here to help"
            description="Use the following information to identify the institution and find the appropriate official contact channel."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contactDetails.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title} delay={index * 0.07}>
                  <motion.article
                    whileHover={{ y: -5 }}
                    className="h-full rounded-lg border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-[#B38B4D] hover:shadow-lg"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#EDF2F8] text-[#123C78]">
                      <Icon size={23} />
                    </div>

                    <h3 className="mt-6 font-bold text-[#142A46]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm font-semibold leading-6 text-slate-700">
                      {item.value}
                    </p>

                    <p className="mt-2 text-xs leading-6 text-slate-500">
                      {item.detail}
                    </p>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT FORM + INFORMATION */}
      <section id="contact-form" className="border-y border-slate-200 bg-[#F6F7F9] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:px-10">

          {/* LEFT INFORMATION */}
          <Reveal>
            <div className="h-full rounded-lg bg-[#102743] p-8 text-white sm:p-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E3C98F]">
                Contact Information
              </p>

              <h2 className="mt-5 text-3xl font-bold leading-tight">
                Connect with
                <span className="block text-[#E3C98F]">AITAM.</span>
              </h2>

              <p className="mt-5 text-sm leading-8 text-blue-100/70">
                For official institutional enquiries, academic
                information or assistance related to the campus,
                please use the verified contact channels provided
                by AITAM.
              </p>

              <div className="mt-10 space-y-7 border-t border-white/15 pt-8">
                <div className="flex items-start gap-4">
                  <MapPin size={21} className="mt-1 shrink-0 text-[#E3C98F]" />
                  <div>
                    <h3 className="text-sm font-bold">Address</h3>
                    <p className="mt-2 text-sm leading-7 text-blue-100/70">
                      Aditya Institute of Technology and Management,
                      Tekkali, Andhra Pradesh, India.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Building2 size={21} className="mt-1 shrink-0 text-[#E3C98F]" />
                  <div>
                    <h3 className="text-sm font-bold">Institution</h3>
                    <p className="mt-2 text-sm text-blue-100/70">
                      Aditya Institute of Technology and Management
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <GraduationCap size={21} className="mt-1 shrink-0 text-[#E3C98F]" />
                  <div>
                    <h3 className="text-sm font-bold">Student Support</h3>
                    <p className="mt-2 text-sm leading-7 text-blue-100/70">
                      Contact the appropriate institutional office
                      for student-related assistance.
                    </p>
                  </div>
                </div>
              </div>

              <a
                href="https://adityatekkali.edu.in/"
                target="_blank"
                rel="noreferrer"
                className="mt-10 inline-flex items-center gap-2 border-b border-[#E3C98F]/50 pb-2 text-sm font-semibold text-[#E3C98F] transition hover:border-[#E3C98F]"
              >
                Visit Official Website
                <ArrowUpRight size={16} />
              </a>
            </div>
          </Reveal>

          {/* FORM */}
          <Reveal delay={0.12}>
            <div className="rounded-lg border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
              <div className="mb-8">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#B38B4D]">
                  Send an Enquiry
                </p>
                <h2 className="mt-3 text-2xl font-bold text-[#142A46] sm:text-3xl">
                  Get in touch with us
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-500">
                  Fill in the details below to prepare your enquiry.
                </p>
              </div>

              {submitted && (
                <div className="mb-6 flex items-start gap-3 rounded-md border border-amber-200 bg-amber-50 p-4">
                  <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-amber-700" />
                  <div>
                    <p className="text-sm font-bold text-amber-900">
                      Demo form submitted
                    </p>
                    <p className="mt-1 text-xs leading-6 text-amber-800">
                      This form is currently a UI demonstration. Connect
                      a backend or email service to deliver enquiries.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-xs font-bold text-[#142A46]">
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full rounded-md border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#315B91] focus:ring-2 focus:ring-[#315B91]/10"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-2 block text-xs font-bold text-[#142A46]">
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className="w-full rounded-md border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#315B91] focus:ring-2 focus:ring-[#315B91]/10"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="mb-2 block text-xs font-bold text-[#142A46]">
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What is your enquiry about?"
                    className="w-full rounded-md border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#315B91] focus:ring-2 focus:ring-[#315B91]/10"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-xs font-bold text-[#142A46]">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className="w-full resize-none rounded-md border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#315B91] focus:ring-2 focus:ring-[#315B91]/10"
                  />
                </div>

                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-3 rounded-md bg-[#123C78] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#0D2D5B] hover:shadow-lg sm:w-auto"
                >
                  Submit Enquiry
                  <Send size={16} className="transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MAP / LOCATION */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Our Location"
            title="Find us at Tekkali"
            description="View the institution's location on the map."
          />

          <Reveal>
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-[#F6F7F9]">
              <iframe
                title="AITAM Tekkali location map"
                src="https://www.google.com/maps?q=Aditya+Institute+of+Technology+and+Management+Tekkali&output=embed"
                width="100%"
                height="380"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#102743] py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center lg:px-10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E3C98F]">
              Hostel Outpass Portal
            </p>
            <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
              Ready to access the platform?
            </h2>
            <p className="mt-3 text-sm text-blue-100/70">
              Sign in using your assigned institutional account.
            </p>
          </div>

          <Link
            to="/login"
            className="group inline-flex shrink-0 items-center gap-3 rounded-md bg-[#D6B878] px-7 py-4 text-sm font-bold text-[#142A46] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E8D19E]"
          >
            Login to Portal
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

    </main>
  );
}
