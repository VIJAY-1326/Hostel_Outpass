
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Users,
  ClipboardList,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  ArrowRight,
  Search,
  CalendarDays,
  DoorOpen,
  DoorClosed,
  KeyRound,
  QrCode,
  GraduationCap,
  Bell,
  Activity,
  ShieldCheck,
  RefreshCw,
  ChevronRight,
} from "lucide-react";

const initialRequests = [
  {
    id: "OP-2026-101",
    student: "Rahul Kumar",
    rollNo: "22CSD101",
    room: "A-204",
    reason: "Personal Work",
    destination: "Srikakulam",
    time: "10:30 AM",
    status: "Pending",
    priority: "Normal",
  },
  {
    id: "OP-2026-102",
    student: "Priya Sharma",
    rollNo: "22CSD115",
    room: "A-108",
    reason: "Medical",
    destination: "City Hospital",
    time: "11:00 AM",
    status: "OTP Verified",
    priority: "High",
  },
  {
    id: "OP-2026-103",
    student: "Arjun Reddy",
    rollNo: "23CSD022",
    room: "B-305",
    reason: "Family Function",
    destination: "Vizianagaram",
    time: "12:00 PM",
    status: "Pending",
    priority: "Normal",
  },
  {
    id: "OP-2026-104",
    student: "Sneha Rao",
    rollNo: "22CSD087",
    room: "A-112",
    reason: "Personal Work",
    destination: "Srikakulam",
    time: "01:30 PM",
    status: "Approved",
    priority: "Normal",
  },
];

const initialActivities = [
  {
    id: 1,
    title: "Parent OTP verified",
    description: "Priya Sharma - OP-2026-102",
    time: "10 minutes ago",
    type: "success",
  },
  {
    id: 2,
    title: "New outpass request",
    description: "Rahul Kumar submitted a request",
    time: "25 minutes ago",
    type: "info",
  },
  {
    id: 3,
    title: "Student returned",
    description: "Arjun Reddy - Room B-305",
    time: "45 minutes ago",
    type: "success",
  },
  {
    id: 4,
    title: "Late return alert",
    description: "One student has exceeded return time",
    time: "1 hour ago",
    type: "warning",
  },
];

const stats = [
  {
    title: "Total Students",
    value: "248",
    subtitle: "Assigned hostel students",
    icon: Users,
    color: "blue",
    link: "/caretaker/student-details",
  },
  {
    title: "Outpass Requests",
    value: "18",
    subtitle: "Requests to monitor",
    icon: ClipboardList,
    color: "violet",
    link: "/caretaker/outpass-requests",
  },
  {
    title: "Pending OTP",
    value: "06",
    subtitle: "Awaiting verification",
    icon: KeyRound,
    color: "amber",
    link: "/caretaker/otp-verification",
  },
  {
    title: "Late Returns",
    value: "03",
    subtitle: "Require attention",
    icon: AlertTriangle,
    color: "red",
    link: "/caretaker/late-return-monitoring",
  },
];

const colorStyles = {
  blue: {
    icon: "bg-blue-50 text-blue-600",
    number: "text-blue-700",
    bar: "bg-blue-500",
  },
  violet: {
    icon: "bg-violet-50 text-violet-600",
    number: "text-violet-700",
    bar: "bg-violet-500",
  },
  amber: {
    icon: "bg-amber-50 text-amber-600",
    number: "text-amber-700",
    bar: "bg-amber-500",
  },
  red: {
    icon: "bg-red-50 text-red-600",
    number: "text-red-700",
    bar: "bg-red-500",
  },
};

function SectionTitle({ title, subtitle, action, onAction }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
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

      {action && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#123C78] transition hover:gap-2"
        >
          {action}
          <ArrowRight size={14} />
        </button>
      )}
    </div>
  );
}

function StatCard({ item, navigate }) {
  const Icon = item.icon;
  const styles = colorStyles[item.color];

  return (
    <button
      type="button"
      onClick={() => navigate(item.link)}
      className="group rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500 sm:text-sm">
            {item.title}
          </p>
          <h3 className={`mt-3 text-2xl font-bold ${styles.number} sm:text-3xl`}>
            {item.value}
          </h3>
        </div>

        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${styles.icon} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
          <Icon size={21} />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <p className="text-[11px] text-slate-400">
          {item.subtitle}
        </p>
        <ArrowUpRight
          size={16}
          className="text-slate-300 transition group-hover:text-[#123C78]"
        />
      </div>
    </button>
  );
}

function CaretakerDashboard() {
  const navigate = useNavigate();

  const [requests] = useState(initialRequests);
  const [activities] = useState(initialActivities);
  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");

  const today = new Date();

  const formattedDate = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const matchesSearch =
        request.student.toLowerCase().includes(search.toLowerCase()) ||
        request.rollNo.toLowerCase().includes(search.toLowerCase()) ||
        request.id.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        selectedFilter === "All" ||
        request.status === selectedFilter;

      return matchesSearch && matchesFilter;
    });
  }, [requests, search, selectedFilter]);

  const activityColors = {
    success: "bg-emerald-50 text-emerald-600",
    info: "bg-blue-50 text-blue-600",
    warning: "bg-amber-50 text-amber-600",
  };

  return (
    <div className="min-h-screen space-y-6">

      {/* WELCOME HEADER */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#123C78] via-[#194C91] to-[#326CB2] p-5 text-white shadow-lg sm:p-7">
        <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-28 right-32 h-64 w-64 rounded-full border-[30px] border-white/5" />

        <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-semibold tracking-wide text-blue-100">
              <ShieldCheck size={13} />
              CARETAKER MANAGEMENT PORTAL
            </div>

            <h1 className="text-2xl font-bold sm:text-3xl">
              Welcome Back, Caretaker!
            </h1>

            <p className="mt-2 max-w-xl text-xs leading-6 text-blue-100 sm:text-sm">
              Monitor hostel activities, manage student outpass
              requests and keep track of student movements.
            </p>

            <div className="mt-4 flex items-center gap-2 text-xs text-blue-100">
              <CalendarDays size={15} />
              {formattedDate}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3 rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
              <Building2Icon />
            </div>
            <div>
              <p className="text-xs text-blue-100">Assigned Hostel</p>
              <p className="mt-1 font-bold">Boys Hostel - Block A</p>
              <p className="mt-1 text-[10px] text-blue-200">
                Caretaker ID: CT-2026-001
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard
            key={item.title}
            item={item}
            navigate={navigate}
          />
        ))}
      </div>

      {/* MOVEMENT OVERVIEW */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-slate-800">
                Student Movement
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Today's hostel movement
              </p>
            </div>
            <Activity size={19} className="text-[#416FB5]" />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-emerald-50 p-4">
              <DoorOpen size={20} className="text-emerald-600" />
              <p className="mt-3 text-2xl font-bold text-emerald-700">
                24
              </p>
              <p className="mt-1 text-xs text-emerald-700">
                Students Outside
              </p>
            </div>

            <div className="rounded-xl bg-blue-50 p-4">
              <DoorClosed size={20} className="text-blue-600" />
              <p className="mt-3 text-2xl font-bold text-blue-700">
                224
              </p>
              <p className="mt-1 text-xs text-blue-700">
                Students Inside
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between text-xs">
            <span className="text-slate-500">Total assigned students</span>
            <span className="font-bold text-slate-800">248</span>
          </div>

          <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full w-[90%] rounded-full bg-[#416FB5]" />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-slate-800">
                Request Status
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Outpass request overview
              </p>
            </div>
            <ClipboardList size={19} className="text-violet-600" />
          </div>

          <div className="mt-5 space-y-5">
            <StatusBar label="Pending" value={8} total={18} color="bg-amber-500" />
            <StatusBar label="OTP Verified" value={6} total={18} color="bg-blue-500" />
            <StatusBar label="Approved" value={4} total={18} color="bg-emerald-500" />
          </div>

          <button
            type="button"
            onClick={() => navigate("/caretaker/outpass-requests")}
            className="mt-6 flex w-full items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-xs font-semibold text-[#123C78] transition hover:bg-blue-50"
          >
            View all requests
            <ChevronRight size={16} />
          </button>
        </div>

        <div className="rounded-2xl border border-red-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-slate-800">
                Attention Required
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Important hostel alerts
              </p>
            </div>
            <AlertTriangle size={19} className="text-red-500" />
          </div>

          <div className="mt-5 space-y-3">
            <AlertItem
              icon={Clock}
              title="Late Return Alerts"
              value="03 students"
              color="red"
              onClick={() => navigate("/caretaker/late-return-monitoring")}
            />

            <AlertItem
              icon={KeyRound}
              title="OTP Pending"
              value="06 requests"
              color="amber"
              onClick={() => navigate("/caretaker/otp-verification")}
            />

            <AlertItem
              icon={ClipboardList}
              title="New Requests"
              value="08 requests"
              color="blue"
              onClick={() => navigate("/caretaker/outpass-requests")}
            />
          </div>
        </div>
      </div>

      {/* REQUESTS AND ACTIVITIES */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* RECENT REQUESTS */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm xl:col-span-2">
          <div className="border-b border-slate-100 p-5">
            <SectionTitle
              title="Recent Outpass Requests"
              subtitle="Monitor the latest student requests"
              action="View all"
              onAction={() => navigate("/caretaker/outpass-requests")}
            />

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search student, roll number or request ID..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-xs outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-medium text-slate-600 outline-none focus:border-blue-400"
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="OTP Verified">OTP Verified</option>
                <option value="Approved">Approved</option>
              </select>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {filteredRequests.length > 0 ? (
              filteredRequests.map((request) => (
                <div
                  key={request.id}
                  className="flex flex-col justify-between gap-3 p-4 transition hover:bg-slate-50 sm:flex-row sm:items-center sm:p-5"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#123C78]">
                      <GraduationCap size={20} />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-slate-800">
                        {request.student}
                      </p>
                      <p className="mt-1 text-[11px] text-slate-500">
                        {request.rollNo} · Room {request.room}
                      </p>
                      <p className="mt-1 text-[11px] text-slate-400">
                        {request.id} · {request.destination}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                    <div>
                      <p className="text-[10px] text-slate-400">
                        Departure
                      </p>
                      <p className="mt-1 text-xs font-semibold text-slate-700">
                        {request.time}
                      </p>
                    </div>

                    <span className={`rounded-full px-3 py-1.5 text-[10px] font-bold ${
                      request.status === "Approved"
                        ? "bg-emerald-50 text-emerald-700"
                        : request.status === "OTP Verified"
                        ? "bg-blue-50 text-blue-700"
                        : "bg-amber-50 text-amber-700"
                    }`}>
                      {request.status}
                    </span>

                    <button
                      type="button"
                      onClick={() => navigate("/caretaker/outpass-requests")}
                      className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-[#123C78]"
                      title="View requests"
                    >
                      <ArrowUpRight size={16} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-10 text-center">
                <Search size={25} className="mx-auto text-slate-300" />
                <p className="mt-3 text-sm font-semibold text-slate-600">
                  No matching requests found
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setSelectedFilter("All");
                  }}
                  className="mt-2 text-xs font-semibold text-[#123C78] hover:underline"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </div>

        {/* RECENT ACTIVITIES */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <SectionTitle
            title="Recent Activities"
            subtitle="Latest hostel updates"
          />

          <div className="mt-5 space-y-5">
            {activities.map((activity, index) => {
              const Icon =
                activity.type === "success"
                  ? CheckCircle2
                  : activity.type === "warning"
                  ? AlertTriangle
                  : Bell;

              return (
                <div key={activity.id} className="relative flex gap-3">
                  {index !== activities.length - 1 && (
                    <div className="absolute bottom-[-20px] left-4 top-9 w-px bg-slate-100" />
                  )}

                  <div className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${activityColors[activity.type]}`}>
                    <Icon size={17} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-slate-800">
                      {activity.title}
                    </p>
                    <p className="mt-1 text-[11px] leading-5 text-slate-500">
                      {activity.description}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      {activity.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => navigate("/caretaker/notifications")}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-xs font-semibold text-[#123C78] transition hover:bg-blue-50"
          >
            View Notifications
            <ArrowRight size={15} />
          </button>
        </div>
      </div>

      {/* QUICK ACTIONS */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <SectionTitle
          title="Quick Access"
          subtitle="Frequently used caretaker operations"
        />

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
          <QuickAction
            icon={ClipboardList}
            title="Outpass Requests"
            description="View requests"
            onClick={() => navigate("/caretaker/outpass-requests")}
          />

          <QuickAction
            icon={KeyRound}
            title="OTP Verification"
            description="Check OTP status"
            onClick={() => navigate("/caretaker/otp-verification")}
          />

          <QuickAction
            icon={GraduationCap}
            title="Student Details"
            description="View students"
            onClick={() => navigate("/caretaker/student-details")}
          />

          <QuickAction
            icon={QrCode}
            title="QR Code Status"
            description="Monitor QR passes"
            onClick={() => navigate("/caretaker/qr-code-status")}
          />

          <QuickAction
            icon={Activity}
            title="Gate Transactions"
            description="View movements"
            onClick={() => navigate("/caretaker/gate-transactions")}
          />
        </div>
      </div>

      {/* FOOTER NOTE */}
      <div className="flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50/70 p-4">
        <AlertTriangle size={17} className="mt-0.5 shrink-0 text-amber-600" />
        <div>
          <p className="text-xs font-bold text-amber-900">
            Dashboard information
          </p>
          <p className="mt-1 text-[11px] leading-5 text-amber-800">
            The displayed figures and activities are sample frontend data.
            Live hostel records, student movements and automatic alerts
            will be connected during backend integration.
          </p>
        </div>
      </div>
    </div>
  );
}

function Building2Icon() {
  return <DoorClosed size={22} />;
}

function StatusBar({ label, value, total, color }) {
  const percentage = (value / total) * 100;

  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-xs">
        <span className="font-medium text-slate-600">{label}</span>
        <span className="font-bold text-slate-800">
          {value}
          <span className="font-normal text-slate-400"> / {total}</span>
        </span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full ${color} transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

function AlertItem({ icon: Icon, title, value, color, onClick }) {
  const styles = {
    red: "bg-red-50 text-red-600",
    amber: "bg-amber-50 text-amber-600",
    blue: "bg-blue-50 text-blue-600",
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-xl border border-slate-100 p-3 text-left transition hover:border-slate-200 hover:bg-slate-50"
    >
      <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${styles[color]}`}>
        <Icon size={17} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-slate-700">
          {title}
        </p>
        <p className="mt-1 text-[10px] text-slate-400">
          {value}
        </p>
      </div>

      <ChevronRight size={16} className="text-slate-400" />
    </button>
  );
}

function QuickAction({ icon: Icon, title, description, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group rounded-xl border border-slate-200 p-4 text-left transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-blue-50/50 hover:shadow-md"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#123C78] transition-transform duration-300 group-hover:scale-110">
        <Icon size={20} />
      </div>

      <p className="mt-3 text-xs font-bold text-slate-800">
        {title}
      </p>

      <p className="mt-1 text-[10px] text-slate-400">
        {description}
      </p>
    </button>
  );
}

export default CaretakerDashboard;
