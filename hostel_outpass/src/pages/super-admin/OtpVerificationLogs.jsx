
import React, { useEffect, useMemo, useState } from "react";
import {
  Search,
  Download,
  Eye,
  ShieldCheck,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  X,
  Filter,
  ChevronLeft,
  ChevronRight,
  User,
  Phone,
  FileText,
  KeyRound,
  CalendarDays,
  RefreshCcw,
} from "lucide-react";

const initialLogs = [
  {
    id: "OTP-2026-001",
    outpassId: "OP-2026-001",
    studentName: "Rahul Kumar",
    rollNumber: "23CSD101",
    parentName: "Ramesh Kumar",
    parentPhone: "9876543210",
    otpReference: "REF-81021",
    status: "Verified",
    attempts: 1,
    sentAt: "2026-12-01T09:30",
    verifiedAt: "2026-12-01T09:34",
    expiresAt: "2026-12-01T09:40",
    channel: "SMS",
    remarks: "OTP verified successfully",
  },
  {
    id: "OTP-2026-002",
    outpassId: "OP-2026-002",
    studentName: "Priya Sharma",
    rollNumber: "23CSD102",
    parentName: "Suresh Sharma",
    parentPhone: "9876543211",
    otpReference: "REF-81022",
    status: "Verified",
    attempts: 2,
    sentAt: "2026-12-01T08:15",
    verifiedAt: "2026-12-01T08:19",
    expiresAt: "2026-12-01T08:25",
    channel: "SMS",
    remarks: "Verified after second attempt",
  },
  {
    id: "OTP-2026-003",
    outpassId: "OP-2026-003",
    studentName: "Arjun Reddy",
    rollNumber: "23CSD103",
    parentName: "Venkat Reddy",
    parentPhone: "9876543212",
    otpReference: "REF-81023",
    status: "Pending",
    attempts: 0,
    sentAt: "2026-12-01T10:20",
    verifiedAt: "",
    expiresAt: "2026-12-01T10:30",
    channel: "SMS",
    remarks: "Waiting for parent verification",
  },
  {
    id: "OTP-2026-004",
    outpassId: "OP-2026-004",
    studentName: "Sneha Rao",
    rollNumber: "23CSD104",
    parentName: "Rao Kumar",
    parentPhone: "9876543213",
    otpReference: "REF-81024",
    status: "Expired",
    attempts: 0,
    sentAt: "2026-11-29T15:10",
    verifiedAt: "",
    expiresAt: "2026-11-29T15:20",
    channel: "SMS",
    remarks: "OTP validity period ended",
  },
  {
    id: "OTP-2026-005",
    outpassId: "OP-2026-005",
    studentName: "Kiran Kumar",
    rollNumber: "23CSD105",
    parentName: "Mohan Kumar",
    parentPhone: "9876543214",
    otpReference: "REF-81025",
    status: "Failed",
    attempts: 3,
    sentAt: "2026-12-01T08:00",
    verifiedAt: "",
    expiresAt: "2026-12-01T08:10",
    channel: "SMS",
    remarks: "Maximum verification attempts reached",
  },
  {
    id: "OTP-2026-006",
    outpassId: "OP-2026-006",
    studentName: "Divya Lakshmi",
    rollNumber: "23CSD106",
    parentName: "Ravi Kumar",
    parentPhone: "9876543215",
    otpReference: "REF-81026",
    status: "Verified",
    attempts: 1,
    sentAt: "2026-12-01T11:00",
    verifiedAt: "2026-12-01T11:02",
    expiresAt: "2026-12-01T11:10",
    channel: "SMS",
    remarks: "OTP verified successfully",
  },
  {
    id: "OTP-2026-007",
    outpassId: "OP-2026-007",
    studentName: "Sai Teja",
    rollNumber: "23CSD107",
    parentName: "Srinivas",
    parentPhone: "9876543216",
    otpReference: "REF-81027",
    status: "Verified",
    attempts: 1,
    sentAt: "2026-12-01T07:45",
    verifiedAt: "2026-12-01T07:47",
    expiresAt: "2026-12-01T07:55",
    channel: "SMS",
    remarks: "OTP verified successfully",
  },
];

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-[#123C78] focus:ring-4 focus:ring-blue-100";

const formatDateTime = (value) => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const statusStyles = {
  Verified: "bg-emerald-50 text-emerald-700 border-emerald-100",
  Pending: "bg-amber-50 text-amber-700 border-amber-100",
  Expired: "bg-slate-100 text-slate-600 border-slate-200",
  Failed: "bg-red-50 text-red-700 border-red-100",
};

const statusIcons = {
  Verified: CheckCircle2,
  Pending: Clock,
  Expired: AlertTriangle,
  Failed: XCircle,
};

function StatusBadge({ status }) {
  const Icon = statusIcons[status] || AlertTriangle;

  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${
        statusStyles[status] || statusStyles.Expired
      }`}
    >
      <Icon size={13} />
      {status}
    </span>
  );
}

function StatCard({ title, value, description, icon: Icon, color }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h3 className="mt-2 text-2xl font-bold text-slate-800">
            {value}
          </h3>

          <p className="mt-1 text-xs text-slate-400">
            {description}
          </p>
        </div>

        <div
          className={`rounded-xl p-3 transition-transform duration-300 group-hover:scale-110 ${color}`}
        >
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

function DetailItem({ label, value }) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-100 bg-white p-3.5">
      <p className="text-xs font-medium text-slate-400">{label}</p>
      <p className="mt-1.5 break-words text-sm font-semibold text-slate-700">
        {value || "—"}
      </p>
    </div>
  );
}

function OtpLogCard({ item, onView }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="break-all text-sm font-bold text-[#123C78]">
            {item.id}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Outpass: {item.outpassId}
          </p>
        </div>

        <StatusBadge status={item.status} />
      </div>

      <div className="my-4 h-px bg-slate-100" />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex min-w-0 items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-2.5 text-[#123C78]">
            <User size={17} />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-slate-400">Student</p>
            <p className="truncate text-sm font-semibold text-slate-700">
              {item.studentName}
            </p>
            <p className="text-xs text-slate-400">{item.rollNumber}</p>
          </div>
        </div>

        <div className="flex min-w-0 items-center gap-3">
          <div className="rounded-xl bg-violet-50 p-2.5 text-violet-600">
            <Phone size={17} />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-slate-400">Parent</p>
            <p className="truncate text-sm font-semibold text-slate-700">
              {item.parentName}
            </p>
            <p className="text-xs text-slate-400">{item.parentPhone}</p>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3">
        <div>
          <p className="text-xs text-slate-400">Sent At</p>
          <p className="mt-1 text-xs font-semibold text-slate-700">
            {formatDateTime(item.sentAt)}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-400">Attempts</p>
          <p className="mt-1 text-sm font-bold text-slate-700">
            {item.attempts} <span className="text-xs font-normal text-slate-400">/ 3</span>
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
          {item.channel}
        </span>

        <button
          onClick={() => onView(item)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#123C78] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#0d2f61] hover:shadow-md"
        >
          <Eye size={15} />
          View Details
        </button>
      </div>
    </div>
  );
}

export default function OtpVerificationLogs() {
  const [logs] = useState(initialLogs);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [channelFilter, setChannelFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [selectedLog, setSelectedLog] = useState(null);

  const total = logs.length;
  const verified = logs.filter((l) => l.status === "Verified").length;
  const pending = logs.filter((l) => l.status === "Pending").length;
  const expired = logs.filter((l) => l.status === "Expired").length;
  const failed = logs.filter((l) => l.status === "Failed").length;

  const filteredLogs = useMemo(() => {
    return logs.filter((item) => {
      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        item.id.toLowerCase().includes(searchText) ||
        item.outpassId.toLowerCase().includes(searchText) ||
        item.studentName.toLowerCase().includes(searchText) ||
        item.rollNumber.toLowerCase().includes(searchText) ||
        item.parentName.toLowerCase().includes(searchText) ||
        item.parentPhone.includes(searchText) ||
        item.otpReference.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const matchesChannel =
        channelFilter === "All" || item.channel === channelFilter;

      const matchesDate =
        !dateFilter || item.sentAt.slice(0, 10) === dateFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesChannel &&
        matchesDate
      );
    });
  }, [logs, search, statusFilter, channelFilter, dateFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredLogs.length / pageSize)
  );

  const safePage = Math.min(currentPage, totalPages);

  useEffect(() => {
    if (currentPage !== safePage) {
      setCurrentPage(safePage);
    }
  }, [currentPage, safePage]);

  const paginatedLogs = filteredLogs.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setChannelFilter("All");
    setDateFilter("");
    setCurrentPage(1);
  };

  const hasActiveFilters =
    search !== "" ||
    statusFilter !== "All" ||
    channelFilter !== "All" ||
    dateFilter !== "";

  const exportCSV = () => {
    const headers = [
      "Log ID",
      "Outpass ID",
      "Student Name",
      "Roll Number",
      "Parent Name",
      "Parent Phone",
      "OTP Reference",
      "Status",
      "Attempts",
      "Sent At",
      "Verified At",
      "Expires At",
      "Channel",
      "Remarks",
    ];

    const rows = filteredLogs.map((l) => [
      l.id,
      l.outpassId,
      l.studentName,
      l.rollNumber,
      l.parentName,
      l.parentPhone,
      l.otpReference,
      l.status,
      l.attempts,
      l.sentAt,
      l.verifiedAt,
      l.expiresAt,
      l.channel,
      l.remarks,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF", csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "otp-verification-logs.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  const openModal = (item) => {
    setSelectedLog(item);
  };

  const closeModal = () => {
    setSelectedLog(null);
  };

  const stats = [
    {
      title: "Total OTP Logs",
      value: total,
      description: "All recorded OTP events",
      icon: FileText,
      color: "bg-blue-50 text-blue-700",
    },
    {
      title: "Verified",
      value: verified,
      description: "Successfully verified",
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      title: "Pending",
      value: pending,
      description: "Awaiting verification",
      icon: Clock,
      color: "bg-amber-50 text-amber-700",
    },
    {
      title: "Expired",
      value: expired,
      description: "Validity period ended",
      icon: AlertTriangle,
      color: "bg-slate-100 text-slate-600",
    },
    {
      title: "Failed",
      value: failed,
      description: "Verification unsuccessful",
      icon: XCircle,
      color: "bg-red-50 text-red-700",
    },
  ];

  const verifiedPercent = total
    ? Math.round((verified / total) * 100)
    : 0;

  return (
    <div className="otp-logs-page min-h-full w-full min-w-0 bg-[#F5F7FB] p-3 sm:p-5 lg:p-7 xl:p-8">
      <div className="mx-auto max-w-[1600px] space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 sm:text-sm">
              <ShieldCheck size={16} className="text-[#123C78]" />
              <span>Super Admin</span>
              <span>/</span>
              <span className="text-[#123C78]">
                OTP Verification Logs
              </span>
            </div>

            <h1 className="mt-2 text-xl font-bold tracking-tight text-slate-800 sm:text-2xl lg:text-3xl">
              OTP Verification Logs
            </h1>

            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Monitor parent OTP delivery, verification attempts and verification status.
            </p>
          </div>

          <button
            onClick={exportCSV}
            disabled={filteredLogs.length === 0}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#123C78] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-900/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0d2f61] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            <Download size={18} />
            Export Logs
          </button>
        </div>

        {/* Demo Notice */}
        <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 px-4 py-4 text-sm text-blue-800">
          <ShieldCheck size={19} className="mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold">Demo Mode</p>
            <p className="mt-1 text-xs leading-5 text-blue-700 sm:text-sm">
              Demo records are displayed here. OTP values are not stored or shown.
              This page does not send SMS messages or perform live verification.
            </p>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>

        {/* Verification Summary */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-bold text-slate-800">
                Verification Summary
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Distribution of OTP verification outcomes in the demo records.
              </p>
            </div>

            <span className="w-fit rounded-full bg-emerald-50 px-3 py-1.5 text-sm font-bold text-emerald-700">
              {verifiedPercent}% verified
            </span>
          </div>

          <div className="flex h-3.5 overflow-hidden rounded-full bg-slate-100">
            {total > 0 && (
              <>
                <div
                  className="bg-emerald-500 transition-all duration-500"
                  style={{ width: `${(verified / total) * 100}%` }}
                />
                <div
                  className="bg-amber-400 transition-all duration-500"
                  style={{ width: `${(pending / total) * 100}%` }}
                />
                <div
                  className="bg-slate-400 transition-all duration-500"
                  style={{ width: `${(expired / total) * 100}%` }}
                />
                <div
                  className="bg-red-500 transition-all duration-500"
                  style={{ width: `${(failed / total) * 100}%` }}
                />
              </>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-xs font-medium text-slate-500">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              Verified ({verified})
            </span>

            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              Pending ({pending})
            </span>

            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
              Expired ({expired})
            </span>

            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
              Failed ({failed})
            </span>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div>
              <h2 className="flex items-center gap-2 font-bold text-slate-800">
                <Filter size={18} className="text-[#123C78]" />
                Search & Filters
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Find OTP records using student, parent or verification details.
              </p>
            </div>

            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="hidden items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-[#123C78] transition hover:bg-blue-50 sm:inline-flex"
              >
                <RefreshCcw size={14} />
                Reset
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <div className="relative min-w-0 xl:col-span-2">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search log ID, student, parent, phone..."
                className={`${inputClass} pl-10`}
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className={inputClass}
              aria-label="Filter by verification status"
            >
              <option value="All">All Verification Status</option>
              <option value="Verified">Verified</option>
              <option value="Pending">Pending</option>
              <option value="Expired">Expired</option>
              <option value="Failed">Failed</option>
            </select>

            <select
              value={channelFilter}
              onChange={(e) => {
                setChannelFilter(e.target.value);
                setCurrentPage(1);
              }}
              className={inputClass}
              aria-label="Filter by channel"
            >
              <option value="All">All Channels</option>
              <option value="SMS">SMS</option>
              <option value="Email">Email</option>
            </select>
          </div>

          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <label
                htmlFor="otp-sent-date"
                className="flex items-center gap-2 text-sm font-medium text-slate-500"
              >
                <CalendarDays size={16} />
                Sent Date:
              </label>

              <input
                id="otp-sent-date"
                type="date"
                value={dateFilter}
                onChange={(e) => {
                  setDateFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className={`${inputClass} sm:max-w-xs`}
              />
            </div>

            <button
              onClick={resetFilters}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-[#123C78] sm:hidden"
            >
              <RefreshCcw size={15} />
              Reset Filters
            </button>

            <p className="text-xs text-slate-400">
              {filteredLogs.length} matching record(s)
            </p>
          </div>
        </div>

        {/* OTP Records */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-2 border-b border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:px-5">
            <div>
              <h2 className="font-bold text-slate-800">
                OTP Verification Records
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Parent verification activity linked to student outpass requests.
              </p>
            </div>

            <span className="w-fit rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
              {filteredLogs.length} records found
            </span>
          </div>

          {/* Mobile and Tablet Cards */}
          <div className="grid grid-cols-1 gap-3 p-3 lg:hidden sm:p-4">
            {paginatedLogs.map((item) => (
              <OtpLogCard
                key={item.id}
                item={item}
                onView={openModal}
              />
            ))}

            {paginatedLogs.length === 0 && (
              <div className="px-4 py-12 text-center">
                <KeyRound
                  size={34}
                  className="mx-auto text-slate-300"
                />
                <h3 className="mt-3 font-bold text-slate-700">
                  No OTP logs found
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Try changing your search or filters.
                </p>

                {hasActiveFilters && (
                  <button
                    onClick={resetFilters}
                    className="mt-4 text-sm font-semibold text-[#123C78] hover:underline"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full min-w-[1050px] text-left">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">
                    Log / Outpass ID
                  </th>
                  <th className="px-5 py-4 font-semibold">Student</th>
                  <th className="px-5 py-4 font-semibold">
                    Parent Details
                  </th>
                  <th className="px-5 py-4 font-semibold">Sent At</th>
                  <th className="px-5 py-4 font-semibold">Attempts</th>
                  <th className="px-5 py-4 font-semibold">Channel</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-center font-semibold">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {paginatedLogs.map((item) => (
                  <tr
                    key={item.id}
                    className="transition-colors duration-200 hover:bg-blue-50/40"
                  >
                    <td className="px-5 py-4">
                      <p className="font-bold text-[#123C78]">
                        {item.id}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.outpassId}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-slate-700">
                        {item.studentName}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.rollNumber}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-slate-700">
                        {item.parentName}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.parentPhone}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm text-slate-700">
                        {formatDateTime(item.sentAt)}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <span className="font-semibold text-slate-700">
                        {item.attempts}
                      </span>
                      <span className="ml-1 text-xs text-slate-400">
                        / 3
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
                        {item.channel}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={item.status} />
                    </td>

                    <td className="px-5 py-4 text-center">
                      <button
                        onClick={() => openModal(item)}
                        title="View OTP Log"
                        aria-label={`View ${item.id} details`}
                        className="rounded-xl border border-slate-200 p-2.5 text-slate-500 transition-all hover:scale-105 hover:border-blue-200 hover:bg-blue-50 hover:text-[#123C78]"
                      >
                        <Eye size={17} />
                      </button>
                    </td>
                  </tr>
                ))}

                {paginatedLogs.length === 0 && (
                  <tr>
                    <td colSpan="8" className="px-5 py-14 text-center">
                      <KeyRound
                        size={34}
                        className="mx-auto text-slate-300"
                      />
                      <p className="mt-3 font-semibold text-slate-600">
                        No OTP logs found
                      </p>
                      <p className="mt-1 text-sm text-slate-400">
                        Try changing your search or filters.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col justify-between gap-4 border-t border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:px-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 sm:text-sm">
              <span>Rows per page:</span>

              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 outline-none focus:border-[#123C78]"
                aria-label="Rows per page"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
              </select>

              <span>
                Showing{" "}
                {filteredLogs.length === 0
                  ? 0
                  : (safePage - 1) * pageSize + 1}
                {" - "}
                {Math.min(safePage * pageSize, filteredLogs.length)}
                {" of "}
                {filteredLogs.length}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 sm:justify-end">
              <button
                disabled={safePage === 1}
                onClick={() =>
                  setCurrentPage((p) => Math.max(1, p - 1))
                }
                aria-label="Previous page"
                className="rounded-xl border border-slate-200 p-2.5 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={17} />
              </button>

              <span className="min-w-[100px] text-center text-sm font-medium text-slate-600">
                Page {safePage} of {totalPages}
              </span>

              <button
                disabled={safePage >= totalPages}
                onClick={() =>
                  setCurrentPage((p) =>
                    Math.min(totalPages, p + 1)
                  )
                }
                aria-label="Next page"
                className="rounded-xl border border-slate-200 p-2.5 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-slate-400">
          Hostel Outpass Management System · Super Admin OTP Verification Logs
        </p>
      </div>

      {/* OTP Details Modal */}
      {selectedLog && (
        <div
          className="otp-modal-overlay fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/55 p-3 backdrop-blur-sm sm:p-5"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              closeModal();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="otp-modal-title"
            className="otp-modal-panel my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-6">
              <div className="min-w-0">
                <h2
                  id="otp-modal-title"
                  className="text-lg font-bold text-slate-800"
                >
                  OTP Log Details
                </h2>
                <p className="mt-1 break-all text-xs text-slate-500">
                  {selectedLog.id}
                </p>
              </div>

              <button
                onClick={closeModal}
                aria-label="Close details"
                className="shrink-0 rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="max-h-[72vh] space-y-5 overflow-y-auto p-4 sm:p-6">

              {/* Status Overview */}
              <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-4">
                <div className="rounded-xl bg-white p-3 text-[#123C78] shadow-sm">
                  <ShieldCheck size={24} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="font-bold text-slate-800">
                    OTP Verification
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Outpass: {selectedLog.outpassId}
                  </p>
                </div>

                <StatusBadge status={selectedLog.status} />
              </div>

              {/* Student Information */}
              <section>
                <h3 className="mb-3 flex items-center gap-2 font-bold text-slate-800">
                  <User size={18} className="text-[#123C78]" />
                  Student Information
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <DetailItem
                    label="Student Name"
                    value={selectedLog.studentName}
                  />
                  <DetailItem
                    label="Roll Number"
                    value={selectedLog.rollNumber}
                  />
                  <DetailItem
                    label="Outpass ID"
                    value={selectedLog.outpassId}
                  />
                  <DetailItem
                    label="Log ID"
                    value={selectedLog.id}
                  />
                </div>
              </section>

              {/* Parent Information */}
              <section>
                <h3 className="mb-3 flex items-center gap-2 font-bold text-slate-800">
                  <Phone size={18} className="text-[#123C78]" />
                  Parent Information
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <DetailItem
                    label="Parent Name"
                    value={selectedLog.parentName}
                  />
                  <DetailItem
                    label="Parent Phone"
                    value={selectedLog.parentPhone}
                  />
                </div>
              </section>

              {/* Verification Information */}
              <section>
                <h3 className="mb-3 flex items-center gap-2 font-bold text-slate-800">
                  <KeyRound size={18} className="text-[#123C78]" />
                  Verification Information
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <DetailItem
                    label="OTP Reference"
                    value={selectedLog.otpReference}
                  />
                  <DetailItem
                    label="Verification Channel"
                    value={selectedLog.channel}
                  />
                  <DetailItem
                    label="Attempts"
                    value={`${selectedLog.attempts} / 3`}
                  />
                  <DetailItem
                    label="Sent At"
                    value={formatDateTime(selectedLog.sentAt)}
                  />
                  <DetailItem
                    label="Verified At"
                    value={formatDateTime(selectedLog.verifiedAt)}
                  />
                  <DetailItem
                    label="Expires At"
                    value={formatDateTime(selectedLog.expiresAt)}
                  />
                </div>

                <div className="mt-3">
                  <DetailItem
                    label="Remarks"
                    value={selectedLog.remarks}
                  />
                </div>
              </section>

              {/* Security Notice */}
              <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4">
                <div className="flex items-center gap-2 text-amber-800">
                  <ShieldCheck size={17} />
                  <p className="text-sm font-bold">
                    Security Notice
                  </p>
                </div>

                <p className="mt-2 text-xs leading-5 text-amber-700">
                  OTP values must never be stored in plain text or exposed in
                  administrative logs. Only verification references and
                  outcomes should be retained.
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="border-t border-slate-100 px-4 py-4 sm:px-6">
              <button
                onClick={closeModal}
                className="w-full rounded-xl bg-[#123C78] py-3 text-sm font-semibold text-white transition-all hover:bg-[#0d2f61] hover:shadow-lg"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Responsive Animations */}
      <style>{`
        .otp-logs-page {
          animation: otpPageEnter 0.35s ease-out;
        }

        .otp-modal-overlay {
          animation: otpOverlayEnter 0.2s ease-out;
        }

        .otp-modal-panel {
          animation: otpModalEnter 0.25s ease-out;
        }

        @keyframes otpPageEnter {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes otpOverlayEnter {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes otpModalEnter {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (max-width: 640px) {
          .otp-logs-page {
            padding: 12px;
          }
        }

        @media (min-width: 641px) and (max-width: 1023px) {
          .otp-logs-page {
            padding: 20px;
          }
        }

        @media (min-width: 1024px) {
          .otp-logs-page {
            padding: 28px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .otp-logs-page,
          .otp-modal-overlay,
          .otp-modal-panel {
            animation: none !important;
          }

          .otp-logs-page *,
          .otp-logs-page *::before,
          .otp-logs-page *::after {
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
}
