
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
  Building2,
  GraduationCap,
  CheckCircle2,
  ShieldCheck,
  MessageSquare,
} from "lucide-react";

const contactDetails = [
  {
    icon: MapPin,
    title: "Campus Address",
    value: "Aditya Institute of Technology and Management",
    detail: "Tekkali, Andhra Pradesh, India",
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    icon: Mail,
    title: "Email",
    value: "Contact the institution",
    detail: "Visit the official website for verified email details.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "Institutional Enquiries",
    detail: "Refer to the official website for contact numbers.",
    color: "bg-violet-50 text-violet-600",
  },
  {
    icon: Clock3,
    title: "Office Hours",
    value: "Institutional Working Hours",
    detail: "Please confirm current timings with the institution.",
    color: "bg-emerald-50 text-emerald-600",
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

function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}) {
  return (
    <div className={`mb-12 max-w-3xl ${centered ? "mx-auto text-center" : ""}`}>
      <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#716BD2]">
        {eyebrow}
      </p>

      <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#252653] sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-sm leading-8 text-slate-500 sm:text-base">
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

    setSubmitted(false);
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

      {/* =====================================
          HERO SECTION
      ====================================== */}

      <section className="relative isolate overflow-hidden bg-[#252653] text-white">

        {/* Background effects */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_15%_30%,rgba(115,109,210,0.20),transparent_45%),radial-gradient(ellipse_at_85%_70%,rgba(120,112,210,0.14),transparent_45%)]" />

        <div
          className="absolute inset-0 -z-10 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="pointer-events-none absolute -right-28 -top-28 -z-10 h-[420px] w-[420px] rounded-full border border-white/[0.07]" />

        <div className="pointer-events-none absolute -right-10 -top-10 -z-10 h-[280px] w-[280px] rounded-full border border-white/[0.07]" />

        <div className="relative mx-auto max-w-7xl px-5 pb-24 pt-24 sm:px-8 sm:pb-28 lg:px-10">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#AAA5FF]" />

              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#C4C0FF]">
                Contact Us
              </p>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-[60px]">
              Let's Start a
              <span className="mt-2 block text-[#AAA5FF] sm:text-5xl lg:text-[60px ]">
                Conversation.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-8 text-indigo-100/75 sm:text-base">
              Have questions about the Hostel Outpass Management
              System? We are here to help you find the right
              information and connect with the institution.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              <a
                href="#contact-form"
                className="group inline-flex items-center gap-3 rounded-md bg-white px-7 py-4 text-sm font-bold text-[#252653] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E5E3FF] hover:shadow-xl"
              >
                Send an Enquiry

                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/[0.04] px-7 py-4 text-sm font-semibold text-white transition hover:border-[#AAA5FF] hover:bg-white/10"
              >
                About AITAM
                <ArrowUpRight size={16} />
              </Link>

            </div>

            {/* Hero highlights */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/15 pt-6 sm:grid-cols-3">

              {[
                ["01", "Contact Information"],
                ["02", "Student Support"],
                ["03", "Campus Location"],
              ].map(([number, title]) => (
                <div key={number} className="flex items-center gap-2">
                  <span className="text-sm font-bold text-[#AAA5FF]">
                    {number}
                  </span>

                  <span className="text-xs font-medium text-white/70">
                    {title}
                  </span>
                </div>
              ))}

            </div>
          </motion.div>

        </div>

        {/* Bottom curve */}
        <div className="pointer-events-none absolute bottom-0 left-0 w-full leading-[0]">
          <svg
            viewBox="0 0 1440 130"
            preserveAspectRatio="none"
            className="block h-[70px] w-full sm:h-[95px]"
          >
            <path
              d="M0 75 C250 120 450 130 720 120 C1000 110 1240 85 1440 55 L1440 130 L0 130 Z"
              fill="#AAA5FF"
            />

            <path
              d="M0 94 C250 125 450 132 720 128 C1000 122 1240 100 1440 77 L1440 130 L0 130 Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>

      </section>

      {/* =====================================
          CONTACT DETAILS
      ====================================== */}

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-10">

        <div className="mx-auto max-w-7xl">

          <Reveal>
            <SectionHeading
              eyebrow="Get In Touch"
              title="We are here to help."
              description="Find the institutional contact information and choose the appropriate channel for your enquiry."
              centered
            />
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {contactDetails.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title} delay={index * 0.07}>

                  <motion.article
                    whileHover={{ y: -5 }}
                    className="group h-full rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-[#AAA5FF] hover:shadow-[0_15px_40px_rgba(37,38,83,0.08)]"
                  >

                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}>
                      <Icon size={23} />
                    </div>

                    <h3 className="mt-6 font-bold text-[#252653]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm font-semibold leading-6 text-slate-700">
                      {item.value}
                    </p>

                    <p className="mt-2 text-xs leading-6 text-slate-500">
                      {item.detail}
                    </p>

                    <div className="mt-5 h-[2px] w-8 bg-[#AAA5FF] transition-all duration-300 group-hover:w-16" />

                  </motion.article>

                </Reveal>
              );
            })}

          </div>

        </div>

      </section>

      {/* =====================================
          CONTACT FORM + INFORMATION
      ====================================== */}

      <section
        id="contact-form"
        className="scroll-mt-20 border-y border-slate-200 bg-[#F7F7FC] px-5 py-20 sm:px-8 sm:py-24 lg:px-10"
      >

        <div className="mx-auto grid max-w-7xl items-stretch gap-8 lg:grid-cols-[0.85fr_1.15fr]">

          {/* LEFT INFORMATION PANEL */}

          <Reveal>

            <div className="relative h-full overflow-hidden rounded-2xl bg-[#252653] p-8 text-white sm:p-10">

              <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/[0.08]" />

              <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full border border-white/[0.08]" />

              <div className="relative">

               

                <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.22em] text-[#AAA5FF]">
                  Contact Information
                </p>

                <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                  Connect with
                  <span className="block text-[#AAA5FF]">
                    AITAM.
                  </span>
                </h2>


                <div className="mt-9 space-y-7 border-t border-white/15 pt-8">

                  <div className="flex items-start gap-4">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#AAA5FF]">
                      <MapPin size={20} />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold">
                        Address
                      </h3>

                      <p className="mt-2 text-sm leading-7 text-indigo-100/70">
                        Aditya Institute of Technology and Management,
                        Tekkali, Andhra Pradesh, India.
                      </p>
                    </div>

                  </div>

                  <div className="flex items-start gap-4">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#AAA5FF]">
                      <Building2 size={20} />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold">
                        Institution
                      </h3>

                      <p className="mt-2 text-sm leading-7 text-indigo-100/70">
                        Aditya Institute of Technology and Management
                      </p>
                    </div>

                  </div>

                  <div className="flex items-start gap-4">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#AAA5FF]">
                      <GraduationCap size={20} />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold">
                        Student Support
                      </h3>

                      <p className="mt-2 text-sm leading-7 text-indigo-100/70">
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
                  className="mt-9 inline-flex items-center gap-2 border-b border-[#AAA5FF]/50 pb-2 text-sm font-semibold text-[#AAA5FF] transition hover:border-[#AAA5FF] hover:text-white"
                >
                  Visit Official Website
                  <ArrowUpRight size={16} />
                </a>

              </div>

            </div>

          </Reveal>

          {/* RIGHT CONTACT FORM */}

          <Reveal delay={0.12}>

            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10">

              <div className="mb-8">

                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#716BD2]">
                  Send an Enquiry
                </p>

                <h2 className="mt-3 text-2xl font-bold text-[#252653] sm:text-3xl">
                  Get in touch with us.
                </h2>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  Fill in the details below to prepare your enquiry.
                </p>

              </div>

              {submitted && (

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4"
                >

                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-amber-700"
                  />

                  <div>
                    <p className="text-sm font-bold text-amber-900">
                      Demo form submitted
                    </p>

                    <p className="mt-1 text-xs leading-6 text-amber-800">
                      This form is currently a UI demonstration.
                      Connect a backend or email service to deliver
                      enquiries.
                    </p>
                  </div>

                </motion.div>

              )}

              <form onSubmit={handleSubmit} className="space-y-5">

                {/* Name and Email */}

                <div className="grid gap-5 sm:grid-cols-2">

                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-xs font-bold text-[#252653]"
                    >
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
                      className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#716BD2] focus:ring-4 focus:ring-[#716BD2]/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-xs font-bold text-[#252653]"
                    >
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
                      className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#716BD2] focus:ring-4 focus:ring-[#716BD2]/10"
                    />
                  </div>

                </div>

                {/* Subject */}

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block text-xs font-bold text-[#252653]"
                  >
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
                    className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#716BD2] focus:ring-4 focus:ring-[#716BD2]/10"
                  />
                </div>

                {/* Message */}

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-xs font-bold text-[#252653]"
                  >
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
                    className="w-full resize-none rounded-lg border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#716BD2] focus:ring-4 focus:ring-[#716BD2]/10"
                  />
                </div>

                {/* Submit */}

                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#252653] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#716BD2] hover:shadow-lg hover:shadow-indigo-900/15 sm:w-auto"
                >
                  Submit Enquiry

                  <Send
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>

                

              </form>

            </div>

          </Reveal>

        </div>

      </section>

      {/* =====================================
          MAP / LOCATION
      ====================================== */}

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-10">

        <div className="mx-auto max-w-7xl">

          <Reveal>
            <SectionHeading
              eyebrow="Our Location"
              title="Find us at Tekkali."
              description="Explore the location of Aditya Institute of Technology and Management."
            />
          </Reveal>

          <Reveal>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F7F7FC] p-2 shadow-sm">

              <iframe
                title="AITAM Tekkali location map"
                src="https://www.google.com/maps?q=Aditya+Institute+of+Technology+and+Management+Tekkali&output=embed"
                width="100%"
                height="400"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="rounded-xl"
              />

            </div>

          </Reveal>

        </div>

      </section>

      {/* =====================================
          FINAL CTA
      ====================================== */}

          </main>
  );
}
