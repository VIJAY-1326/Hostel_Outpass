
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  HelpCircle,
  MessageCircle,
  Phone,
  Mail,
  FileText,
  ShieldCheck,
  Clock3,
  ChevronDown,
  ChevronUp,
  Send,
  CheckCircle2,
  AlertCircle,
  Headphones,
  BookOpen,
  LifeBuoy,
  User,
  X,
} from "lucide-react";

const faqs = [
  {
    category: "Outpass",
    question: "How can I apply for a new outpass?",
    answer:
      "Open Apply for Outpass from your student dashboard. Enter your destination, reason, departure and return details, and parent contact information. Complete parent verification and submit your request.",
  },
  {
    category: "Outpass",
    question: "Can I leave the campus before admin approval?",
    answer:
      "No. You must wait until your assigned Hostel Admin approves your request. You should receive an approved QR code before approaching the main gate.",
  },
  {
    category: "Verification",
    question: "Why is parent OTP verification required?",
    answer:
      "Parent OTP verification confirms that the registered parent or guardian has acknowledged the outpass request. Your request moves to admin approval after successful verification.",
  },
  {
    category: "Verification",
    question: "What should I do if I do not receive the OTP?",
    answer:
      "Check that the registered parent mobile number is correct and active. If the problem continues, contact your hostel administration or submit a support request.",
  },
  {
    category: "QR Code",
    question: "Where can I find my approved QR code?",
    answer:
      "Open My QR Code from your student dashboard. Select the approved outpass you want to use and present its QR code to authorized Main Gate Security staff.",
  },
  {
    category: "QR Code",
    question: "Can I share my QR code with another student?",
    answer:
      "No. An outpass QR code is associated with a particular student and request. Never share it with another person.",
  },
  {
    category: "Return",
    question: "What happens if I return late?",
    answer:
      "Late returns may be flagged for hostel administration review. Contact your hostel administration as soon as possible if you expect to be late.",
  },
  {
    category: "Account",
    question: "How can I update my profile details?",
    answer:
      "Open Settings from the student sidebar and visit My Profile. Some identity and academic details may be controlled by the administration.",
  },
];

const categories = ["All", "Outpass", "Verification", "QR Code", "Return", "Account"];

const guidelines = [
  {
    title: "Submit Request",
    description: "Enter correct destination, reason and travel timings.",
    icon: FileText,
  },
  {
    title: "Parent Verification",
    description: "Complete the required parent or guardian verification.",
    icon: ShieldCheck,
  },
  {
    title: "Admin Approval",
    description: "Wait for final approval from your assigned Hostel Admin.",
    icon: CheckCircle2,
  },
  {
    title: "Gate Verification",
    description: "Show your approved QR code at the main gate.",
    icon: BookOpen,
  },
  {
    title: "Return on Time",
    description: "Return within the approved time and complete gate entry.",
    icon: Clock3,
  },
];

const initialTicket = {
  subject: "",
  category: "Outpass Related",
  priority: "Normal",
  description: "",
  contact: "",
};

function HelpSupport() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [openFaq, setOpenFaq] = useState(0);
  const [ticket, setTicket] = useState(initialTicket);
  const [error, setError] = useState("");
  const [successTicket, setSuccessTicket] = useState(null);
  const [submittedTickets, setSubmittedTickets] = useState([]);

  const filteredFaqs = useMemo(() => {
    return faqs.filter((faq) => {
      const query = search.toLowerCase();

      const matchesSearch =
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query);

      const matchesCategory =
        activeCategory === "All" || faq.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  const updateTicket = (key, value) => {
    setTicket((previous) => ({ ...previous, [key]: value }));
    setError("");
  };

  const submitTicket = (event) => {
    event.preventDefault();

    if (
      !ticket.subject.trim() ||
      !ticket.description.trim() ||
      !ticket.contact.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(ticket.contact)) {
      setError("Enter a valid 10-digit Indian mobile number.");
      return;
    }

    const newTicket = {
      ...ticket,
      id: `SUP-DEMO-${String(submittedTickets.length + 1).padStart(3, "0")}`,
      createdAt: new Date().toLocaleString("en-IN"),
      status: "Submitted",
    };

    setSubmittedTickets((previous) => [newTicket, ...previous]);
    setSuccessTicket(newTicket);
    setTicket(initialTicket);
    setError("");
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1400px] space-y-6">

        {/* Header */}
        <section>
          <div className="mb-2 flex items-center gap-2 text-xs text-slate-500">
            <Link to="/student/dashboard" className="hover:text-[#123C78]">
              Student Portal
            </Link>
            <span>/</span>
            <span className="font-medium text-[#123C78]">Help & Support</span>
          </div>

          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Help & Support
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Find answers, understand outpass guidelines and contact your hostel administration.
          </p>
        </section>

        {/* Welcome Banner */}
        <section className="overflow-hidden rounded-2xl bg-[#123C78] p-6 text-white sm:p-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                <Headphones size={23} />
              </div>
              <h2 className="mt-4 text-xl font-bold sm:text-2xl">
                How can we help you?
              </h2>
              <p className="mt-2 text-sm leading-6 text-blue-100">
                Get help with outpass applications, parent verification,
                QR codes, gate transactions and your student account.
              </p>
            </div>

            <a
              href="#submit-ticket"
              className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#123C78] transition hover:bg-blue-50"
            >
              <MessageCircle size={17} />
              Contact Support
            </a>
          </div>
        </section>

        {/* Quick Support Cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
              <BookOpen size={21} />
            </div>
            <h3 className="mt-4 text-sm font-bold text-slate-800">
              Outpass Guidelines
            </h3>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Understand the steps to apply, verify and use an outpass.
            </p>
            <Link
              to="/student/apply-outpass"
              className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#123C78] hover:underline"
            >
              Apply for Outpass
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-700">
              <ShieldCheck size={21} />
            </div>
            <h3 className="mt-4 text-sm font-bold text-slate-800">
              QR Code Assistance
            </h3>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Learn how to access and present your approved QR code.
            </p>
            <Link
              to="/student/my-qr-code"
              className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#123C78] hover:underline"
            >
              View My QR Code
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
              <LifeBuoy size={21} />
            </div>
            <h3 className="mt-4 text-sm font-bold text-slate-800">
              Raise a Support Ticket
            </h3>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Report an issue or request assistance from the administration.
            </p>
            <a
              href="#submit-ticket"
              className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#123C78] hover:underline"
            >
              Create Ticket
            </a>
          </div>
        </section>

        {/* Guidelines */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5">
            <h2 className="text-base font-bold text-slate-800">
              Outpass Process Guidelines
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Follow these steps whenever you need to leave the campus.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {guidelines.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-4"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#123C78] shadow-sm">
                    <Icon size={19} />
                  </div>
                  <p className="mt-3 text-xs font-bold text-slate-800">
                    {index + 1}. {item.title}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* FAQs */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-bold text-slate-800">
                Frequently Asked Questions
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Find answers to common student questions.
              </p>
            </div>
            <span className="text-xs font-medium text-slate-400">
              {filteredFaqs.length} questions
            </span>
          </div>

          {/* FAQ Search */}
          <div className="relative mt-5">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setOpenFaq(-1);
              }}
              placeholder="Search your question..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-[#123C78] focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Categories */}
          <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setActiveCategory(category);
                  setOpenFaq(-1);
                }}
                className={`shrink-0 rounded-lg px-4 py-2 text-xs font-semibold transition ${
                  activeCategory === category
                    ? "bg-[#123C78] text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* FAQ Items */}
          <div className="mt-4 space-y-3">
            {filteredFaqs.length === 0 ? (
              <div className="py-10 text-center">
                <HelpCircle size={30} className="mx-auto text-slate-300" />
                <p className="mt-3 text-sm font-semibold text-slate-700">
                  No matching questions found
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Try another keyword or category.
                </p>
              </div>
            ) : (
              filteredFaqs.map((faq, index) => (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-xl border border-slate-200"
                >
                  <button
                    onClick={() =>
                      setOpenFaq(openFaq === index ? -1 : index)
                    }
                    className="flex w-full items-center justify-between gap-3 p-4 text-left transition hover:bg-slate-50"
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#123C78]">
                        <HelpCircle size={16} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {faq.question}
                        </p>
                        <span className="mt-1 inline-block text-[10px] font-semibold text-[#123C78]">
                          {faq.category}
                        </span>
                      </div>
                    </div>

                    {openFaq === index ? (
                      <ChevronUp size={18} className="shrink-0 text-slate-400" />
                    ) : (
                      <ChevronDown size={18} className="shrink-0 text-slate-400" />
                    )}
                  </button>

                  {openFaq === index && (
                    <div className="border-t border-slate-100 bg-slate-50/70 px-4 py-4 pl-14">
                      <p className="text-sm leading-6 text-slate-600">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </section>

        {/* Contact Information */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-base font-bold text-slate-800">
            Contact Information
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Contact your assigned hostel administration for assistance.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-xl border border-slate-100 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
                <User size={19} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">
                  Hostel Administration
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Contact your assigned Boys / Girls Hostel Admin.
                </p>
                <p className="mt-2 text-xs font-semibold text-[#123C78]">
                  Contact details to be configured by Super Admin
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-slate-100 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-700">
                <LifeBuoy size={19} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">
                  Technical Support
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  For login, portal access and technical issues.
                </p>
                <p className="mt-2 text-xs font-semibold text-green-700">
                  Support contact to be configured by Super Admin
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Support Ticket Form */}
        <section
          id="submit-ticket"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
        >
          <div className="mb-5">
            <h2 className="text-base font-bold text-slate-800">
              Submit a Support Request
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Describe your issue so the appropriate administration team can assist you.
            </p>
          </div>

          <form onSubmit={submitTicket} className="space-y-5">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Issue Subject <span className="text-red-500">*</span>
                </label>
                <input
                  value={ticket.subject}
                  onChange={(e) => updateTicket("subject", e.target.value)}
                  placeholder="Enter issue subject"
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#123C78] focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Issue Category <span className="text-red-500">*</span>
                </label>
                <select
                  value={ticket.category}
                  onChange={(e) => updateTicket("category", e.target.value)}
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#123C78]"
                >
                  <option>Outpass Related</option>
                  <option>Parent OTP Verification</option>
                  <option>QR Code Issue</option>
                  <option>Gate Check-In / Check-Out</option>
                  <option>Late Return</option>
                  <option>Account / Login</option>
                  <option>Technical Issue</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Priority
                </label>
                <select
                  value={ticket.priority}
                  onChange={(e) => updateTicket("priority", e.target.value)}
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#123C78]"
                >
                  <option>Low</option>
                  <option>Normal</option>
                  <option>High</option>
                  <option>Urgent</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Contact Mobile Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  maxLength={10}
                  value={ticket.contact}
                  onChange={(e) =>
                    updateTicket("contact", e.target.value.replace(/\D/g, ""))
                  }
                  placeholder="Enter 10-digit mobile number"
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#123C78] focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700">
                Describe Your Issue <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={5}
                value={ticket.description}
                onChange={(e) => updateTicket("description", e.target.value)}
                placeholder="Explain your issue in detail..."
                className="mt-2 w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#123C78] focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                <AlertCircle size={17} />
                {error}
              </div>
            )}

            <div className="flex flex-col justify-between gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
              <p className="text-xs text-slate-400">
                All fields marked with * are required.
              </p>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-900"
              >
                <Send size={16} />
                Submit Support Request
              </button>
            </div>
          </form>
        </section>

        {/* Submitted Tickets */}
        {submittedTickets.length > 0 && (
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-base font-bold text-slate-800">
              My Submitted Requests
            </h2>
            <div className="mt-4 space-y-3">
              {submittedTickets.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-slate-100 p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-sm font-bold text-slate-800">
                      {item.subject}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {item.id} · {item.category}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {item.createdAt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">
                    <Clock3 size={13} />
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        <footer className="border-t border-slate-200 py-4 text-center text-xs text-slate-400">
          Hostel Outpass Management System · Student Portal
        </footer>
      </div>

      {/* Success Modal */}
      {successTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-50 text-green-600">
              <CheckCircle2 size={30} />
            </div>

            <h2 className="mt-4 text-xl font-bold text-slate-900">
              Support Request Submitted!
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Your demo support request has been created successfully.
            </p>

            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs text-slate-400">Support Reference ID</p>
              <p className="mt-1 text-lg font-bold text-[#123C78]">
                {successTicket.id}
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-700">
                {successTicket.subject}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {successTicket.category} · {successTicket.priority} Priority
              </p>
            </div>

            <p className="mt-4 text-xs text-slate-400">
              Demo only — the ticket has not been sent to an administration team.
            </p>

            <button
              onClick={() => setSuccessTicket(null)}
              className="mt-5 w-full rounded-xl bg-[#123C78] px-4 py-3 text-sm font-semibold text-white hover:bg-blue-900"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default HelpSupport;
