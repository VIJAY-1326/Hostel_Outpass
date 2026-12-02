
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Filter,
  Download,
  Eye,
  Check,
  X,
  Clock,
  CalendarDays,
  MapPin,
  User,
  Phone,
  ShieldCheck,
  AlertCircle,
  ClipboardList,
  CheckCircle2,
  XCircle,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  RotateCcw,
  X as CloseIcon,
} from "lucide-react";

const initialRequests = [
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
    expectedReturn: "06:00 PM",
    submitted: "2026-12-01",
    status: "Pending",
    otpVerified: true,
    remarks: "",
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
    expectedReturn: "05:00 PM",
    submitted: "2026-12-01",
    status: "Pending",
    otpVerified: false,
    remarks: "",
  },
  {
    id: "OP-2026-003",
    student: "Rahul Reddy",
    rollNo: "22CS120",
    department: "Computer Science",
    year: "3rd Year",
    hostel: "Boys Hostel - B",
    room: "B-302",
    phone: "9876543214",
    parentPhone: "9876543215",
    type: "Medical",
    destination: "City Hospital",
    reason: "Medical appointment",
    fromDate: "2026-12-02",
    toDate: "2026-12-02",
    departure: "11:00 AM",
    expectedReturn: "02:00 PM",
    submitted: "2026-12-01",
    status: "Approved",
    otpVerified: true,
    remarks: "Approved after verification",
  },
  {
    id: "OP-2026-004",
    student: "Sneha Rao",
    rollNo: "22CS132",
    department: "Data Science",
    year: "3rd Year",
    hostel: "Girls Hostel - B",
    room: "B-210",
    phone: "9876543216",
    parentPhone: "9876543217",
    type: "Home Visit",
    destination: "Vizianagaram",
    reason: "Weekend home visit",
    fromDate: "2026-12-05",
    toDate: "2026-12-06",
    departure: "08:00 AM",
    expectedReturn: "07:00 PM",
    submitted: "2026-11-30",
    status: "Pending",
    otpVerified: true,
    remarks: "",
  },
  {
    id: "OP-2026-005",
    student: "Kiran Kumar",
    rollNo: "22CS145",
    department: "Information Technology",
    year: "2nd Year",
    hostel: "Boys Hostel - A",
    room: "A-108",
    phone: "9876543218",
    parentPhone: "9876543219",
    type: "Personal Work",
    destination: "Rajam",
    reason: "Personal work",
    fromDate: "2026-12-02",
    toDate: "2026-12-02",
    departure: "01:00 PM",
    expectedReturn: "06:00 PM",
    submitted: "2026-12-01",
    status: "Rejected",
    otpVerified: true,
    remarks: "Insufficient information",
  },
  {
    id: "OP-2026-006",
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
    expectedReturn: "01:30 PM",
    submitted: "2026-12-01",
    status: "Pending",
    otpVerified: false,
    remarks: "",
  },
  {
    id: "OP-2026-007",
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
    expectedReturn: "08:00 PM",
    submitted: "2026-12-01",
    status: "Pending",
    otpVerified: true,
    remarks: "",
  },
];

const statusStyles = {
  Pending: "bg-amber-50 text-amber-700 border-amber-100",
  Approved: "bg-emerald-50 text-emerald-700 border-emerald-100",
  Rejected: "bg-rose-50 text-rose-700 border-rose-100",
};

const formatDate = (date) => {
  if (!date) return "—";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${statusStyles[status]}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === "Pending"
            ? "bg-amber-500"
            : status === "Approved"
            ? "bg-emerald-500"
            : "bg-rose-500"
        }`}
      />
      {status}
    </span>
  );
}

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

function StatCard({ title, value, icon: Icon, color, description }) {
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
          <h3 className="mt-2 text-3xl font-bold text-slate-900">
            {value}
          </h3>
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

function DetailRow({ icon: Icon, label, value }) {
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

export default function OutpassRequests() {
  const [requests, setRequests] = useState(initialRequests);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [hostelFilter, setHostelFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [rejectReason, setRejectReason] = useState("");
  const [rejectTarget, setRejectTarget] = useState(null);
  const [message, setMessage] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const query = search.toLowerCase();

      const matchesSearch =
        request.id.toLowerCase().includes(query) ||
        request.student.toLowerCase().includes(query) ||
        request.rollNo.toLowerCase().includes(query) ||
        request.destination.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || request.status === statusFilter;

      const matchesHostel =
        hostelFilter === "All" || request.hostel === hostelFilter;

      const matchesType =
        typeFilter === "All" || request.type === typeFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesHostel &&
        matchesType
      );
    });
  }, [requests, search, statusFilter, hostelFilter, typeFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredRequests.length / pageSize)
  );

  const safePage = Math.min(page, totalPages);

  const paginatedRequests = filteredRequests.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const counts = {
    total: requests.length,
    pending: requests.filter((item) => item.status === "Pending").length,
    approved: requests.filter((item) => item.status === "Approved").length,
    rejected: requests.filter((item) => item.status === "Rejected").length,
  };

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setHostelFilter("All");
    setTypeFilter("All");
    setPage(1);
  };

  const updateStatus = (id, status, remarks = "") => {
    setRequests((previous) =>
      previous.map((request) =>
        request.id === id
          ? { ...request, status, remarks }
          : request
      )
    );

    setSelectedRequest((previous) =>
      previous?.id === id
        ? { ...previous, status, remarks }
        : previous
    );

    setRejectTarget(null);
    setRejectReason("");
    setMessage(
      status === "Approved"
        ? "Outpass request approved successfully."
        : "Outpass request rejected successfully."
    );

    window.setTimeout(() => setMessage(""), 3000);
  };

  const handleApprove = (request) => {
    if (!request.otpVerified) {
      setMessage("Parent OTP verification is required before approval.");
      window.setTimeout(() => setMessage(""), 3500);
      return;
    }

    updateStatus(request.id, "Approved", "Approved by Hostel Admin");
  };

  const handleReject = () => {
    if (!rejectTarget || !rejectReason.trim()) return;

    updateStatus(rejectTarget.id, "Rejected", rejectReason.trim());
  };

  const exportCSV = () => {
    const headers = [
      "Request ID",
      "Student",
      "Roll Number",
      "Hostel",
      "Type",
      "Destination",
      "From Date",
      "To Date",
      "OTP Status",
      "Status",
      "Remarks",
    ];

    const rows = filteredRequests.map((request) => [
      request.id,
      request.student,
      request.rollNo,
      request.hostel,
      request.type,
      request.destination,
      request.fromDate,
      request.toDate,
      request.otpVerified ? "Verified" : "Not Verified",
      request.status,
      request.remarks,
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
    anchor.download = "hostel-outpass-requests.csv";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const activeFilterCount = [
    statusFilter !== "All",
    hostelFilter !== "All",
    typeFilter !== "All",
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
              Outpass Requests
            </h1>

            <p className="mt-1.5 text-sm text-slate-500">
              Review, verify and manage student outpass applications.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={exportCSV}
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
            >
              <Download size={17} />
              Export CSV
            </button>

            <Link
              to="/hostel-admin/pending-approvals"
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-lg"
            >
              Pending Approvals
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </header>

        {/* DEMO NOTICE */}

        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3">
          <AlertCircle size={18} className="mt-0.5 shrink-0 text-blue-600" />
          <div>
            <p className="text-sm font-semibold text-blue-900">
              Demo data mode
            </p>
            <p className="mt-1 text-xs leading-5 text-blue-700">
              Requests and approval changes are stored only in the current
              React session. Connect your backend for permanent records and
              real parent OTP verification.
            </p>
          </div>
        </div>

        {/* STATISTICS */}

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Requests"
            value={counts.total}
            icon={ClipboardList}
            color="blue"
            description="All submitted requests"
          />

          <StatCard
            title="Pending Requests"
            value={counts.pending}
            icon={Clock}
            color="amber"
            description="Awaiting admin review"
          />

          <StatCard
            title="Approved"
            value={counts.approved}
            icon={CheckCircle2}
            color="emerald"
            description="Successfully approved"
          />

          <StatCard
            title="Rejected"
            value={counts.rejected}
            icon={XCircle}
            color="rose"
            description="Requests not approved"
          />
        </section>

        {/* SUCCESS / ERROR MESSAGE */}

        {message && (
          <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm font-medium text-blue-800">
            <AlertCircle size={17} />
            {message}
          </div>
        )}

        {/* FILTER SECTION */}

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
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                  showFilters || activeFilterCount
                    ? "border-blue-200 bg-blue-50 text-blue-700"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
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
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-500 transition hover:bg-slate-50"
              >
                <RotateCcw size={16} />
                Reset
              </button>
            </div>
          </div>

          {showFilters && (
            <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-3">
              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-500">
                  Request Status
                </label>
                <select
                  value={statusFilter}
                  onChange={(event) => {
                    setStatusFilter(event.target.value);
                    setPage(1);
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
                >
                  <option value="All">All Statuses</option>
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-500">
                  Hostel
                </label>
                <select
                  value={hostelFilter}
                  onChange={(event) => {
                    setHostelFilter(event.target.value);
                    setPage(1);
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
                >
                  <option value="All">All Hostels</option>
                  <option value="Boys Hostel - A">Boys Hostel - A</option>
                  <option value="Boys Hostel - B">Boys Hostel - B</option>
                  <option value="Girls Hostel - A">Girls Hostel - A</option>
                  <option value="Girls Hostel - B">Girls Hostel - B</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-500">
                  Outpass Type
                </label>
                <select
                  value={typeFilter}
                  onChange={(event) => {
                    setTypeFilter(event.target.value);
                    setPage(1);
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
                >
                  <option value="All">All Types</option>
                  <option value="Home Visit">Home Visit</option>
                  <option value="Personal Work">Personal Work</option>
                  <option value="Medical">Medical</option>
                </select>
              </div>
            </div>
          )}
        </section>

        {/* REQUEST TABLE */}

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                All Applications
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Showing {filteredRequests.length} matching requests
              </p>
            </div>

            <span className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600">
              {filteredRequests.length} Records
            </span>
          </div>

          {/* DESKTOP TABLE */}

          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full min-w-[1050px] text-left">
              <thead className="bg-slate-50">
                <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <th className="px-5 py-4">Student Details</th>
                  <th className="px-5 py-4">Request ID</th>
                  <th className="px-5 py-4">Outpass Details</th>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4">Parent OTP</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {paginatedRequests.map((request) => (
                  <tr
                    key={request.id}
                    className="transition-colors hover:bg-slate-50/80"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">
                          {request.student
                            .split(" ")
                            .map((part) => part[0])
                            .join("")
                            .slice(0, 2)}
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-slate-800">
                            {request.student}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {request.rollNo}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span className="text-sm font-semibold text-blue-700">
                        {request.id}
                      </span>
                      <p className="mt-1 text-xs text-slate-400">
                        {request.hostel}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-slate-700">
                        {request.type}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {request.destination}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-slate-700">
                        {formatDate(request.fromDate)}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Return: {formatDate(request.toDate)}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <OtpBadge verified={request.otpVerified} />
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={request.status} />
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedRequest(request)}
                          title="View details"
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Eye size={16} />
                        </button>

                        {request.status === "Pending" && (
                          <>
                            <button
                              type="button"
                              onClick={() => handleApprove(request)}
                              title="Approve request"
                              disabled={!request.otpVerified}
                              className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 transition hover:bg-emerald-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              <Check size={17} />
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setRejectTarget(request);
                                setRejectReason("");
                              }}
                              title="Reject request"
                              className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-50 text-rose-600 transition hover:bg-rose-600 hover:text-white"
                            >
                              <X size={17} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* MOBILE AND TABLET CARDS */}

          <div className="grid grid-cols-1 gap-3 p-4 lg:hidden">
            {paginatedRequests.map((request) => (
              <article
                key={request.id}
                className="rounded-xl border border-slate-200 p-4 transition-all duration-300 hover:border-blue-200 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">
                      {request.student
                        .split(" ")
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-slate-800">
                        {request.student}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {request.rollNo}
                      </p>
                    </div>
                  </div>

                  <StatusBadge status={request.status} />
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 border-y border-slate-100 py-3">
                  <div>
                    <p className="text-[11px] text-slate-400">Request ID</p>
                    <p className="mt-1 text-xs font-semibold text-blue-700">
                      {request.id}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] text-slate-400">Outpass Type</p>
                    <p className="mt-1 text-xs font-semibold text-slate-700">
                      {request.type}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] text-slate-400">Destination</p>
                    <p className="mt-1 text-xs font-semibold text-slate-700">
                      {request.destination}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] text-slate-400">Departure</p>
                    <p className="mt-1 text-xs font-semibold text-slate-700">
                      {formatDate(request.fromDate)}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <OtpBadge verified={request.otpVerified} />

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedRequest(request)}
                      className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
                    >
                      <Eye size={14} /> View
                    </button>

                    {request.status === "Pending" && (
                      <>
                        <button
                          type="button"
                          disabled={!request.otpVerified}
                          onClick={() => handleApprove(request)}
                          className="flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Check size={14} /> Approve
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setRejectTarget(request);
                            setRejectReason("");
                          }}
                          className="flex items-center gap-1.5 rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-600 hover:text-white"
                        >
                          <X size={14} /> Reject
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* EMPTY STATE */}

          {paginatedRequests.length === 0 && (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <ClipboardList size={27} />
              </div>

              <h3 className="mt-4 text-base font-bold text-slate-800">
                No requests found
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

          {filteredRequests.length > 0 && (
            <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-xs text-slate-500">
                Showing{" "}
                <span className="font-semibold text-slate-800">
                  {(safePage - 1) * pageSize + 1}
                </span>{" "}
                to{" "}
                <span className="font-semibold text-slate-800">
                  {Math.min(safePage * pageSize, filteredRequests.length)}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-slate-800">
                  {filteredRequests.length}
                </span>{" "}
                requests
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage === 1}
                  onClick={() => setPage((previous) => Math.max(1, previous - 1))}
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
                    setPage((previous) => Math.min(totalPages, previous + 1))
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
          Hostel Outpass Management System · Outpass Requests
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
            aria-labelledby="request-modal-title"
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                  Request Details
                </p>
                <h2
                  id="request-modal-title"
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
                <CloseIcon size={18} />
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

                <StatusBadge status={selectedRequest.status} />
              </div>

              <div>
                <h3 className="mb-2 text-sm font-bold text-slate-800">
                  Student Information
                </h3>

                <div className="grid grid-cols-1 gap-x-6 divide-y divide-slate-100 sm:grid-cols-2 sm:divide-y-0">
                  <DetailRow
                    icon={User}
                    label="Student Name"
                    value={selectedRequest.student}
                  />
                  <DetailRow
                    icon={ClipboardList}
                    label="Roll Number"
                    value={selectedRequest.rollNo}
                  />
                  <DetailRow
                    icon={MapPin}
                    label="Hostel / Room"
                    value={`${selectedRequest.hostel} · ${selectedRequest.room}`}
                  />
                  <DetailRow
                    icon={Phone}
                    label="Student Phone"
                    value={selectedRequest.phone}
                  />
                  <DetailRow
                    icon={Phone}
                    label="Parent Phone"
                    value={selectedRequest.parentPhone}
                  />
                  <DetailRow
                    icon={CalendarDays}
                    label="Academic Year"
                    value={selectedRequest.year}
                  />
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <h3 className="mb-2 text-sm font-bold text-slate-800">
                  Outpass Information
                </h3>

                <div className="grid grid-cols-1 gap-x-6 divide-y divide-slate-100 sm:grid-cols-2 sm:divide-y-0">
                  <DetailRow
                    icon={ClipboardList}
                    label="Outpass Type"
                    value={selectedRequest.type}
                  />
                  <DetailRow
                    icon={MapPin}
                    label="Destination"
                    value={selectedRequest.destination}
                  />
                  <DetailRow
                    icon={CalendarDays}
                    label="Departure Date"
                    value={formatDate(selectedRequest.fromDate)}
                  />
                  <DetailRow
                    icon={CalendarDays}
                    label="Return Date"
                    value={formatDate(selectedRequest.toDate)}
                  />
                  <DetailRow
                    icon={Clock}
                    label="Departure Time"
                    value={selectedRequest.departure}
                  />
                  <DetailRow
                    icon={Clock}
                    label="Expected Return"
                    value={selectedRequest.expectedReturn}
                  />
                </div>

                <div className="mt-3 rounded-xl bg-slate-50 p-4">
                  <p className="text-xs font-semibold text-slate-500">
                    Reason for Outpass
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    {selectedRequest.reason}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 p-4">
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    Parent OTP Verification
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Approval requires verified parent OTP.
                  </p>
                </div>
                <OtpBadge verified={selectedRequest.otpVerified} />
              </div>

              {selectedRequest.remarks && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-semibold text-slate-500">
                    Admin Remarks
                  </p>
                  <p className="mt-1 text-sm text-slate-700">
                    {selectedRequest.remarks}
                  </p>
                </div>
              )}

              {selectedRequest.status === "Pending" && (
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
              )}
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
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                <XCircle size={23} />
              </div>

              <button
                type="button"
                onClick={() => setRejectTarget(null)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                aria-label="Close rejection dialog"
              >
                <CloseIcon size={18} />
              </button>
            </div>

            <h2
              id="reject-modal-title"
              className="mt-4 text-lg font-bold text-slate-900"
            >
              Reject Outpass Request?
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Provide a reason for rejecting {rejectTarget.student}'s request.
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
                placeholder="Enter the reason for rejection..."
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
