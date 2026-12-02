
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Mail,
  Phone,
  Clock,
  Globe,
  Send,
  MessageCircle,
  ShieldCheck,
  ExternalLink,
  Headset,
} from "lucide-react";

const contactDetails = [
  {
    icon: MapPin,
    title: "Our Location",
    description:
      "Aditya Institute of Technology and Management, Tekkali, Andhra Pradesh, India.",
    link: "https://maps.google.com/?q=Aditya+Institute+of+Technology+and+Management+Tekkali",
    linkText: "View Location",
  },
  {
    icon: Mail,
    title: "Email Address",
    description: "info@adityatekkali.edu.in",
    link: "mailto:info@adityatekkali.edu.in",
    linkText: "Send Email",
  },
  {
    icon: Globe,
    title: "Official Website",
    description: "Visit the official AITAM website for more information.",
    link: "https://adityatekkali.edu.in/",
    linkText: "Visit Website",
  },
];

const supportTopics = [
  "Login and Account Issues",
  "Outpass Application",
  "Parent OTP Verification",
  "Request Approval",
  "QR Code and Gate Scanning",
  "Other Technical Issues",
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailSubject = encodeURIComponent(formData.subject);
    const emailBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    const mailtoLink =
      `mailto:info@adityatekkali.edu.in?subject=${emailSubject}&body=${emailBody}`;

    window.location.href = mailtoLink;
    setSubmitted(true);
  };

  return (
    <main className="overflow-hidden bg-white">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#F5F8FD]">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-100/70 blur-3xl" />
        <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-indigo-100/60 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 text-center sm:px-8 sm:py-24 lg:px-10">

          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2">
            <MessageCircle size={15} className="text-[#123C78]" />
            <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#123C78]">
              Contact & Support
            </span>
          </div>

          <h1 className="mx-auto max-w-3xl text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            We're Here to
            <span className="block text-[#123C78]">
              Help You
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-slate-600 sm:text-base">
            Have questions about the Hostel Outpass Management
            System? Contact our support team for assistance
            with your queries and technical issues.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#contact-form"
              className="inline-flex items-center gap-2 rounded-xl bg-[#123C78] px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#0D2F60]"
            >
              Send a Message
              <ArrowRight size={16} />
            </a>

            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:border-[#123C78] hover:text-[#123C78]"
            >
              How It Works
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-[#B38B3F]">
              Get in Touch
            </p>

            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Contact Information
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
              Reach out to AITAM through the following contact
              channels for institutional information and support.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {contactDetails.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#123C78]">
                    <Icon size={26} />
                  </div>

                  <h3 className="mt-6 text-lg font-extrabold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 min-h-14 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>

                  <a
                    href={item.link}
                    target={item.link.startsWith("http") ? "_blank" : undefined}
                    rel={item.link.startsWith("http") ? "noreferrer" : undefined}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#123C78] transition hover:gap-3"
                  >
                    {item.linkText}
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT FORM + SUPPORT */}
      <section
        id="contact-form"
        className="scroll-mt-24 bg-[#F5F7FB] py-20 sm:py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">

          {/* FORM */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">

            <div className="mb-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
                <Send size={23} />
              </div>

              <h2 className="mt-5 text-2xl font-extrabold text-slate-900">
                Send Us a Message
              </h2>

              <p className="mt-2 text-sm leading-7 text-slate-500">
                Fill out the form below to prepare an email
                for our support team.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-xs font-bold text-slate-700"
                  >
                    Full Name *
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-[#123C78] focus:bg-white focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-bold text-slate-700"
                  >
                    Email Address *
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-[#123C78] focus:bg-white focus:ring-2 focus:ring-blue-100"
                  />
                </div>

              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-xs font-bold text-slate-700"
                >
                  Subject *
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter message subject"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-[#123C78] focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-xs font-bold text-slate-700"
                >
                  Your Message *
                </label>

                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-[#123C78] focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {submitted && (
                <div className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700">
                  Your email application should open. Please send
                  the prepared message from your email application.
                </div>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#123C78] px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#0D2F60] sm:w-auto"
              >
                Prepare Email
                <Send size={16} />
              </button>

              <p className="text-xs leading-6 text-slate-400">
                This form opens your default email application.
                It does not directly submit or store messages.
              </p>

            </form>
          </div>

          {/* SUPPORT INFORMATION */}
          <div className="space-y-6">

            <div className="rounded-3xl bg-[#123C78] p-7 text-white sm:p-9">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                <Headset size={28} />
              </div>

              <h2 className="mt-6 text-2xl font-extrabold">
                Need Assistance?
              </h2>

              <p className="mt-4 text-sm leading-7 text-blue-100">
                Our contact channels can help direct your
                institutional and technical queries to the
                appropriate support team.
              </p>

              <a
                href="mailto:info@adityatekkali.edu.in"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#123C78] transition hover:bg-blue-50"
              >
                Contact AITAM
                <ArrowRight size={16} />
              </a>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-8">
              <h3 className="text-lg font-extrabold text-slate-900">
                Common Support Topics
              </h3>

              <p className="mt-2 text-sm leading-7 text-slate-500">
                Select a topic to understand the type of
                assistance available.
              </p>

              <div className="mt-6 space-y-4">
                {supportTopics.map((topic) => (
                  <div
                    key={topic}
                    className="flex items-center gap-3"
                  >
                    <ShieldCheck
                      size={17}
                      className="shrink-0 text-emerald-600"
                    />

                    <span className="text-sm text-slate-600">
                      {topic}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-7">
              <div className="flex items-center gap-3">
                <Clock size={22} className="text-[#123C78]" />

                <h3 className="font-extrabold text-slate-900">
                  Support Information
                </h3>
              </div>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                For assistance, contact the institution through
                its official communication channels.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* LOCATION MAP */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="mb-10 text-center">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-[#B38B3F]">
              Find Us
            </p>

            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Our Location
            </h2>

            <p className="mt-4 text-sm text-slate-500">
              Aditya Institute of Technology and Management, Tekkali.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
            <iframe
              title="AITAM Tekkali Location"
              src="https://maps.google.com/maps?q=Aditya%20Institute%20of%20Technology%20and%20Management%20Tekkali&t=&z=14&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="420"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="mt-5 text-center">
            <a
              href="https://maps.google.com/?q=Aditya+Institute+of+Technology+and+Management+Tekkali"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#123C78] hover:underline"
            >
              Open in Google Maps
              <ExternalLink size={15} />
            </a>
          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#F5F7FB] px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-6xl rounded-3xl bg-[#123C78] px-6 py-14 text-center sm:px-12">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white">
            <MessageCircle size={28} />
          </div>

          <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-extrabold text-white sm:text-4xl">
            Have More Questions?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-blue-100">
            Explore the Hostel Outpass Management System
            and understand how each feature works.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/features"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#123C78] transition hover:bg-blue-50"
            >
              Explore Features
              <ArrowRight size={16} />
            </Link>

            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Access Portal
              <ArrowUpRight size={16} />
            </Link>
          </div>

        </div>
      </section>

    </main>
  );
}
