
import {
  ClipboardList,
  Clock,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Users,
  GraduationCap,
  DoorOpen,
  ArrowUpRight,
  ArrowRight,
  CalendarDays,
  Activity,
  ClockAlert,
  QrCode,
} from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  {
    title: "Total Requests",
    value: "128",
    description: "All outpass applications",
    icon: ClipboardList,
    color: "blue",
    link: "/hostel-admin/requests",
  },
  {
    title: "Pending Verification",
    value: "18",
    description: "Waiting for parent OTP",
    icon: ShieldCheck,
    color: "amber",
    link: "/hostel-admin/otp-verification",
  },
  {
    title: "Pending Approvals",
    value: "12",
    description: "Ready for admin review",
    icon: Clock,
    color: "purple",
    link: "/hostel-admin/pending-approvals",
  },
  {
    title: "Approved",
    value: "86",
    description: "Successfully approved",
    icon: CheckCircle2,
    color: "green",
    link: "/hostel-admin/approved-outpasses",
  },
];

const recentRequests = [
  {
    id: "OP-2026-1042",
    student: "Vijay Sai Malla",
    roll: "23A91A6201",
    destination: "Visakhapatnam",
    date: "06 Dec 2026",
    type: "One Hour Permission",
    status: "Pending Approval",
  },
  {
    id: "OP-2026-1041",
    student: "Rahul Kumar",
    roll: "23A91A6202",
    destination: "Srikakulam",
    date: "06 Dec 2026",
    type: "House Permission",
    status: "Pending Verification",
  },
  {
    id: "OP-2026-1040",
    student: "Suresh Kumar",
    roll: "23A91A6203",
    destination: "Tekkali",
    date: "05 Dec 2026",
    type: "One Hour Permission",
    status: "Approved",
  },
  {
    id: "OP-2026-1039",
    student: "Kiran Kumar",
    roll: "23A91A6204",
    destination: "Palasa",
    date: "05 Dec 2026",
    type: "House Permission",
    status: "Rejected",
  },
];

const activities = [
  {
    title: "New outpass application",
    description: "Vijay Sai submitted an application.",
    time: "10 minutes ago",
    icon: ClipboardList,
    color: "blue",
  },
  {
    title: "Parent verification completed",
    description: "OTP verification successful.",
    time: "35 minutes ago",
    icon: ShieldCheck,
    color: "green",
  },
  {
    title: "Outpass approved",
    description: "Request OP-2026-1040 approved.",
    time: "1 hour ago",
    icon: CheckCircle2,
    color: "green",
  },
];

// Status text only — no badge, border or background.
const statusStyles = {
  "Pending Verification": "text-amber-700",
  "Pending Approval": "text-blue-700",
  Approved: "text-green-700",
  Rejected: "text-red-700",
};

const statStyles = {
  blue: "bg-blue-50 text-blue-700",
  amber: "bg-amber-50 text-amber-700",
  purple: "bg-violet-50 text-violet-700",
  green: "bg-green-50 text-green-700",
};

function SectionHeader({
  title,
  subtitle,
  link,
  linkText = "View all",
}) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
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
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#123C78] hover:underline"
        >
          {linkText}
          <ArrowRight size={14} />
        </Link>
      )}
    </div>
  );
}

function HostelAdminDashboard() {
  return (
    <div className="w-full max-w-none space-y-6">

      {/* PAGE HEADER */}

      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-slate-500">
            <span>Hostel Admin</span>
            <span>/</span>
            <span className="font-semibold text-[#123C78]">
              Dashboard
            </span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Welcome back, Admin!
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Monitor hostel outpass requests and manage daily activities.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600">
          <CalendarDays size={16} className="text-[#123C78]" />
          Sunday, 06 December 2026
        </div>
      </section>

      {/* HOSTEL INFORMATION */}

      <section className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#123C78]">
          <DoorOpen size={23} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-slate-500">
            Assigned Hostel
          </p>

          <h2 className="mt-1 text-lg font-bold text-slate-900">
            Boys Hostel - Block A
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Hostel Administrator · Academic Year 2026-27
          </p>
        </div>

        <span className="w-fit px-3 py-1.5 text-xs font-semibold text-green-700">
          Active
        </span>
      </section>

      {/* MAIN STATISTICS */}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              to={item.link}
              key={item.title}
              className="group rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${statStyles[item.color]}`}
                >
                  <Icon size={21} />
                </div>

                <ArrowUpRight
                  size={17}
                  className="text-slate-300 transition group-hover:text-[#123C78]"
                />
              </div>

              <p className="mt-4 text-sm font-medium text-slate-500">
                {item.title}
              </p>

              <h3 className="mt-1 text-3xl font-bold text-slate-900">
                {item.value}
              </h3>

              <p className="mt-1 text-xs text-slate-400">
                {item.description}
              </p>
            </Link>
          );
        })}
      </section>

      {/* SECONDARY STATISTICS */}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:border-blue-200 hover:shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
            <GraduationCap size={21} />
          </div>

          <div>
            <p className="text-xs text-slate-500">
              Total Students
            </p>

            <h3 className="mt-1 text-xl font-bold text-slate-900">
              450
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:border-blue-200 hover:shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <Users size={21} />
          </div>

          <div>
            <p className="text-xs text-slate-500">
              Active Caretakers
            </p>

            <h3 className="mt-1 text-xl font-bold text-slate-900">
              08
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:border-blue-200 hover:shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
            <ClockAlert size={21} />
          </div>

          <div>
            <p className="text-xs text-slate-500">
              Late Returns
            </p>

            <h3 className="mt-1 text-xl font-bold text-slate-900">
              03
            </h3>
          </div>
        </div>

      </section>

      {/* RECENT REQUESTS AND ACTIVITIES */}

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* RECENT REQUESTS */}

        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2 sm:p-6">
          <SectionHeader
            title="Recent Outpass Requests"
            subtitle="Latest applications received from hostel students"
            link="/hostel-admin/requests"
          />

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
              <thead>
                <tr className="border-y border-slate-100 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                  <th className="py-3 pr-3">Student</th>
                  <th className="px-3 py-3">Destination</th>
                  <th className="px-3 py-3">Date</th>
                  <th className="px-3 py-3">Status</th>
                  <th className="py-3 pl-3 text-right">Action</th>
                </tr>
              </thead>

              <tbody>
                {recentRequests.map((request) => (
                  <tr
                    key={request.id}
                    className="border-b border-slate-100 last:border-0"
                  >
                    <td className="py-4 pr-3">
                      <p className="text-sm font-semibold text-slate-800">
                        {request.student}
                      </p>

                      <p className="mt-1 text-[11px] text-slate-400">
                        {request.roll}
                      </p>

                      <p className="mt-1 text-[10px] text-slate-400">
                        {request.id}
                      </p>
                    </td>

                    <td className="px-3 py-4">
                      <p className="text-xs font-medium text-slate-700">
                        {request.destination}
                      </p>

                      <p className="mt-1 text-[10px] text-slate-400">
                        {request.type}
                      </p>
                    </td>

                    <td className="px-3 py-4 text-xs text-slate-500">
                      {request.date}
                    </td>

                    {/* STATUS — PLAIN TEXT */}

                    <td className="px-3 py-4">
                      <span
                        className={`whitespace-nowrap text-xs font-semibold ${
                          statusStyles[request.status] || "text-slate-600"
                        }`}
                      >
                        {request.status}
                      </span>
                    </td>

                    <td className="py-4 pl-3 text-right">
                      <Link
                        to="/hostel-admin/requests"
                        className="text-xs font-semibold text-[#123C78] hover:underline"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* RECENT ACTIVITIES */}

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <SectionHeader
            title="Recent Activities"
            subtitle="Latest hostel updates"
          />

          <div className="space-y-5">
            {activities.map((activity, index) => {
              const Icon = activity.icon;

              return (
                <div key={index} className="flex gap-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      activity.color === "green"
                        ? "bg-green-50 text-green-700"
                        : "bg-blue-50 text-blue-700"
                    }`}
                  >
                    <Icon size={18} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-xs font-semibold text-slate-800">
                      {activity.title}
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {activity.description}
                    </p>

                    <p className="mt-2 text-[10px] text-slate-400">
                      {activity.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </section>

      {/* QUICK ACCESS */}

      <section>
        <SectionHeader
          title="Quick Access"
          subtitle="Frequently used hostel administration features"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Review Requests",
              description: "View all student applications",
              icon: ClipboardList,
              link: "/hostel-admin/requests",
            },
            {
              title: "Verify Parent OTP",
              description: "Complete parent verification",
              icon: ShieldCheck,
              link: "/hostel-admin/otp-verification",
            },
            {
              title: "Manage Students",
              description: "View hostel student records",
              icon: GraduationCap,
              link: "/hostel-admin/students",
            },
            {
              title: "QR Records",
              description: "View generated QR records",
              icon: QrCode,
              link: "/hostel-admin/qr-records",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                to={item.link}
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#123C78]">
                  <Icon size={19} />
                </div>

                <div className="min-w-0">
                  <h3 className="text-xs font-bold text-slate-800">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-[10px] text-slate-500">
                    {item.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

    </div>
  );
}

export default HostelAdminDashboard;
