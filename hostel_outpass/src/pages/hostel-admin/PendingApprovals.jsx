
import React, { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Download,
  Eye,
  Check,
  X,
  Clock,
  Users,
  ClipboardList,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  CalendarDays,
  MapPin,
  Phone,
  User,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  AlertTriangle,
  XCircle,
  ArrowRight,
} from "lucide-react";

const initialApprovals = [
  {
    id: "OP-2026-001",
    student: "Arjun Kumar",
    rollNo: "22CS101",
    department: "Computer Science",
    year: "3rd Year",
    hostel: "Boys Hostel - A",
    room: "A-204",
    phone: "9876543210",
    parentPhone: "9876543211",
    type: "Home Visit",
    destination: "Visakhapatnam",
    reason: "Family function",
    fromDate: "2026-12-03",
    toDate: "2026-12-04",
    departure: "09:00 AM",
    returnTime: "06:00 PM",
    submitted: "2026-12-01",
    otpVerified: true,
    priority: "Normal",
  },
  {
    id: "OP-2026-002",
    student: "Priya Sharma",
    rollNo: "22CS115",
    department: "Data Science",
    year: "3rd Year",
    hostel: "Girls Hostel - A",
    room: "A-105",
    phone: "9876543212",
    parentPhone: "9876543213",
    type: "Personal Work",
    destination: "Srikakulam",
    reason: "Personal work at home",
    fromDate: "2026-12-03",
    toDate: "2026-12-03",
    departure: "10:00 AM",
    returnTime: "05:00 PM",
    submitted: "2026-12-01",
    otpVerified: false,
    priority: "High",
  },
  {
    id: "OP-2026-003",
    student: "Sneha Rao",
    rollNo: "22CS132",
    department: "Data Science",
    year: "3rd Year",
    hostel: "Girls Hostel - B",
    room: "B-210",
    phone: "9876543216",
    parentPhone: "9876543217",
    type: "Medical",
    destination: "City Hospital",
    reason: "Medical appointment",
    fromDate: "2026-12-02",
    toDate: "2026-12-02",
    departure: "11:00 AM",
    returnTime: "02:00 PM",
    submitted: "2026-12-01",
    otpVerified: true,
    priority: "Urgent",
  },
  {
    id: "OP-2026-004",
    student: "Meena Devi",
    rollNo: "22CS150",
    department: "Data Science",
    year: "2nd Year",
    hostel: "Girls Hostel - A",
    room: "A-301",
    phone: "9876543220",
    parentPhone: "9876543221",
    type: "Medical",
    destination: "Srikakulam Hospital",
    reason: "Medical checkup",
    fromDate: "2026-12-04",
    toDate: "2026-12-04",
    departure: "09:30 AM",
    returnTime: "01:30 PM",
    submitted: "2026-12-01",
    otpVerified: false,
    priority: "Urgent",
  },
  {
    id: "OP-2026-005",
    student: "Ananya Singh",
    rollNo: "22CS160",
    department: "Computer Science",
    year: "3rd Year",
    hostel: "Girls Hostel - B",
    room: "B-110",
    phone: "9876543222",
    parentPhone: "9876543223",
    type: "Home Visit",
    destination: "Visakhapatnam",
    reason: "Family emergency",
    fromDate: "2026-12-03",
    toDate: "2026-12-05",
    departure: "07:00 AM",
    returnTime: "08:00 PM",
    submitted: "2026-12-01",
    otpVerified: true,
    priority: "High",
  },
  {
    id: "OP-2026-006",
    student: "Rahul Reddy",
    rollNo: "22CS120",
    department: "Computer Science",
    year: "3rd Year",
    hostel: "Boys Hostel - B",
    room: "B-302",
    phone: "9876543214",
    parentPhone: "9876543215",
    type: "Personal Work",
    destination: "Rajam",
    reason: "Personal work",
    fromDate: "2026-12-05",
    toDate: "2026-12-05",
    departure: "08:00 AM",
    returnTime: "04:00 PM",
    submitted: "2026-12-01",
    otpVerified: true,
    priority: "Normal",
  },
];

const formatDate = (value) => {
  if (!value) return "—";

  return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

function OtpBadge({ verified }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
        verified
          ? "bg-emerald-50 text-emerald-700"
          : "bg-rose-50 text-rose-700"
      }`}
    >
      {verified ? <ShieldCheck size={13} /> : <AlertCircle size={13} />}
      {verified ? "Verified" : "Not verified"}
    </span>
  );
}

function PriorityBadge({ priority }) {
  const styles = {
    Normal: "bg-slate-100 text-slate-600",
    High: "bg-amber-50 text-amber-700",
    Urgent: "bg-rose-50 text-rose-700",
  };

  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${styles[priority] || styles.Normal}`}
    >
      {priority}
    </span>
  );
}

function StatCard({ title, value, description, icon: Icon, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    amber: "bg-amber-50 text-amber-600",
    emerald: "bg-emerald-50 text-emerald-600",
    rose: "bg-rose-50 text-rose-600",
  };

  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-3xl font-bold text-slate-900">{value}</h3>
          <p className="mt-1 text-xs text-slate-400">{description}</p>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${colors[color]}`}
        >
          <Icon size={23} />
        </div>
      </div>
    </div>
  );
}

function DetailItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 py-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
        <Icon size={17} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs text-slate-400">{label}</p>
        <p className="mt-1 break-words text-sm font-semibold text-slate-800">
          {value || "—"}
        </p>
      </div>
    </div>
  );
}

export default function PendingApprovals() {
  const [approvals, setApprovals] = useState(initialApprovals);
  const [search, setSearch] = useState("");
  const [hostelFilter, setHostelFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [otpFilter, setOtpFilter] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [rejectTarget, setRejectTarget] = useState(null);
  const [rejectReason, setRejectReason] = useState("");
  const [message, setMessage] = useState("");
  const [page, setPage] = useState(1);

  const pageSize = 5;

  const filteredApprovals = useMemo(() => {
    return approvals.filter((item) => {
      const query = search.toLowerCase();

      const matchesSearch =
        item.id.toLowerCase().includes(query) ||
        item.student.toLowerCase().includes(query) ||
        item.rollNo.toLowerCase().includes(query) ||
        item.destination.toLowerCase().includes(query);

      const matchesHostel =
        hostelFilter === "All" || item.hostel === hostelFilter;

      const matchesType = typeFilter === "All" || item.type === typeFilter;

      const matchesPriority =
        priorityFilter === "All" || item.priority === priorityFilter;

      const matchesOtp =
        otpFilter === "All" ||
        (otpFilter === "Verified" && item.otpVerified) ||
        (otpFilter === "Not Verified" && !item.otpVerified);

      return (
        matchesSearch &&
        matchesHostel &&
        matchesType &&
        matchesPriority &&
        matchesOtp
      );
    });
  }, [
    approvals,
    search,
    hostelFilter,
    typeFilter,
    priorityFilter,
    otpFilter,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredApprovals.length / pageSize)
  );

  const safePage = Math.min(page, totalPages);

  const paginatedApprovals = filteredApprovals.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const counts = {
    total: approvals.length,
    verified: approvals.filter((item) => item.otpVerified).length,
    unverified: approvals.filter((item) => !item.otpVerified).length,
    urgent: approvals.filter((item) => item.priority === "Urgent").length,
  };

  const resetFilters = () => {
    setSearch("");
    setHostelFilter("All");
    setTypeFilter("All");
    setPriorityFilter("All");
    setOtpFilter("All");
    setPage(1);
  };

  const showMessage = (text) => {
    setMessage(text);
    window.setTimeout(() => setMessage(""), 3000);
  };

  const updateApproval = (id, status, remarks = "") => {
    setApprovals((previous) =>
      previous.filter((item) => item.id !== id)
    );

    setSelectedRequest(null);
    setRejectTarget(null);
    setRejectReason("");

    showMessage(
      status === "Approved"
        ? "Outpass approved successfully."
        : "Outpass rejected successfully."
    );
  };

  const handleApprove = (item) => {
    if (!item.otpVerified) {
      showMessage(
        "Parent OTP verification is required before approval."
      );
      return;
    }

    updateApproval(item.id, "Approved", "Approved by Hostel Admin");
  };

  const handleReject = () => {
    if (!rejectTarget || !rejectReason.trim()) return;

    updateApproval(
      rejectTarget.id,
      "Rejected",
      rejectReason.trim()
    );
  };

  const exportCSV = () => {
    const headers = [
      "Request ID",
      "Student",
      "Roll Number",
      "Department",
      "Hostel",
      "Room",
      "Type",
      "Destination",
      "From Date",
      "To Date",
      "Parent OTP",
      "Priority",
    ];

    const rows = filteredApprovals.map((item) => [
      item.id,
      item.student,
      item.rollNo,
      item.department,
      item.hostel,
      item.room,
      item.type,
      item.destination,
      item.fromDate,
      item.toDate,
      item.otpVerified ? "Verified" : "Not Verified",
      item.priority,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = "hostel-pending-approvals.csv";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const activeFilterCount = [
    hostelFilter !== "All",
    typeFilter !== "All",
    priorityFilter !== "All",
    otpFilter !== "All",
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-[#f5f7fb] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-6">

        {/* HEADER */}

        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-blue-600">
              <ClipboardList size={15} />
              Outpass Management
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Pending Approvals
            </h1>

            <p className="mt-1.5 text-sm text-slate-500">
              Review applications and manage pending outpass approvals.
            </p>
          </div>

          <button
            type="button"
            onClick={exportCSV}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
          >
            <Download size={17} />
            Export CSV
          </button>
        </header>

        {/* DEMO NOTICE */}

        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3">
          <AlertCircle size={18} className="mt-0.5 shrink-0 text-blue-600" />
          <div>
            <p className="text-sm font-semibold text-blue-900">
              Approval workflow preview
            </p>
            <p className="mt-1 text-xs leading-5 text-blue-700">
              This page uses sample records. Approval and rejection update
              local component state only. Connect the backend for permanent
              records and real parent notifications.
            </p>
          </div>
        </div>

        {/* STATISTICS */}

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Pending Approvals"
            value={counts.total}
            icon={ClipboardList}
            color="blue"
            description="Awaiting admin review"
          />

          <StatCard
            title="OTP Verified"
            value={counts.verified}
            icon={CheckCircle2}
            color="emerald"
            description="Ready for review"
          />

          <StatCard
            title="OTP Not Verified"
            value={counts.unverified}
            icon={ShieldCheck}
            color="amber"
            description="Verification required"
          />

          <StatCard
            title="Urgent Requests"
            value={counts.urgent}
            icon={AlertTriangle}
            color="rose"
            description="Priority attention needed"
          />
        </section>

        {/* MESSAGE */}

        {message && (
          <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm font-medium text-blue-800">
            <AlertCircle size={17} />
            {message}
          </div>
        )}

        {/* APPROVAL WORKFLOW */}

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-bold text-slate-900">
            Approval Workflow
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Every request must complete these verification steps.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              {
                number: "01",
                title: "Student Request",
                description: "Review application details",
                icon: ClipboardList,
                color: "bg-blue-50 text-blue-600",
              },
              {
                number: "02",
                title: "Parent OTP",
                description: "Confirm parent verification",
                icon: ShieldCheck,
                color: "bg-amber-50 text-amber-600",
              },
              {
                number: "03",
                title: "Admin Approval",
                description: "Approve or reject request",
                icon: CheckCircle2,
                color: "bg-emerald-50 text-emerald-600",
              },
            ].map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 transition hover:border-blue-200 hover:bg-blue-50/50"
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${step.color}`}
                  >
                    <Icon size={21} />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold tracking-wider text-slate-400">
                      STEP {step.number}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-slate-800">
                      {step.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* FILTERS */}

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative min-w-0 flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Search request ID, student, roll number or destination..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                  showFilters || activeFilterCount
                    ? "border-blue-200 bg-blue-50 text-blue-700"
                    : "border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Filter size={17} />
                Filters
                {activeFilterCount > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] text-white">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={resetFilters}
                className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-500 transition hover:bg-slate-50"
              >
                <RotateCcw size={16} />
                Reset
              </button>
            </div>
          </div>

          {showFilters && (
            <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                {
                  label: "Hostel",
                  value: hostelFilter,
                  setter: setHostelFilter,
                  options: [
                    "Boys Hostel - A",
                    "Boys Hostel - B",
                    "Girls Hostel - A",
                    "Girls Hostel - B",
                  ],
                },
                {
                  label: "Outpass Type",
                  value: typeFilter,
                  setter: setTypeFilter,
                  options: ["Home Visit", "Personal Work", "Medical"],
                },
                {
                  label: "Priority",
                  value: priorityFilter,
                  setter: setPriorityFilter,
                  options: ["Normal", "High", "Urgent"],
                },
                {
                  label: "OTP Status",
                  value: otpFilter,
                  setter: setOtpFilter,
                  options: ["Verified", "Not Verified"],
                },
              ].map((filter) => (
                <div key={filter.label}>
                  <label className="mb-2 block text-xs font-semibold text-slate-500">
                    {filter.label}
                  </label>
                  <select
                    value={filter.value}
                    onChange={(event) => {
                      filter.setter(event.target.value);
                      setPage(1);
                    }}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
                  >
                    <option value="All">All</option>
                    {filter.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* APPROVAL LIST */}

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Requests Awaiting Approval
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Review each application before taking action.
              </p>
            </div>

            <span className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
              {filteredApprovals.length} Requests
            </span>
          </div>

          {/* DESKTOP TABLE */}

          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full min-w-[1100px] text-left">
              <thead className="bg-slate-50">
                <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <th className="px-5 py-4">Student</th>
                  <th className="px-5 py-4">Outpass Details</th>
                  <th className="px-5 py-4">Schedule</th>
                  <th className="px-5 py-4">OTP Status</th>
                  <th className="px-5 py-4">Priority</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {paginatedApprovals.map((item) => (
                  <tr
                    key={item.id}
                    className="transition-colors hover:bg-slate-50/80"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">
                          {item.student
                            .split(" ")
                            .map((part) => part[0])
                            .join("")
                            .slice(0, 2)}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-800">
                            {item.student}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {item.rollNo} · {item.hostel}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-slate-700">
                        {item.type}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.destination}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-blue-600">
                        {item.id}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-slate-700">
                        {formatDate(item.fromDate)}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Return: {formatDate(item.toDate)}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <OtpBadge verified={item.otpVerified} />
                    </td>

                    <td className="px-5 py-4">
                      <PriorityBadge priority={item.priority} />
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedRequest(item)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                          title="View details"
                        >
                          <Eye size={16} />
                        </button>

                        <button
                          type="button"
                          disabled={!item.otpVerified}
                          onClick={() => handleApprove(item)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 transition hover:bg-emerald-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                          title="Approve request"
                        >
                          <Check size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setRejectTarget(item);
                            setRejectReason("");
                          }}
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-50 text-rose-600 transition hover:bg-rose-600 hover:text-white"
                          title="Reject request"
                        >
                          <X size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* MOBILE / TABLET CARDS */}

          <div className="grid grid-cols-1 gap-3 p-4 lg:hidden">
            {paginatedApprovals.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-slate-200 p-4 transition-all duration-300 hover:border-blue-200 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">
                      {item.student
                        .split(" ")
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-slate-800">
                        {item.student}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.rollNo}
                      </p>
                    </div>
                  </div>

                  <PriorityBadge priority={item.priority} />
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 border-y border-slate-100 py-3">
                  <div>
                    <p className="text-[11px] text-slate-400">Request ID</p>
                    <p className="mt-1 text-xs font-semibold text-blue-700">
                      {item.id}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-400">Outpass Type</p>
                    <p className="mt-1 text-xs font-semibold text-slate-700">
                      {item.type}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-400">Destination</p>
                    <p className="mt-1 text-xs font-semibold text-slate-700">
                      {item.destination}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-400">Departure</p>
                    <p className="mt-1 text-xs font-semibold text-slate-700">
                      {formatDate(item.fromDate)}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <OtpBadge verified={item.otpVerified} />

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedRequest(item)}
                      className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
                    >
                      <Eye size={14} /> View
                    </button>

                    <button
                      type="button"
                      disabled={!item.otpVerified}
                      onClick={() => handleApprove(item)}
                      className="flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Check size={14} /> Approve
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setRejectTarget(item);
                        setRejectReason("");
                      }}
                      className="flex items-center gap-1 rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-600 hover:text-white"
                    >
                      <X size={14} /> Reject
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* EMPTY STATE */}

          {paginatedApprovals.length === 0 && (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <ClipboardList size={27} />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-800">
                No pending approvals found
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Try changing your search or filters.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-800"
              >
                Clear all filters
              </button>
            </div>
          )}

          {/* PAGINATION */}

          {filteredApprovals.length > 0 && (
            <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-xs text-slate-500">
                Showing{" "}
                <strong className="text-slate-800">
                  {(safePage - 1) * pageSize + 1}
                </strong>{" "}
                to{" "}
                <strong className="text-slate-800">
                  {Math.min(safePage * pageSize, filteredApprovals.length)}
                </strong>{" "}
                of{" "}
                <strong className="text-slate-800">
                  {filteredApprovals.length}
                </strong>{" "}
                requests
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage === 1}
                  onClick={() =>
                    setPage((previous) => Math.max(1, previous - 1))
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Previous page"
                >
                  <ChevronLeft size={17} />
                </button>

                <span className="px-2 text-sm font-semibold text-slate-700">
                  {safePage} / {totalPages}
                </span>

                <button
                  type="button"
                  disabled={safePage === totalPages}
                  onClick={() =>
                    setPage((previous) =>
                      Math.min(totalPages, previous + 1)
                    )
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Next page"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          )}
        </section>

        <footer className="border-t border-slate-200 pt-5 text-center text-xs text-slate-400">
          Hostel Outpass Management System · Pending Approvals
        </footer>
      </div>

      {/* DETAILS MODAL */}

      {selectedRequest && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm sm:p-5"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedRequest(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="approval-modal-title"
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                  Approval Details
                </p>
                <h2
                  id="approval-modal-title"
                  className="mt-1 text-lg font-bold text-slate-900"
                >
                  {selectedRequest.id}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedRequest(null)}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600"
                aria-label="Close details"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-4">
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    {selectedRequest.student}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {selectedRequest.rollNo} · {selectedRequest.department}
                  </p>
                </div>
                <PriorityBadge priority={selectedRequest.priority} />
              </div>

              <section>
                <h3 className="mb-2 text-sm font-bold text-slate-800">
                  Student Information
                </h3>
                <div className="grid grid-cols-1 gap-x-6 divide-y divide-slate-100 sm:grid-cols-2 sm:divide-y-0">
                  <DetailItem
                    icon={User}
                    label="Student"
                    value={selectedRequest.student}
                  />
                  <DetailItem
                    icon={ClipboardList}
                    label="Roll Number"
                    value={selectedRequest.rollNo}
                  />
                  <DetailItem
                    icon={MapPin}
                    label="Hostel / Room"
                    value={`${selectedRequest.hostel} · ${selectedRequest.room}`}
                  />
                  <DetailItem
                    icon={Phone}
                    label="Student Phone"
                    value={selectedRequest.phone}
                  />
                  <DetailItem
                    icon={Phone}
                    label="Parent Phone"
                    value={selectedRequest.parentPhone}
                  />
                </div>
              </section>

              <section className="border-t border-slate-100 pt-4">
                <h3 className="mb-2 text-sm font-bold text-slate-800">
                  Outpass Details
                </h3>
                <div className="grid grid-cols-1 gap-x-6 divide-y divide-slate-100 sm:grid-cols-2 sm:divide-y-0">
                  <DetailItem
                    icon={ClipboardList}
                    label="Outpass Type"
                    value={selectedRequest.type}
                  />
                  <DetailItem
                    icon={MapPin}
                    label="Destination"
                    value={selectedRequest.destination}
                  />
                  <DetailItem
                    icon={CalendarDays}
                    label="Departure Date"
                    value={formatDate(selectedRequest.fromDate)}
                  />
                  <DetailItem
                    icon={CalendarDays}
                    label="Return Date"
                    value={formatDate(selectedRequest.toDate)}
                  />
                  <DetailItem
                    icon={Clock}
                    label="Departure Time"
                    value={selectedRequest.departure}
                  />
                  <DetailItem
                    icon={Clock}
                    label="Expected Return"
                    value={selectedRequest.returnTime}
                  />
                </div>

                <div className="mt-3 rounded-xl bg-slate-50 p-4">
                  <p className="text-xs font-semibold text-slate-500">
                    Reason
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    {selectedRequest.reason}
                  </p>
                </div>
              </section>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 p-4">
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    Parent OTP Verification
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    OTP must be verified before approval.
                  </p>
                </div>
                <OtpBadge verified={selectedRequest.otpVerified} />
              </div>

              {!selectedRequest.otpVerified && (
                <div className="rounded-xl border border-rose-100 bg-rose-50 p-3 text-xs leading-5 text-rose-700">
                  This request cannot be approved until parent OTP
                  verification is completed.
                </div>
              )}

              <div className="flex flex-col gap-2 border-t border-slate-100 pt-4 sm:flex-row">
                <button
                  type="button"
                  disabled={!selectedRequest.otpVerified}
                  onClick={() => handleApprove(selectedRequest)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Check size={17} />
                  Approve Request
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setRejectTarget(selectedRequest);
                    setRejectReason("");
                  }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700 transition hover:bg-rose-600 hover:text-white"
                >
                  <X size={17} />
                  Reject Request
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* REJECTION MODAL */}

      {rejectTarget && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setRejectTarget(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="reject-modal-title"
            className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
              <XCircle size={23} />
            </div>

            <h2
              id="reject-modal-title"
              className="mt-4 text-lg font-bold text-slate-900"
            >
              Reject Outpass?
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Enter a reason for rejecting {rejectTarget.student}'s request.
            </p>

            <div className="mt-4">
              <label
                htmlFor="reject-reason"
                className="mb-2 block text-xs font-semibold text-slate-600"
              >
                Rejection Reason <span className="text-rose-500">*</span>
              </label>

              <textarea
                id="reject-reason"
                rows={4}
                value={rejectReason}
                onChange={(event) => setRejectReason(event.target.value)}
                placeholder="Enter reason..."
                className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-rose-400 focus:ring-4 focus:ring-rose-500/10"
              />
            </div>

            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row">
              <button
                type="button"
                onClick={() => setRejectTarget(null)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={!rejectReason.trim()}
                onClick={handleReject}
                className="flex-1 rounded-xl bg-rose-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
