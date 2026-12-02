
import React, { useEffect, useMemo, useState } from "react";
import {
  Search,
  Download,
  Eye,
  CheckCircle2,
  XCircle,
  Clock,
  FileText,
  CalendarDays,
  MapPin,
  User,
  Phone,
  QrCode,
  X,
  Filter,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  AlertCircle,
  RefreshCcw,
  Building2,
  GraduationCap,
  ClipboardCheck,
} from "lucide-react";

const initialOutpasses = [
  {
    id: "OP-2026-001",
    studentName: "Rahul Kumar",
    rollNumber: "23CSD101",
    department: "CSD",
    year: "3rd Year",
    hostel: "Boys Block A",
    room: "A-204",
    type: "Home Visit",
    reason: "Visiting family for a personal occasion.",
    destination: "Visakhapatnam",
    departure: "2026-12-02T09:00",
    returnTime: "2026-12-02T18:00",
    parentName: "Ramesh Kumar",
    parentPhone: "9876543210",
    otpStatus: "Verified",
    status: "Pending",
    appliedAt: "2026-12-01T09:30",
    approvedBy: "",
    qrCode: "",
  },
  {
    id: "OP-2026-002",
    studentName: "Priya Sharma",
    rollNumber: "23CSD102",
    department: "CSD",
    year: "3rd Year",
    hostel: "Girls Block C",
    room: "C-105",
    type: "Medical",
    reason: "Hospital appointment for a medical checkup.",
    destination: "Srikakulam",
    departure: "2026-12-02T10:00",
    returnTime: "2026-12-02T16:00",
    parentName: "Suresh Sharma",
    parentPhone: "9876543211",
    otpStatus: "Verified",
    status: "Approved",
    appliedAt: "2026-12-01T08:15",
    approvedBy: "Hostel Admin",
    qrCode: "QR-OP-002",
  },
  {
    id: "OP-2026-003",
    studentName: "Arjun Reddy",
    rollNumber: "23CSD103",
    department: "CSD",
    year: "3rd Year",
    hostel: "Boys Block B",
    room: "B-302",
    type: "Personal",
    reason: "Need to visit a nearby bank.",
    destination: "Tekkali",
    departure: "2026-12-02T11:00",
    returnTime: "2026-12-02T14:00",
    parentName: "Venkat Reddy",
    parentPhone: "9876543212",
    otpStatus: "Pending",
    status: "Pending",
    appliedAt: "2026-12-01T10:20",
    approvedBy: "",
    qrCode: "",
  },
  {
    id: "OP-2026-004",
    studentName: "Sneha Rao",
    rollNumber: "23CSD104",
    department: "CSD",
    year: "3rd Year",
    hostel: "Girls Block C",
    room: "C-210",
    type: "Home Visit",
    reason: "Family function at home.",
    destination: "Vizianagaram",
    departure: "2026-11-30T08:00",
    returnTime: "2026-11-30T20:00",
    parentName: "Rao Kumar",
    parentPhone: "9876543213",
    otpStatus: "Verified",
    status: "Rejected",
    appliedAt: "2026-11-29T15:10",
    approvedBy: "Hostel Admin",
    qrCode: "",
  },
  {
    id: "OP-2026-005",
    studentName: "Kiran Kumar",
    rollNumber: "23CSD105",
    department: "CSD",
    year: "3rd Year",
    hostel: "Boys Block A",
    room: "A-110",
    type: "Emergency",
    reason: "Urgent family emergency.",
    destination: "Palasa",
    departure: "2026-12-01T12:00",
    returnTime: "2026-12-01T19:00",
    parentName: "Mohan Kumar",
    parentPhone: "9876543214",
    otpStatus: "Verified",
    status: "Completed",
    appliedAt: "2026-12-01T08:00",
    approvedBy: "Caretaker",
    qrCode: "QR-OP-005",
  },
  {
    id: "OP-2026-006",
    studentName: "Divya Lakshmi",
    rollNumber: "23CSD106",
    department: "CSD",
    year: "3rd Year",
    hostel: "Girls Block C",
    room: "C-115",
    type: "Personal",
    reason: "Personal work outside campus.",
    destination: "Srikakulam",
    departure: "2026-12-03T09:00",
    returnTime: "2026-12-03T17:00",
    parentName: "Ravi Kumar",
    parentPhone: "9876543215",
    otpStatus: "Verified",
    status: "Pending",
    appliedAt: "2026-12-01T11:00",
    approvedBy: "",
    qrCode: "",
  },
  {
    id: "OP-2026-007",
    studentName: "Sai Teja",
    rollNumber: "23CSD107",
    department: "CSD",
    year: "3rd Year",
    hostel: "Boys Block B",
    room: "B-105",
    type: "Medical",
    reason: "Dental appointment.",
    destination: "Narasannapeta",
    departure: "2026-12-02T08:30",
    returnTime: "2026-12-02T13:00",
    parentName: "Srinivas",
    parentPhone: "9876543216",
    otpStatus: "Verified",
    status: "Approved",
    appliedAt: "2026-12-01T07:45",
    approvedBy: "Hostel Admin",
    qrCode: "QR-OP-007",
  },
];

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-[#123C78] focus:ring-4 focus:ring-blue-100";

const formatDate = (value) => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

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

const formatTime = (value) => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const statusStyles = {
  Pending: "bg-amber-50 text-amber-700 border-amber-100",
  Approved: "bg-emerald-50 text-emerald-700 border-emerald-100",
  Rejected: "bg-red-50 text-red-700 border-red-100",
  Completed: "bg-blue-50 text-blue-700 border-blue-100",
};

const statusIcons = {
  Pending: Clock,
  Approved: CheckCircle2,
  Rejected: XCircle,
  Completed: ShieldCheck,
};

function StatusBadge({ status }) {
  const Icon = statusIcons[status] || Clock;

  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${
        statusStyles[status] || statusStyles.Pending
      }`}
    >
      <Icon size={13} />
      {status}
    </span>
  );
}

function OtpBadge({ status }) {
  const verified = status === "Verified";

  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
        verified
          ? "bg-emerald-50 text-emerald-700"
          : "bg-amber-50 text-amber-700"
      }`}
    >
      {verified ? <CheckCircle2 size={13} /> : <Clock size={13} />}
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

function OutpassCard({ item, onView, onApprove, onReject }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="break-all text-sm font-bold text-[#123C78]">
            {item.id}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Applied: {formatDateTime(item.appliedAt)}
          </p>
        </div>

        <StatusBadge status={item.status} />
      </div>

      <div className="my-4 h-px bg-slate-100" />

      <div className="flex items-start gap-3">
        <div className="rounded-xl bg-blue-50 p-2.5 text-[#123C78]">
          <User size={19} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-slate-800">
            {item.studentName}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {item.rollNumber} · {item.department} · {item.year}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {item.hostel} · Room {item.room}
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-xs text-slate-400">Outpass Type</p>
          <p className="mt-1 text-sm font-semibold text-slate-700">
            {item.type}
          </p>
        </div>

        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-xs text-slate-400">Destination</p>
          <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-slate-700">
            <MapPin size={13} className="shrink-0 text-slate-400" />
            <span className="truncate">{item.destination}</span>
          </p>
        </div>

        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-xs text-slate-400">Departure</p>
          <p className="mt-1 text-sm font-semibold text-slate-700">
            {formatDate(item.departure)}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {formatTime(item.departure)}
          </p>
        </div>

        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-xs text-slate-400">Expected Return</p>
          <p className="mt-1 text-sm font-semibold text-slate-700">
            {formatDate(item.returnTime)}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {formatTime(item.returnTime)}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="mb-1 text-xs text-slate-400">Parent OTP</p>
          <OtpBadge status={item.otpStatus} />
        </div>

        <button
          onClick={() => onView(item)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#123C78] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#0d2f61] hover:shadow-md"
        >
          <Eye size={15} />
          View Details
        </button>
      </div>

      {item.status === "Pending" && (
        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4">
          <button
            onClick={() => onApprove(item)}
            className="flex items-center justify-center gap-2 rounded-xl bg-emerald-50 px-3 py-2.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100"
          >
            <CheckCircle2 size={15} />
            Approve
          </button>

          <button
            onClick={() => onReject(item)}
            className="flex items-center justify-center gap-2 rounded-xl bg-red-50 px-3 py-2.5 text-xs font-semibold text-red-600 transition hover:bg-red-100"
          >
            <XCircle size={15} />
            Reject
          </button>
        </div>
      )}
    </div>
  );
}

export default function Outpass() {
  const [outpasses, setOutpasses] = useState(initialOutpasses);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [otpFilter, setOtpFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const [modal, setModal] = useState("");
  const [selectedOutpass, setSelectedOutpass] = useState(null);
  const [rejectionReason, setRejectionReason] = useState("");
  const [actionError, setActionError] = useState("");

  const total = outpasses.length;
  const pending = outpasses.filter((o) => o.status === "Pending").length;
  const approved = outpasses.filter((o) => o.status === "Approved").length;
  const rejected = outpasses.filter((o) => o.status === "Rejected").length;
  const completed = outpasses.filter((o) => o.status === "Completed").length;

  const filteredOutpasses = useMemo(() => {
    return outpasses.filter((item) => {
      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        item.id.toLowerCase().includes(searchText) ||
        item.studentName.toLowerCase().includes(searchText) ||
        item.rollNumber.toLowerCase().includes(searchText) ||
        item.hostel.toLowerCase().includes(searchText) ||
        item.destination.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const matchesType =
        typeFilter === "All" || item.type === typeFilter;

      const matchesOtp =
        otpFilter === "All" || item.otpStatus === otpFilter;

      const matchesDate =
        !dateFilter || item.departure.slice(0, 10) === dateFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesType &&
        matchesOtp &&
        matchesDate
      );
    });
  }, [outpasses, search, statusFilter, typeFilter, otpFilter, dateFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredOutpasses.length / pageSize)
  );

  const safePage = Math.min(currentPage, totalPages);

  useEffect(() => {
    if (currentPage !== safePage) {
      setCurrentPage(safePage);
    }
  }, [currentPage, safePage]);

  const paginatedOutpasses = filteredOutpasses.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const hasActiveFilters =
    search !== "" ||
    statusFilter !== "All" ||
    typeFilter !== "All" ||
    otpFilter !== "All" ||
    dateFilter !== "";

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setTypeFilter("All");
    setOtpFilter("All");
    setDateFilter("");
    setCurrentPage(1);
  };

  const openDetails = (item) => {
    setSelectedOutpass(item);
    setModal("view");
  };

  const openReject = (item) => {
    setSelectedOutpass(item);
    setRejectionReason("");
    setActionError("");
    setModal("reject");
  };

  const approveOutpass = (item) => {
    if (item.otpStatus !== "Verified") {
      setSelectedOutpass(item);
      setActionError(
        "Parent OTP must be verified before approval."
      );
      setModal("approval-error");
      return;
    }

    setOutpasses((prev) =>
      prev.map((o) =>
        o.id === item.id
          ? {
              ...o,
              status: "Approved",
              approvedBy: "Super Admin",
              qrCode: `QR-${item.id}`,
            }
          : o
      )
    );

    setModal("");
    setSelectedOutpass(null);
  };

  const rejectOutpass = (e) => {
    e.preventDefault();

    if (!rejectionReason.trim()) {
      setActionError("Please enter a rejection reason.");
      return;
    }

    setOutpasses((prev) =>
      prev.map((o) =>
        o.id === selectedOutpass.id
          ? {
              ...o,
              status: "Rejected",
              approvedBy: "Super Admin",
              rejectionReason: rejectionReason.trim(),
            }
          : o
      )
    );

    setModal("");
    setSelectedOutpass(null);
    setRejectionReason("");
    setActionError("");
  };

  const exportCSV = () => {
    const headers = [
      "Outpass ID",
      "Student Name",
      "Roll Number",
      "Department",
      "Year",
      "Hostel",
      "Room",
      "Type",
      "Reason",
      "Destination",
      "Departure",
      "Return",
      "Parent Name",
      "Parent Phone",
      "OTP Status",
      "Status",
      "Approved By",
      "QR Code",
      "Rejection Reason",
    ];

    const rows = filteredOutpasses.map((o) => [
      o.id,
      o.studentName,
      o.rollNumber,
      o.department,
      o.year,
      o.hostel,
      o.room,
      o.type,
      o.reason,
      o.destination,
      o.departure,
      o.returnTime,
      o.parentName,
      o.parentPhone,
      o.otpStatus,
      o.status,
      o.approvedBy,
      o.qrCode,
      o.rejectionReason || "",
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
    link.download = "all-outpasses.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  const closeModal = () => {
    setModal("");
    setSelectedOutpass(null);
    setActionError("");
    setRejectionReason("");
  };

  const stats = [
    {
      title: "Total Outpasses",
      value: total,
      description: "All recorded requests",
      icon: FileText,
      color: "bg-blue-50 text-blue-700",
    },
    {
      title: "Pending",
      value: pending,
      description: "Awaiting action",
      icon: Clock,
      color: "bg-amber-50 text-amber-700",
    },
    {
      title: "Approved",
      value: approved,
      description: "Approved requests",
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      title: "Rejected",
      value: rejected,
      description: "Rejected requests",
      icon: XCircle,
      color: "bg-red-50 text-red-700",
    },
    {
      title: "Completed",
      value: completed,
      description: "Returned to hostel",
      icon: ShieldCheck,
      color: "bg-indigo-50 text-indigo-700",
    },
  ];

  const workflowSteps = [
    {
      title: "Request Submitted",
      description: "Student applies for an outpass.",
      icon: FileText,
      color: "bg-blue-50 text-blue-700",
    },
    {
      title: "Parent OTP",
      description: "Parent verification is required.",
      icon: ShieldCheck,
      color: "bg-amber-50 text-amber-700",
    },
    {
      title: "Approval",
      description: "Authorized staff reviews the request.",
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      title: "Gate Verification",
      description: "QR is checked at exit and entry.",
      icon: QrCode,
      color: "bg-indigo-50 text-indigo-700",
    },
  ];

  return (
    <div className="outpass-page min-h-full w-full min-w-0 bg-[#F5F7FB] p-3 sm:p-5 lg:p-7 xl:p-8">
      <div className="mx-auto max-w-[1600px] space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 sm:text-sm">
              <FileText size={16} className="text-[#123C78]" />
              <span>Super Admin</span>
              <span>/</span>
              <span className="text-[#123C78]">All Outpasses</span>
            </div>

            <h1 className="mt-2 text-xl font-bold tracking-tight text-slate-800 sm:text-2xl lg:text-3xl">
              All Outpass Management
            </h1>

            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Monitor and manage student outpass requests across all hostels.
            </p>
          </div>

          <button
            onClick={exportCSV}
            disabled={filteredOutpasses.length === 0}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#123C78] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-900/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0d2f61] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            <Download size={18} />
            Export Report
          </button>
        </div>

        {/* Demo Notice */}
        <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 px-4 py-4 text-sm text-blue-800">
          <ShieldCheck size={19} className="mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold">Demo Mode</p>
            <p className="mt-1 text-xs leading-5 text-blue-700 sm:text-sm">
              This page uses demo records. Approval and rejection actions update
              only the current page state and do not send notifications or generate
              real QR codes.
            </p>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>

        {/* Workflow Overview */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-4">
            <h2 className="font-bold text-slate-800">
              Outpass Workflow Overview
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Understand the main stages of the outpass process.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {workflowSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.title}
                  className="group flex items-start gap-3 rounded-xl border border-slate-100 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-100 hover:bg-blue-50/30 hover:shadow-sm"
                >
                  <div
                    className={`shrink-0 rounded-xl p-3 transition-transform duration-300 group-hover:scale-110 ${step.color}`}
                  >
                    <Icon size={20} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-400">
                      STEP 0{index + 1}
                    </p>
                    <p className="mt-1 text-sm font-bold text-slate-800">
                      {step.title}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Search and Filters */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h2 className="flex items-center gap-2 font-bold text-slate-800">
                <Filter size={18} className="text-[#123C78]" />
                Search & Filters
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Find outpass requests using student and application details.
              </p>
            </div>

            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="hidden items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-[#123C78] transition hover:bg-blue-50 sm:inline-flex"
              >
                <RefreshCcw size={14} />
                Reset Filters
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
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
                placeholder="Search ID, student, roll number..."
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
              aria-label="Filter by status"
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
              <option value="Completed">Completed</option>
            </select>

            <select
              value={typeFilter}
              onChange={(e) => {
                setTypeFilter(e.target.value);
                setCurrentPage(1);
              }}
              className={inputClass}
              aria-label="Filter by outpass type"
            >
              <option value="All">All Types</option>
              <option value="Home Visit">Home Visit</option>
              <option value="Medical">Medical</option>
              <option value="Personal">Personal</option>
              <option value="Emergency">Emergency</option>
            </select>

            <select
              value={otpFilter}
              onChange={(e) => {
                setOtpFilter(e.target.value);
                setCurrentPage(1);
              }}
              className={inputClass}
              aria-label="Filter by OTP status"
            >
              <option value="All">All OTP Status</option>
              <option value="Verified">Verified</option>
              <option value="Pending">Pending</option>
            </select>
          </div>

          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <label
                htmlFor="outpass-departure-date"
                className="flex items-center gap-2 text-sm font-medium text-slate-500"
              >
                <CalendarDays size={16} />
                Departure Date:
              </label>

              <input
                id="outpass-departure-date"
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
              {filteredOutpasses.length} matching record(s)
            </p>
          </div>
        </div>

        {/* Outpass Records */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-2 border-b border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:px-5">
            <div>
              <h2 className="font-bold text-slate-800">
                Outpass Records
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Complete list of student outpass applications.
              </p>
            </div>

            <span className="w-fit rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
              {filteredOutpasses.length} records found
            </span>
          </div>

          {/* Mobile and Tablet Cards */}
          <div className="grid grid-cols-1 gap-3 p-3 lg:hidden sm:p-4">
            {paginatedOutpasses.map((item) => (
              <OutpassCard
                key={item.id}
                item={item}
                onView={openDetails}
                onApprove={approveOutpass}
                onReject={openReject}
              />
            ))}

            {paginatedOutpasses.length === 0 && (
              <div className="px-4 py-12 text-center">
                <FileText
                  size={34}
                  className="mx-auto text-slate-300"
                />
                <h3 className="mt-3 font-bold text-slate-700">
                  No outpass records found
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
            <table className="w-full min-w-[1150px] text-left">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">
                    Outpass / Student
                  </th>
                  <th className="px-5 py-4 font-semibold">Hostel</th>
                  <th className="px-5 py-4 font-semibold">Outpass Type</th>
                  <th className="px-5 py-4 font-semibold">Departure</th>
                  <th className="px-5 py-4 font-semibold">Return</th>
                  <th className="px-5 py-4 font-semibold">Parent OTP</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-center font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {paginatedOutpasses.map((item) => (
                  <tr
                    key={item.id}
                    className="transition-colors duration-200 hover:bg-blue-50/40"
                  >
                    <td className="px-5 py-4">
                      <p className="font-bold text-[#123C78]">
                        {item.id}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-700">
                        {item.studentName}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.rollNumber}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-slate-700">
                        {item.hostel}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Room {item.room}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
                        {item.type}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-slate-700">
                        {formatDate(item.departure)}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {formatTime(item.departure)}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-slate-700">
                        {formatDate(item.returnTime)}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {formatTime(item.returnTime)}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <OtpBadge status={item.otpStatus} />
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={item.status} />
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => openDetails(item)}
                          title="View Details"
                          aria-label={`View ${item.id} details`}
                          className="rounded-xl border border-slate-200 p-2.5 text-slate-500 transition hover:scale-105 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                        >
                          <Eye size={17} />
                        </button>

                        {item.status === "Pending" && (
                          <>
                            <button
                              onClick={() => approveOutpass(item)}
                              title="Approve"
                              aria-label={`Approve ${item.id}`}
                              className="rounded-xl border border-slate-200 p-2.5 text-emerald-600 transition hover:scale-105 hover:border-emerald-200 hover:bg-emerald-50"
                            >
                              <CheckCircle2 size={17} />
                            </button>

                            <button
                              onClick={() => openReject(item)}
                              title="Reject"
                              aria-label={`Reject ${item.id}`}
                              className="rounded-xl border border-slate-200 p-2.5 text-red-500 transition hover:scale-105 hover:border-red-200 hover:bg-red-50"
                            >
                              <XCircle size={17} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}

                {paginatedOutpasses.length === 0 && (
                  <tr>
                    <td colSpan="8" className="px-5 py-14 text-center">
                      <FileText
                        size={34}
                        className="mx-auto text-slate-300"
                      />
                      <p className="mt-3 font-semibold text-slate-600">
                        No outpass records found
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
                {filteredOutpasses.length === 0
                  ? 0
                  : (safePage - 1) * pageSize + 1}
                {" - "}
                {Math.min(
                  safePage * pageSize,
                  filteredOutpasses.length
                )}
                {" of "}
                {filteredOutpasses.length}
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
          Hostel Outpass Management System · Super Admin Outpass Management
        </p>
      </div>

      {/* View Details Modal */}
      {modal === "view" && selectedOutpass && (
        <div
          className="outpass-modal-overlay fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/55 p-3 backdrop-blur-sm sm:p-5"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="outpass-details-title"
            className="outpass-modal-panel my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-6">
              <div className="min-w-0">
                <h2
                  id="outpass-details-title"
                  className="text-lg font-bold text-slate-800"
                >
                  Outpass Details
                </h2>
                <p className="mt-1 break-all text-xs text-slate-500">
                  Request ID: {selectedOutpass.id}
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

            <div className="max-h-[72vh] space-y-5 overflow-y-auto p-4 sm:p-6">

              {/* Status Overview */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-4">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Current Status
                  </p>
                  <div className="mt-2">
                    <StatusBadge status={selectedOutpass.status} />
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Parent OTP
                  </p>
                  <div className="mt-2">
                    <OtpBadge status={selectedOutpass.otpStatus} />
                  </div>
                </div>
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
                    value={selectedOutpass.studentName}
                  />
                  <DetailItem
                    label="Roll Number"
                    value={selectedOutpass.rollNumber}
                  />
                  <DetailItem
                    label="Department"
                    value={selectedOutpass.department}
                  />
                  <DetailItem
                    label="Academic Year"
                    value={selectedOutpass.year}
                  />
                  <DetailItem
                    label="Hostel"
                    value={selectedOutpass.hostel}
                  />
                  <DetailItem
                    label="Room Number"
                    value={selectedOutpass.room}
                  />
                </div>
              </section>

              {/* Outpass Information */}
              <section>
                <h3 className="mb-3 flex items-center gap-2 font-bold text-slate-800">
                  <CalendarDays size={18} className="text-[#123C78]" />
                  Outpass Information
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <DetailItem
                    label="Outpass Type"
                    value={selectedOutpass.type}
                  />
                  <DetailItem
                    label="Destination"
                    value={selectedOutpass.destination}
                  />
                  <DetailItem
                    label="Departure"
                    value={formatDateTime(selectedOutpass.departure)}
                  />
                  <DetailItem
                    label="Expected Return"
                    value={formatDateTime(selectedOutpass.returnTime)}
                  />
                  <DetailItem
                    label="Applied At"
                    value={formatDateTime(selectedOutpass.appliedAt)}
                  />
                  <DetailItem
                    label="Reviewed By"
                    value={selectedOutpass.approvedBy || "Not Reviewed"}
                  />
                </div>

                <div className="mt-3">
                  <DetailItem
                    label="Reason"
                    value={selectedOutpass.reason}
                  />
                </div>

                {selectedOutpass.rejectionReason && (
                  <div className="mt-3 rounded-xl border border-red-100 bg-red-50 p-4">
                    <p className="text-xs font-semibold text-red-600">
                      Rejection Reason
                    </p>
                    <p className="mt-1.5 break-words text-sm text-red-700">
                      {selectedOutpass.rejectionReason}
                    </p>
                  </div>
                )}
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
                    value={selectedOutpass.parentName}
                  />
                  <DetailItem
                    label="Parent Phone"
                    value={selectedOutpass.parentPhone}
                  />
                </div>
              </section>

              {/* QR Reference */}
              {selectedOutpass.qrCode && (
                <div className="flex items-center gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
                  <div className="rounded-xl bg-white p-3 text-emerald-700">
                    <QrCode size={24} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-bold text-emerald-800">
                      QR Reference Available
                    </p>
                    <p className="mt-1 break-all text-xs text-emerald-700">
                      {selectedOutpass.qrCode}
                    </p>
                  </div>
                </div>
              )}
            </div>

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

      {/* Reject Modal */}
      {modal === "reject" && selectedOutpass && (
        <div
          className="outpass-modal-overlay fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-3 backdrop-blur-sm sm:p-5"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <form
            onSubmit={rejectOutpass}
            className="outpass-modal-panel w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl sm:p-6"
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-red-50 p-3 text-red-600">
                  <XCircle size={22} />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-slate-800">
                    Reject Outpass
                  </h2>
                  <p className="text-xs text-slate-400">
                    Confirm application rejection
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close rejection dialog"
                className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-500">
                You are rejecting request
              </p>
              <p className="mt-1 font-bold text-[#123C78]">
                {selectedOutpass.id}
              </p>
              <p className="mt-1 text-sm font-medium text-slate-700">
                {selectedOutpass.studentName}
              </p>
            </div>

            <label
              htmlFor="rejection-reason"
              className="mb-2 mt-5 block text-sm font-semibold text-slate-700"
            >
              Rejection Reason <span className="text-red-500">*</span>
            </label>

            <textarea
              id="rejection-reason"
              value={rejectionReason}
              onChange={(e) => {
                setRejectionReason(e.target.value);
                if (actionError) setActionError("");
              }}
              rows={4}
              placeholder="Enter reason for rejection..."
              className={`${inputClass} resize-none`}
            />

            {actionError && (
              <p className="mt-2 flex items-center gap-2 text-sm text-red-600">
                <AlertCircle size={15} />
                {actionError}
              </p>
            )}

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={closeModal}
                className="rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="rounded-xl bg-red-600 py-3 text-sm font-semibold text-white transition hover:bg-red-700 hover:shadow-lg"
              >
                Confirm Rejection
              </button>
            </div>
          </form>
        </div>
      )}

      {/* OTP Verification Warning */}
      {modal === "approval-error" && selectedOutpass && (
        <div
          className="outpass-modal-overlay fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-3 backdrop-blur-sm sm:p-5"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            className="outpass-modal-panel w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
              <AlertCircle size={27} />
            </div>

            <h2 className="mt-4 text-center text-lg font-bold text-slate-800">
              OTP Verification Required
            </h2>

            <p className="mt-2 text-center text-sm leading-6 text-slate-500">
              {actionError}
            </p>

            <div className="mt-4 rounded-xl bg-slate-50 p-3 text-center">
              <p className="text-xs text-slate-400">Request ID</p>
              <p className="mt-1 font-bold text-[#123C78]">
                {selectedOutpass.id}
              </p>
              <div className="mt-2 flex justify-center">
                <OtpBadge status={selectedOutpass.otpStatus} />
              </div>
            </div>

            <button
              onClick={closeModal}
              className="mt-5 w-full rounded-xl bg-[#123C78] py-3 text-sm font-semibold text-white transition hover:bg-[#0d2f61]"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Responsive CSS */}
      <style>{`
        .outpass-page {
          animation: outpassPageEnter 0.35s ease-out;
        }

        .outpass-modal-overlay {
          animation: outpassOverlayEnter 0.2s ease-out;
        }

        .outpass-modal-panel {
          animation: outpassModalEnter 0.25s ease-out;
        }

        @keyframes outpassPageEnter {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes outpassOverlayEnter {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes outpassModalEnter {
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
          .outpass-page {
            padding: 12px;
          }
        }

        @media (min-width: 641px) and (max-width: 1023px) {
          .outpass-page {
            padding: 20px;
          }
        }

        @media (min-width: 1024px) {
          .outpass-page {
            padding: 28px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .outpass-page,
          .outpass-modal-overlay,
          .outpass-modal-panel {
            animation: none !important;
          }

          .outpass-page *,
          .outpass-page *::before,
          .outpass-page *::after {
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
}
