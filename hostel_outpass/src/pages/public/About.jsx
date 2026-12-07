
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Target,
  Eye,
  ShieldCheck,
  Users,
  ClipboardList,
  QrCode,
  Building2,
  CheckCircle2,
  Clock3,
  LockKeyhole,
} from "lucide-react";

/* =========================================
   CAMPUS IMAGES
========================================= */

const campusImages = {
  mainGate:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIHkYpG7AJeDAUhlVCWUoYWFWaKFQyy0ruKZ4rgTbj4w&s=10",

  library:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6SQIj6uBqCloKX17IGfS_82lc7038__-V5tXnGbaFA3rHbqtLGOluCzE&s=10",

  mainBlock:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCw1YdCblxUK96mrc8oKBsr753essNqL4gxNSFSI19ciFmFSgJrSWQeDE&s=10",

  hostel:
    "https://assets.kollegeapply.com/images/1751549865994-1715318231phpWPIpxP.jpeg",
};

/* =========================================
   PAGE DATA
========================================= */

const values = [
  {
    icon: ShieldCheck,
    title: "Security",
    description:
      "A structured verification and approval process for safer hostel movement.",
  },
  {
    icon: Clock3,
    title: "Efficiency",
    description:
      "Reduce manual paperwork through a streamlined digital workflow.",
  },
  {
    icon: Users,
    title: "Coordination",
    description:
      "Connect students, parents, hostel staff and gate security.",
  },
  {
    icon: LockKeyhole,
    title: "Accountability",
    description:
      "Maintain organized records of approvals and gate transactions.",
  },
];

const roles = [
  {
    icon: GraduationCap,
    title: "Students",
    description:
      "Apply for outpasses, follow request status and access approved QR codes.",
  },
  {
    icon: ClipboardList,
    title: "Hostel Administrators",
    description:
      "Review requests, verify details and manage hostel-level approvals.",
  },
  {
    icon: Users,
    title: "Caretakers",
    description:
      "Process assigned requests and support the verification workflow.",
  },
  {
    icon: QrCode,
    title: "Gate Security",
    description:
      "Scan approved QR codes and record student check-in and check-out.",
  },
];

/* =========================================
   REVEAL ANIMATION
========================================= */

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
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

/* =========================================
   SECTION HEADING
========================================= */

function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}) {
  return (
    <div className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#7772D8]">
        {eyebrow}
      </p>

      <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#252653] sm:text-4xl lg:text-[42px]">
        {title}
      </h2>

      {description && (
        <p className="mt-5 text-sm leading-8 text-slate-500 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

/* =========================================
   IMAGE CARD
========================================= */

function CampusImage({ src, alt, title, subtitle, className = "" }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className={`group relative overflow-hidden rounded-xl bg-slate-100 ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#151638]/80 via-transparent to-transparent" />

      <div className="absolute bottom-0 left-0 p-5 sm:p-6">
        <p className="text-lg font-bold text-white">{title}</p>
        <p className="mt-1 text-xs text-white/75">{subtitle}</p>
      </div>
    </motion.div>
  );
}

/* =========================================
   ABOUT PAGE
========================================= */

export default function About() {
  return (
    <main className="overflow-hidden bg-white">

      {/* =====================================
          HERO SECTION
      ====================================== */}

      <section className="relative flex min-h-[420px] items-center overflow-hidden bg-[#252653] py-24 text-white sm:min-h-[470px] lg:min-h-[510px]">

        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src={campusImages.mainBlock}
            alt="AITAM campus main block"
            className="h-full w-full object-cover opacity-20"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#252653] via-[#252653]/95 to-[#252653]/75" />
        </div>

        {/* Background decoration */}
        <div className="absolute -right-24 top-10 h-80 w-80 rounded-full border border-white/10" />
        <div className="absolute -right-12 top-24 h-56 w-56 rounded-full border border-white/10" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="mb-6 flex items-center gap-3">

              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#C4C0FF]">
                About Our Platform
              </p>
            </div>

            <h1 className="max-w-[570px] text-[36px]  leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-[52px] xl:text-[55px]">
               Making Hostel
              
              Management <br></br>
              
              <span className="text-[#D97706]">
               Smarter & Simpler.
              </span>
            </h1>

            

            <p className="mt-6 max-w-2xl text-sm leading-8 text-indigo-100/75 sm:text-base">
              A digital hostel outpass management platform designed
              to simplify applications, verification, approvals and
              campus gate transactions.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/login"
                className="group inline-flex items-center gap-2 rounded-md bg-white px-6 py-3.5 text-xs font-bold text-[#252653] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E9E7FF]"
              >
                Access Portal
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/how-it-works"
                className="inline-flex items-center gap-2 rounded-md border border-white/25 px-6 py-3.5 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/10"
              >
                Explore Workflow
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom curve */}
        <div className="pointer-events-none absolute bottom-0 left-0 w-full leading-[0]">
          <svg
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
            className="block h-[55px] w-full sm:h-[75px]"
          >
            <path
              d="M0 35 C350 100 850 100 1440 20 L1440 100 L0 100 Z"
              fill="#AAA5FF"
            />
            <path
              d="M0 48 C350 105 850 105 1440 34 L1440 100 L0 100 Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      </section>

      {/* =====================================
          INTRODUCTION
      ====================================== */}

      <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">

          <Reveal>
            <SectionHeading
              eyebrow="Who We Are"
              title="A connected approach to hostel outpass management."
              description="The Hostel Outpass Management System provides a centralized digital platform for managing student movement outside the campus. It brings students, parents, caretakers, hostel administrators and gate security together through a structured workflow."
            />

            <p className="mt-5 text-sm leading-8 text-slate-500">
              From submitting an outpass application to completing
              gate verification, the platform helps organize each
              stage with clear status tracking and digital records.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative">
              <div className="absolute -bottom-4 -right-4 h-full w-full rounded-xl border-2 border-[#AAA5FF]/60" />

              <img
                src={campusImages.mainGate}
                alt="AITAM campus main entrance"
                className="relative h-[300px] w-full rounded-xl object-cover shadow-xl sm:h-[390px]"
              />

              <div className="absolute bottom-5 left-5 right-5 rounded-lg border border-white/50 bg-white/95 p-4 shadow-lg backdrop-blur-sm sm:left-8 sm:right-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EFEEFF] text-[#716BD2]">
                    <Building2 size={21} />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-[#252653]">
                      AITAM Campus
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      A connected campus experience
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================
          CAMPUS GALLERY
      ====================================== */}

      <section className="bg-[#F7F7FC] px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">

          <Reveal>
            <SectionHeading
              eyebrow="Campus Environment"
              title="A glimpse of the campus."
              description="Explore some of the campus spaces associated with the student experience."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">

            <Reveal className="md:col-span-2">
              <CampusImage
                src={campusImages.library}
                alt="AITAM campus library"
                title="Campus Library"
                subtitle="Learning and academic resources"
                className="h-[260px] sm:h-[340px]"
              />
            </Reveal>

            <div className="grid gap-5">
              <Reveal delay={0.08}>
                <CampusImage
                  src={campusImages.mainBlock}
                  alt="AITAM main academic block"
                  title="Academic Block"
                  subtitle="Campus learning environment"
                  className="h-[220px] sm:h-[160px] md:h-[160px]"
                />
              </Reveal>

              <Reveal delay={0.16}>
                <CampusImage
                  src={campusImages.hostel}
                  alt="Hostel building"
                  title="Hostel Facilities"
                  subtitle="Student residential environment"
                  className="h-[220px] sm:h-[160px] md:h-[160px]"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          VISION & MISSION
      ====================================== */}

      <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">

          <Reveal>
            <SectionHeading
              eyebrow="Our Direction"
              title="Built around safety, simplicity and coordination."
              description="The platform focuses on making hostel outpass operations more structured and transparent."
              centered
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">

            <Reveal>
              <motion.div
                whileHover={{ y: -5 }}
                className="h-full rounded-xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:border-[#AAA5FF] hover:shadow-lg sm:p-9"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#EFEEFF] text-[#716BD2]">
                  <Eye size={24} />
                </div>

                <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.2em] text-[#7772D8]">
                  Our Vision
                </p>

                <h3 className="mt-3 text-2xl font-bold text-[#252653]">
                  A smarter and more connected campus.
                </h3>

                <p className="mt-4 text-sm leading-8 text-slate-500">
                  To support a more organized hostel environment
                  through digital coordination, secure verification
                  and accessible information.
                </p>
              </motion.div>
            </Reveal>

            <Reveal delay={0.1}>
              <motion.div
                whileHover={{ y: -5 }}
                className="h-full rounded-xl bg-[#252653] p-7 text-white transition-all duration-300 hover:shadow-xl sm:p-9"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 text-[#AAA5FF]">
                  <Target size={24} />
                </div>

                <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.2em] text-[#AAA5FF]">
                  Our Mission
                </p>

                <h3 className="mt-3 text-2xl font-bold">
                  Simplifying every outpass step.
                </h3>

                <p className="mt-4 text-sm leading-8 text-indigo-100/75">
                  To provide a practical digital workflow for
                  applications, parent verification, staff approvals
                  and gate transactions while maintaining organized
                  records.
                </p>
              </motion.div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================
          CORE VALUES
      ====================================== */}

      <section className="bg-[#F7F7FC] px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">

          <Reveal>
            <SectionHeading
              eyebrow="What Matters"
              title="The principles behind the platform."
              description="Every part of the workflow is designed around a few essential principles."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title} delay={index * 0.07}>
                  <motion.article
                    whileHover={{ y: -5 }}
                    className="h-full rounded-lg border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-[#AAA5FF] hover:shadow-lg"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#EFEEFF] text-[#716BD2]">
                      <Icon size={21} />
                    </div>

                    <h3 className="mt-5 text-base font-bold text-[#252653]">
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
        </div>
      </section>

      {/* =====================================
          USER ROLES
      ====================================== */}

      <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">

          <Reveal>
            <SectionHeading
              eyebrow="Role Based Access"
              title="One platform. Different responsibilities."
              description="Each user gets access to the features required for their role in the outpass process."
              centered
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {roles.map((role, index) => {
              const Icon = role.icon;

              return (
                <Reveal key={role.title} delay={index * 0.07}>
                  <motion.article
                    whileHover={{ y: -5 }}
                    className="h-full rounded-lg border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-[#AAA5FF] hover:shadow-lg"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#EFEEFF] text-[#716BD2]">
                      <Icon size={22} />
                    </div>

                    <h3 className="mt-5 text-base font-bold text-[#252653]">
                      {role.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      {role.description}
                    </p>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================
          WORKFLOW HIGHLIGHT
      ====================================== */}

      <section className="bg-[#F7F7FC] px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <Reveal>
            <SectionHeading
              eyebrow="Our Approach"
              title="A structured journey from application to return."
              description="The system organizes the outpass process into connected stages, helping authorized users review requests and maintain gate movement records."
            />

            <div className="mt-8 space-y-4">
              {[
                "Student submits an outpass application.",
                "Parent OTP verification is completed.",
                "Authorized staff approves or rejects the request.",
                "Approved QR code is verified at the campus gate.",
              ].map((item, index) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EFEEFF] text-xs font-bold text-[#716BD2]">
                    {index + 1}
                  </div>

                  <p className="text-sm leading-6 text-slate-600">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <Link
              to="/how-it-works"
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#625DC4] transition hover:text-[#252653]"
            >
              View Complete Workflow
              <ArrowRight size={17} />
            </Link>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative overflow-hidden rounded-xl bg-[#252653] p-7 text-white shadow-xl sm:p-10">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/10" />
              <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full border border-white/10" />

              <div className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 text-[#AAA5FF]">
                  <ShieldCheck size={25} />
                </div>

                <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.2em] text-[#AAA5FF]">
                  Digital Management
                </p>

                <h3 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">
                  Organized operations.
                  <br />
                  Clear records.
                </h3>

                <p className="mt-5 max-w-md text-sm leading-7 text-indigo-100/70">
                  Bring the application, approval and gate verification
                  stages together through a connected digital platform.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-3">
                  <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                    <ClipboardList size={20} className="text-[#AAA5FF]" />
                    <p className="mt-3 text-xs font-semibold">
                      Request Tracking
                    </p>
                  </div>

                  <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                    <QrCode size={20} className="text-[#AAA5FF]" />
                    <p className="mt-3 text-xs font-semibold">
                      QR Verification
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================
          CTA
      ====================================== */}

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <Reveal>
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 rounded-xl bg-[#252653] p-8 text-white sm:p-12 lg:flex-row lg:items-center">

            <div className="max-w-2xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#AAA5FF]">
                Get Started
              </p>

              <h2 className="mt-4 text-2xl font-bold leading-tight sm:text-3xl">
                Make your hostel outpass process simpler.
              </h2>

              <p className="mt-4 text-sm leading-7 text-indigo-100/70">
                Access the portal using your assigned institutional account.
              </p>
            </div>

            <Link
              to="/login"
              className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-md bg-white px-7 py-4 text-sm font-bold text-[#252653] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E9E7FF] hover:shadow-xl"
            >
              Login to Portal

              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>
      </section>

    </main>
  );
}
