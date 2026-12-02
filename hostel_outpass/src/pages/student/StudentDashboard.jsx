
import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  MapPin,
  Plus,
  QrCode,
  ShieldCheck,
  Ticket,
  TrendingUp,
  XCircle,
} from "lucide-react";

const student = {
  name: "Vijay Sai",
  rollNumber: "23A91A6201",
  department: "CSD - Data Science",
  year: "3rd Year",
  hostel: "Boys Hostel - Block A",
  room: "A-204",
};

const stats = [
  {
    label: "Total Requests",
    value: "12",
    note: "All time requests",
    icon: FileText,
    color: "blue",
  },
  {
    label: "Approved",
    value: "08",
    note: "Ready to use",
    icon: CheckCircle2,
    color: "green",
  },
  {
    label: "Pending",
    value: "02",
    note: "Awaiting approval",
    icon: Clock3,
    color: "amber",
  },
  {
    label: "Rejected",
    value: "02",
    note: "Not approved",
    icon: XCircle,
    color: "red",
  },
];

const requests = [
  {
    id: "OP-2026-1042",
    destination: "Visakhapatnam",
    reason: "Personal Work",
    date: "02 Dec 2026",
    departure: "10:00 AM",
    return: "06:00 PM",
    status: "Approved",
  },
  {
    id: "OP-2026-1041",
    destination: "Srikakulam",
    reason: "Family Function",
    date: "01 Dec 2026",
    departure: "09:00 AM",
    return: "07:00 PM",
    status: "Pending",
  },
  {
    id: "OP-2026-1038",
    destination: "Tekkali",
    reason: "Medical Appointment",
    date: "28 Nov 2026",
    departure: "11:00 AM",
    return: "04:00 PM",
    status: "Completed",
  },
];

const statusStyles = {
  Approved: "bg-green-50 text-green-700 ring-green-200",
  Pending: "bg-amber-50 text-amber-700 ring-amber-200",
  Rejected: "bg-red-50 text-red-700 ring-red-200",
  Completed: "bg-blue-50 text-blue-700 ring-blue-200",
};

const colorStyles = {
  blue: "bg-blue-50 text-blue-700",
  green: "bg-green-50 text-green-700",
  amber: "bg-amber-50 text-amber-700",
  red: "bg-red-50 text-red-700",
};

const quickActions = [
  {
    title: "Apply for Outpass",
    description: "Submit a new outpass request",
    icon: Plus,
    link: "/student/apply-for-outpass",
    color: "bg-[#123C78]",
    primary: true,
  },
  {
    title: "My QR Code",
    description: "View your approved outpass QR",
    icon: QrCode,
    link: "/student/my-qr-code",
    color: "bg-indigo-50 text-indigo-700",
  },
  {
    title: "Pending Requests",
    description: "Track approval progress",
    icon: Clock3,
    link: "/student/pending-requests",
    color: "bg-amber-50 text-amber-700",
  },
  {
    title: "Outpass History",
    description: "View all previous requests",
    icon: Ticket,
    link: "/student/history",
    color: "bg-emerald-50 text-emerald-700",
  },
];

const notifications = [
  {
    title: "Outpass Approved",
    message: "Your request OP-2026-1042 has been approved.",
    time: "Today, 09:15 AM",
    icon: CheckCircle2,
    color: "text-green-600 bg-green-50",
  },
  {
    title: "Parent Verification Completed",
    message: "Your parent OTP verification was successful.",
    time: "Yesterday, 06:30 PM",
    icon: ShieldCheck,
    color: "text-blue-600 bg-blue-50",
  },
  {
    title: "Request Submitted",
    message: "Your family function request is awaiting approval.",
    time: "Yesterday, 04:10 PM",
    icon: FileText,
    color: "text-amber-600 bg-amber-50",
  },
];

function SectionHeader({
  title,
  subtitle,
  link,
  linkText = "View all",
}) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <div>
        <h2 className="text-base font-bold text-slate-800">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-1 text-xs text-slate-500">
            {subtitle}
          </p>
        )}
      </div>

      {link && (
        <Link
          to={link}
          className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#123C78] hover:text-blue-800"
        >
          {linkText}
          <ArrowRight size={15} />
        </Link>
      )}
    </div>
  );
}

function StudentDashboard() {
  const firstName = useMemo(
    () => student.name.trim().split(" ")[0],
    []
  );

  return (
    <div className="min-h-screen bg-[#F5F7FB] px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1500px] space-y-6">

        {/* Welcome Header */}
        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-slate-500">
              <span>Student Portal</span>
              <span>/</span>
              <span className="text-[#123C78]">Dashboard</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Welcome back, {firstName}! 👋
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Manage your outpass requests and track your campus exit activities.
            </p>
          </div>

          <Link
            to="/student/apply-for-outpass"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-900"
          >
            <Plus size={18} />
            Apply Outpass
          </Link>
        </section>

        {/* Student Information */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-6">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-xl font-bold text-[#123C78]">
              VS
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-bold text-slate-900">
                  {student.name}
                </h2>

                <span className="rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-semibold text-green-700">
                  Active Student
                </span>
              </div>

              <p className="mt-1 text-sm text-slate-500">
                {student.rollNumber} · {student.department} · {student.year}
              </p>

              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} />
                  {student.hostel}
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <Ticket size={14} />
                  Room {student.room}
                </span>
              </div>
            </div>

            {/* FIXED VIEW PROFILE ROUTE */}
            <Link
              to="/student/account-settings"
              className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-[#123C78] sm:self-center"
            >
              View Profile
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${colorStyles[item.color]}`}
                  >
                    <Icon size={21} />
                  </div>

                  <TrendingUp size={17} className="text-slate-300" />
                </div>

                <div className="mt-4">
                  <p className="text-sm font-medium text-slate-500">
                    {item.label}
                  </p>

                  <h3 className="mt-1 text-3xl font-bold text-slate-900">
                    {item.value}
                  </h3>

                  <p className="mt-1 text-xs text-slate-400">
                    {item.note}
                  </p>
                </div>
              </div>
            );
          })}
        </section>

        {/* Quick Actions */}
        <section>
          <SectionHeader
            title="Quick Actions"
            subtitle="Access your frequently used student services"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  key={action.title}
                  to={action.link}
                  className={`group flex items-center gap-4 rounded-2xl border p-4 transition hover:-translate-y-0.5 hover:shadow-md ${
                    action.primary
                      ? "border-[#123C78] bg-[#123C78] text-white"
                      : "border-slate-200 bg-white text-slate-800"
                  }`}
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                      action.primary
                        ? "bg-white/15 text-white"
                        : action.color
                    }`}
                  >
                    <Icon size={22} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-bold">
                      {action.title}
                    </h3>

                    <p
                      className={`mt-1 text-xs ${
                        action.primary ? "text-blue-100" : "text-slate-500"
                      }`}
                    >
                      {action.description}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className={`shrink-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      action.primary ? "text-white" : "text-slate-400"
                    }`}
                  />
                </Link>
              );
            })}
          </div>
        </section>

        {/* Main Content */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

          {/* Recent Outpass Requests */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2 sm:p-6">
            <SectionHeader
              title="Recent Outpass Requests"
              subtitle="Your latest outpass applications"
              link="/student/history"
            />

            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">
                <thead>
                  <tr className="border-y border-slate-100 text-xs font-semibold uppercase tracking-wide text-slate-400">
                    <th className="py-3 pr-4">Outpass Details</th>
                    <th className="px-3 py-3">Date</th>
                    <th className="px-3 py-3">Time</th>
                    <th className="px-3 py-3">Status</th>
                    <th className="py-3 pl-3 text-right">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {requests.map((request) => (
                    <tr
                      key={request.id}
                      className="border-b border-slate-100 last:border-0"
                    >
                      <td className="py-4 pr-4">
                        <p className="text-sm font-bold text-slate-800">
                          {request.destination}
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          {request.id} · {request.reason}
                        </p>
                      </td>

                      <td className="px-3 py-4 text-sm text-slate-600">
                        {request.date}
                      </td>

                      <td className="px-3 py-4 text-xs text-slate-500">
                        <p>{request.departure}</p>
                        <p className="mt-1">To {request.return}</p>
                      </td>

                      <td className="px-3 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusStyles[request.status]}`}
                        >
                          {request.status}
                        </span>
                      </td>

                      <td className="py-4 pl-3 text-right">
                        <Link
                          to="/student/history"
                          className="text-xs font-semibold text-[#123C78] hover:underline"
                        >
                          Details
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Notifications */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <SectionHeader
              title="Recent Notifications"
              subtitle="Latest updates about your account"
              link="/student/notifications"
            />

            <div className="space-y-5">
              {notifications.map((notification, index) => {
                const Icon = notification.icon;

                return (
                  <div key={index} className="flex gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${notification.color}`}
                    >
                      <Icon size={18} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-semibold text-slate-800">
                        {notification.title}
                      </h3>

                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        {notification.message}
                      </p>

                      <p className="mt-2 text-[11px] text-slate-400">
                        {notification.time}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Bottom Information */}
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">

          <div className="flex items-start gap-4 rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#123C78] shadow-sm">
              <CalendarDays size={21} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-800">
                Outpass Guidelines
              </h3>

              <p className="mt-1 text-xs leading-5 text-slate-600">
                Submit your request in advance, complete parent OTP
                verification and wait for hostel admin approval before
                leaving the campus.
              </p>

              <Link
                to="/student/help-support"
                className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#123C78] hover:underline"
              >
                Read Guidelines <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-2xl border border-amber-100 bg-amber-50/70 p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-amber-600 shadow-sm">
              <Bell size={21} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-800">
                Important Reminder
              </h3>

              <p className="mt-1 text-xs leading-5 text-slate-600">
                Always carry your approved QR outpass while exiting the
                campus and return before your approved return time.
              </p>

              <Link
                to="/student/late-returns"
                className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-amber-700 hover:underline"
              >
                View Return Information <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}

export default StudentDashboard;
