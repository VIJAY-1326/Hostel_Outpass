
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  BookOpen,
  Home as HomeIcon,
  GraduationCap,
  Target,
  Eye,
  ShieldCheck,
  Users,
  ClipboardList,
  Smartphone,
  QrCode,
  ScanLine,
  History,
  CheckCircle2,
  HeartHandshake,
  LockKeyhole,
} from "lucide-react";

const images = {
  gate: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIHkYpG7AJeDAUhlVCWUoYWFWaKFQyy0ruKZ4rgTbj4w&s=10",
  library: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6SQIj6uBqCloKX17IGfS_82lc7038__-V5tXnGbaFA3rHbqtLGOluCzE&s=10",
  block: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCw1YdCblxUK96mrc8oKBsr753essNqL4gxNSFSI19ciFmFSgJrSWQeDE&s=10",
  hostel: "https://assets.kollegeapply.com/images/1751549865994-1715318231phpWPIpxP.jpeg",
};

const objectives = [
  "Digitize student outpass applications.",
  "Include parent OTP verification in the request workflow.",
  "Support authorized caretaker and hostel admin approvals.",
  "Generate QR codes for approved outpass requests.",
  "Record student check-in and check-out at the main gate.",
  "Maintain request history and transaction records.",
];

const principles = [
  {
    icon: ShieldCheck,
    title: "Security",
    text: "Role-based access and controlled approval responsibilities.",
  },
  {
    icon: HeartHandshake,
    title: "Responsibility",
    text: "A coordinated process involving students, parents and staff.",
  },
  {
    icon: CheckCircle2,
    title: "Accountability",
    text: "Defined approval stages and recorded transactions.",
  },
  {
    icon: History,
    title: "Transparency",
    text: "Accessible request statuses and transaction history.",
  },
];

const roles = [
  {
    icon: GraduationCap,
    title: "Students",
    text: "Submit outpass requests, track status and access approved QR codes.",
  },
  {
    icon: Users,
    title: "Caretakers",
    text: "Review assigned requests and process them within their permissions.",
  },
  {
    icon: Building2,
    title: "Hostel Administrators",
    text: "Manage hostel-level requests and related student operations.",
  },
  {
    icon: ScanLine,
    title: "Main Gate Security",
    text: "Scan approved QR codes and record student entry and exit.",
  },
];

const process = [
  { number: "01", title: "Request Submission", text: "Student submits an hourly outpass or house visit request.", icon: ClipboardList },
  { number: "02", title: "Parent Verification", text: "Parent consent is verified through OTP.", icon: Smartphone },
  { number: "03", title: "Staff Approval", text: "Authorized hostel staff reviews the request.", icon: ShieldCheck },
  { number: "04", title: "QR Generation", text: "An approved request receives a QR code.", icon: QrCode },
  { number: "05", title: "Gate Transaction", text: "Security records student departure and return.", icon: ScanLine },
];

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`mb-12 max-w-3xl ${centered ? "mx-auto text-center" : ""}`}>
      <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#B38B4D]">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#142A46] sm:text-4xl">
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

function CampusCard({ image, title, subtitle, number, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <motion.article
        whileHover={{ y: -7 }}
        transition={{ duration: 0.3 }}
        className="group overflow-hidden rounded-lg border border-slate-200 bg-white transition-shadow duration-300 hover:shadow-xl"
      >
        <div className="relative overflow-hidden">
          <img
            src={image}
            alt={title}
            className="h-[245px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute left-4 top-4 rounded-sm bg-[#102743]/90 px-3 py-1.5 text-[10px] font-bold tracking-widest text-white">
            {number}
          </span>
        </div>
        <div className="flex items-center justify-between p-5">
          <div>
            <h3 className="font-bold text-[#142A46]">{title}</h3>
            <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
          </div>
          <ArrowUpRight
            size={19}
            className="text-[#315B91] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </div>
      </motion.article>
    </Reveal>
  );
}

export default function About() {
  return (
    <main className="overflow-hidden bg-white text-slate-800">

      {/* PAGE HERO */}
      <section className="relative bg-[#0B1D33]">
        <div className="absolute inset-0">
          <img
            src={images.gate}
            alt="AITAM main entrance"
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#091A30] via-[#0B1D33]/90 to-[#0B1D33]/55" />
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
                About AITAM
              </p>
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[60px]">
              Campus, Community
              <span className="block text-[#E3C98F]">and Digital Innovation</span>
            </h1>

            <p className="mt-7 max-w-2xl text-sm leading-8 text-blue-100/75 sm:text-base">
              Learn about the AITAM campus and the Hostel
              Outpass Management System, designed to bring
              student applications, verification, approvals
              and gate operations into one organized process.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/features"
                className="group inline-flex items-center gap-3 rounded-md bg-[#D6B878] px-6 py-3.5 text-sm font-bold text-[#142A46] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E8D19E]"
              >
                Explore Features
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-white/35 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Contact Us
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* INSTITUTIONAL INTRODUCTION */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
          <Reveal>
            <div className="group relative overflow-hidden rounded-lg">
              <img
                src={images.block}
                alt="AITAM main block"
                className="h-[340px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[450px]"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0B1D33]/80 to-transparent p-7 pt-20">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E3C98F]">
                  Aditya Institute of Technology and Management
                </p>
                <p className="mt-2 text-lg font-bold text-white">Tekkali Campus</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <SectionHeading
              eyebrow="Institutional Overview"
              title="Aditya Institute of Technology and Management"
            />
            <p className="text-sm leading-8 text-slate-500 sm:text-base">
              Aditya Institute of Technology and Management is
              located at Tekkali, Andhra Pradesh. The campus
              environment includes academic spaces, learning
              facilities and residential facilities for students.
            </p>
            <p className="mt-5 text-sm leading-8 text-slate-500">
              This website introduces the Hostel Outpass
              Management System, a digital platform designed
              to organize student outpass activities and
              related hostel gate operations.
            </p>

            <a
              href="https://adityatekkali.edu.in/"
              target="_blank"
              rel="noreferrer"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#123C78]"
            >
              Visit Official AITAM Website
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* CAMPUS FACILITIES */}
      <section className="border-y border-slate-200 bg-[#F6F7F9] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Campus Gallery"
            title="Explore the campus facilities"
            description="A visual overview of the campus locations represented by the photographs supplied."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <CampusCard
              image={images.gate}
              title="Main Gate"
              subtitle="Campus entrance"
              number="01"
            />
            <CampusCard
              image={images.library}
              title="Library"
              subtitle="Learning environment"
              number="02"
              delay={0.08}
            />
            <CampusCard
              image={images.block}
              title="Main Block"
              subtitle="Academic campus"
              number="03"
              delay={0.16}
            />
          </div>

          <div className="mt-6">
            <Reveal delay={0.1}>
              <motion.div
                whileHover={{ y: -5 }}
                className="grid overflow-hidden rounded-lg border border-slate-200 bg-white md:grid-cols-2"
              >
                <div className="overflow-hidden">
                  <img
                    src={images.hostel}
                    alt="Hostel building"
                    className="h-[260px] w-full object-cover transition-transform duration-700 hover:scale-105 md:h-full"
                  />
                </div>
                <div className="flex flex-col justify-center p-8 sm:p-10">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#B38B4D]">
                    Residential Facilities
                  </p>
                  <h3 className="mt-4 text-2xl font-bold text-[#142A46]">
                    Hostel Environment
                  </h3>
                  <p className="mt-4 text-sm leading-8 text-slate-500">
                    Hostel life requires an organized process
                    for student movement, outpass requests,
                    approvals and gate entry records.
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#315B91]">
                    <HomeIcon size={17} />
                    Student residential facilities
                  </div>
                </div>
              </motion.div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ABOUT THE PROJECT */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="About the Project"
              title="A connected approach to hostel outpass management"
              description="The platform brings important hostel outpass activities into a centralized digital workflow."
            />
            <p className="text-sm leading-8 text-slate-500">
              Students can submit outpass applications and
              track their status. Parent verification and
              authorized staff approvals form part of the
              request process.
            </p>
            <p className="mt-4 text-sm leading-8 text-slate-500">
              Once approved, QR codes support gate verification.
              Security staff can record check-out and check-in
              activities, while authorized users can review
              related records.
            </p>
            <Link
              to="/how-it-works"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#123C78]"
            >
              View complete workflow
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="border-l-2 border-[#D6B878] pl-7">
              {process.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={item.number} className="relative pb-8 last:pb-0">
                    <span className="absolute -left-[35px] top-0 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#D6B878] bg-white" />
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#EDF2F8] text-[#123C78]">
                        <Icon size={20} />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold tracking-widest text-[#A7833F]">
                          {item.number}
                        </p>
                        <h3 className="mt-1 font-bold text-[#142A46]">{item.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-slate-500">{item.text}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* VISION AND MISSION */}
      <section className="bg-[#F6F7F9] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Our Direction"
            title="Vision and Mission"
            description="The intended direction and purpose of the Hostel Outpass Management System."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <Reveal>
              <motion.article
                whileHover={{ y: -5 }}
                className="h-full rounded-lg border border-slate-200 bg-white p-8 transition-shadow duration-300 hover:shadow-lg sm:p-10"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#EDF2F8] text-[#123C78]">
                  <Eye size={24} />
                </div>
                <h3 className="mt-6 text-2xl font-bold text-[#142A46]">Our Vision</h3>
                <p className="mt-4 text-sm leading-8 text-slate-500">
                  To support an organized and transparent hostel
                  outpass process through a centralized digital
                  platform connecting students and institutional staff.
                </p>
              </motion.article>
            </Reveal>

            <Reveal delay={0.1}>
              <motion.article
                whileHover={{ y: -5 }}
                className="h-full rounded-lg bg-[#123C78] p-8 text-white transition-shadow duration-300 hover:shadow-lg sm:p-10"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 text-[#E3C98F]">
                  <Target size={24} />
                </div>
                <h3 className="mt-6 text-2xl font-bold">Our Mission</h3>
                <p className="mt-4 text-sm leading-8 text-blue-100/75">
                  To organize request submission, parent
                  verification, authorized approvals and gate
                  transactions while maintaining accessible
                  records for permitted users.
                </p>
              </motion.article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* OBJECTIVES */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="System Objectives"
              title="What the platform aims to achieve"
              description="The key objectives guiding the development of the outpass management workflow."
            />
          </Reveal>

          <div className="space-y-4">
            {objectives.map((item, index) => (
              <Reveal key={item} delay={index * 0.05}>
                <div className="flex items-start gap-4 border-b border-slate-200 pb-4">
                  <CheckCircle2 size={19} className="mt-1 shrink-0 text-[#315B91]" />
                  <p className="text-sm leading-7 text-slate-600">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* USER ROLES */}
      <section className="border-y border-slate-200 bg-[#F6F7F9] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="User Responsibilities"
            title="A defined role for every user"
            description="The system separates responsibilities to support a structured outpass workflow."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {roles.map((role, index) => {
              const Icon = role.icon;
              return (
                <Reveal key={role.title} delay={index * 0.07}>
                  <motion.article
                    whileHover={{ y: -6 }}
                    className="h-full rounded-lg border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-[#B38B4D] hover:shadow-lg"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#EDF2F8] text-[#123C78]">
                      <Icon size={22} />
                    </div>
                    <h3 className="mt-5 font-bold text-[#142A46]">{role.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-500">{role.text}</p>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Guiding Principles"
            title="Built around clear processes"
          />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.06}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="h-full border-t-2 border-[#D6B878] bg-white py-6 transition-all duration-300"
                  >
                    <Icon size={24} className="text-[#315B91]" />
                    <h3 className="mt-5 font-bold text-[#142A46]">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-500">{item.text}</p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#102743] py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center lg:px-10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E3C98F]">
              Explore the Platform
            </p>
            <h2 className="mt-3 max-w-2xl text-2xl font-bold text-white sm:text-3xl">
              Discover a structured approach to hostel outpass management
            </h2>
            <p className="mt-4 text-sm text-blue-100/70">
              Explore the features or access the portal using your account.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              to="/features"
              className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3.5 text-sm font-bold text-[#123C78] transition hover:-translate-y-1 hover:bg-blue-50"
            >
              View Features
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-md border border-white/35 px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-white/10"
            >
              Login Portal
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
