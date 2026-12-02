
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  ClipboardList,
  Smartphone,
  QrCode,
  ScanLine,
  GraduationCap,
  Users,
  Building2,
  History,
  CheckCircle2,
  BookOpen,
  Clock3,
} from "lucide-react";

const images = {
  gate: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIHkYpG7AJeDAUhlVCWUoYWFWaKFQyy0ruKZ4rgTbj4w&s=10",
  library: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6SQIj6uBqCloKX17IGfS_82lc7038__-V5tXnGbaFA3rHbqtLGOluCzE&s=10",
  block: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCw1YdCblxUK96mrc8oKBsr753essNqL4gxNSFSI19ciFmFSgJrSWQeDE&s=10",
  hostel: "https://assets.kollegeapply.com/images/1751549865994-1715318231phpWPIpxP.jpeg",
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const revealTransition = {
  duration: 0.65,
  ease: [0.22, 1, 0.36, 1],
};

const features = [
  {
    icon: ClipboardList,
    number: "01",
    title: "Digital Outpass",
    description: "Apply for hourly outpasses and house visits through a structured digital process.",
  },
  {
    icon: Smartphone,
    number: "02",
    title: "Parent Verification",
    description: "Include parent consent verification through an OTP-based workflow.",
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "Authorized Approval",
    description: "Requests are reviewed by designated caretakers and hostel administrators.",
  },
  {
    icon: QrCode,
    number: "04",
    title: "QR Code Generation",
    description: "Approved outpass requests receive a QR code for gate verification.",
  },
  {
    icon: ScanLine,
    number: "05",
    title: "Gate Transactions",
    description: "Security staff record student check-out and check-in activities.",
  },
  {
    icon: History,
    number: "06",
    title: "Digital Records",
    description: "Maintain request history and gate transaction records.",
  },
];

const steps = [
  { number: "01", title: "Application", text: "Student submits an outpass request.", icon: ClipboardList },
  { number: "02", title: "Verification", text: "Parent OTP verification is completed.", icon: Smartphone },
  { number: "03", title: "Approval", text: "Authorized staff reviews the request.", icon: ShieldCheck },
  { number: "04", title: "QR Generation", text: "QR code is generated after approval.", icon: QrCode },
  { number: "05", title: "Gate Entry", text: "Security records departure and return.", icon: ScanLine },
];

const roles = [
  { icon: GraduationCap, title: "Student", text: "Apply for outpasses and track request status." },
  { icon: Users, title: "Caretaker", text: "Review and process assigned requests." },
  { icon: Building2, title: "Hostel Admin", text: "Manage hostel-level requests and operations." },
  { icon: ScanLine, title: "Gate Security", text: "Verify QR codes and record gate transactions." },
];

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ ...revealTransition, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, description, centered = false, light = false }) {
  return (
    <div className={`mb-12 max-w-3xl ${centered ? "mx-auto text-center" : ""}`}>
      <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#B38B4D]">
        {eyebrow}
      </p>
      <h2 className={`text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px] ${light ? "text-white" : "text-[#142A46]"}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-sm leading-8 sm:text-base ${light ? "text-blue-100/70" : "text-slate-500"}`}>
          {description}
        </p>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <main className="overflow-hidden bg-white text-slate-800">

      {/* PREMIUM HERO */}
      <section className="relative bg-[#0B1D33]">
        <div className="absolute inset-0">
          <img
            src={images.gate}
            alt="AITAM main gate"
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#091A30] via-[#0B1D33]/90 to-[#0B1D33]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#091A30]/70 to-transparent" />
        </div>

        <div className="relative mx-auto grid min-h-[620px] max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={revealTransition}
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E3C98F]">
                Aditya Institute of Technology and Management
              </span>
            </div>

            <h1 className="max-w-2xl text-4xl font-bold leading-[1.13] tracking-tight text-white sm:text-5xl lg:text-[64px]">
              A Better Way to
              <span className="block text-[#E3C98F]">Manage Hostel</span>
              <span className="block">Outpasses.</span>
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-8 text-blue-100/75 sm:text-base">
              A centralized digital platform for student outpass
              applications, parent verification, authorized approvals
              and secure hostel gate transactions.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/login"
                className="group inline-flex items-center gap-3 rounded-md bg-[#D6B878] px-7 py-4 text-sm font-bold text-[#142A46] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E8D19E] hover:shadow-xl"
              >
                Access Portal
                <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                to="/about"
                className="inline-flex items-center gap-3 rounded-md border border-white/35 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white/10"
              >
                Discover More
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 border-t border-white/15 pt-7">
              {[
                [ShieldCheck, "Controlled access"],
                [QrCode, "QR verification"],
                [History, "Digital records"],
              ].map(([Icon, label]) => (
                <div key={label} className="flex items-center gap-2 text-xs text-blue-100/75">
                  <Icon size={17} className="text-[#E3C98F]" />
                  {label}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...revealTransition, delay: 0.18 }}
            className="hidden lg:block"
          >
            <div className="ml-auto max-w-[470px] rounded-xl border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-md">
              <img
                src={images.block}
                alt="AITAM campus main block"
                className="h-[290px] w-full rounded-lg object-cover"
              />
              <div className="flex items-center justify-between gap-4 px-3 py-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E3C98F]">
                    Campus
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-white">
                    AITAM, Tekkali
                  </h3>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-[#E3C98F]">
                  <GraduationCap size={24} />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
          <Reveal>
            <div className="group relative overflow-hidden rounded-lg">
              <img
                src={images.block}
                alt="AITAM main academic block"
                className="h-[330px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] sm:h-[440px]"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0B1D33]/80 to-transparent p-7 pt-20">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E3C98F]">
                  AITAM Campus
                </p>
                <p className="mt-2 text-xl font-bold text-white">
                  Learning. Growth. Opportunity.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <SectionHeading
              eyebrow="About the Platform"
              title="Bringing hostel operations into a connected digital experience"
              description="The Hostel Outpass Management System organizes student movement outside the hostel through a structured process connecting students, parents, caretakers, administrators and gate security."
            />

            <div className="space-y-4">
              {[
                "Centralized student outpass applications",
                "Parent OTP verification and authorized approvals",
                "QR-based gate verification and transaction records",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-[#315B91]" />
                  <p className="text-sm leading-6 text-slate-600">{item}</p>
                </div>
              ))}
            </div>

            <Link
              to="/about"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#123C78]"
            >
              Learn about the system
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* CAMPUS GALLERY */}
      <section className="border-y border-slate-200 bg-[#F6F7F9] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Campus Gallery"
            title="A glimpse of the AITAM campus"
            description="Explore the campus environment and facilities through these photographs."
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              { image: images.gate, title: "Main Gate", caption: "Campus entrance" },
              { image: images.library, title: "Library", caption: "Learning environment" },
              { image: images.hostel, title: "Hostel", caption: "Residential facilities" },
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
                >
                  <div className="overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-[245px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between p-5">
                    <div>
                      <h3 className="text-lg font-bold text-[#142A46]">{item.title}</h3>
                      <p className="mt-1 text-xs text-slate-500">{item.caption}</p>
                    </div>
                    <ArrowUpRight size={19} className="text-[#315B91] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </div>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="System Capabilities"
            title="A complete outpass management workflow"
            description="Purposeful features for request submission, verification, approvals and hostel gate operations."
          />

          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.number} delay={index * 0.05}>
                  <motion.article
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.28 }}
                    className="group h-full border-b border-slate-200 pb-7 transition-colors duration-300 hover:border-[#B38B4D]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#EDF2F8] text-[#123C78] transition-all duration-300 group-hover:bg-[#123C78] group-hover:text-white">
                        <Icon size={23} />
                      </div>
                      <span className="text-xs font-bold tracking-widest text-slate-300">
                        {item.number}
                      </span>
                    </div>
                    <h3 className="mt-6 text-lg font-bold text-[#142A46]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      {item.description}
                    </p>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>

          <Link
            to="/features"
            className="group mt-10 inline-flex items-center gap-2 text-sm font-bold text-[#123C78]"
          >
            Explore all features
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="bg-[#102743] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="How It Works"
            title="A clear process at every stage"
            description="From application to verified return, each stage has a defined purpose."
            light
          />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.number} delay={index * 0.07}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="h-full border-t border-white/20 pt-6 transition-colors duration-300 hover:border-[#D6B878]"
                  >
                    <div className="flex items-center justify-between">
                      <Icon size={23} className="text-[#D6B878]" />
                      <span className="text-sm font-bold tracking-widest text-white/35">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="mt-6 font-bold text-white">{step.title}</h3>
                    <p className="mt-3 text-xs leading-7 text-blue-100/65">{step.text}</p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>

          <Link
            to="/how-it-works"
            className="mt-10 inline-flex items-center gap-2 rounded-md bg-white px-6 py-3.5 text-sm font-bold text-[#123C78] transition hover:-translate-y-1 hover:bg-[#F1F4F8]"
          >
            View complete workflow
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* USER ROLES */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="User Responsibilities"
            title="One platform, clearly defined roles"
            description="Separate user areas support the responsibilities of students and institutional staff."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {roles.map((role, index) => {
              const Icon = role.icon;
              return (
                <Reveal key={role.title} delay={index * 0.06}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    className="h-full rounded-lg border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-[#B38B4D] hover:shadow-lg"
                  >
                    <Icon size={24} className="text-[#315B91]" />
                    <h3 className="mt-5 font-bold text-[#142A46]">{role.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-500">{role.text}</p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="border-t border-slate-200 bg-[#F6F7F9] py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center lg:px-10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#A7833F]">
              Get Started
            </p>
            <h2 className="mt-3 text-2xl font-bold text-[#142A46] sm:text-3xl">
              Access the Hostel Outpass Portal
            </h2>
            <p className="mt-3 text-sm text-slate-500">
              Sign in using your assigned institutional account.
            </p>
          </div>
          <Link
            to="/login"
            className="group inline-flex items-center gap-3 rounded-md bg-[#123C78] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#0D2D5B] hover:shadow-lg"
          >
            Go to Login
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

    </main>
  );
}
