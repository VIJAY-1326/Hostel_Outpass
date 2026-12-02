
import React, { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Download,
  Eye,
  X,
  History,
  ClipboardList,
  CheckCircle2,
  XCircle,
  Clock,
  Users,
  CalendarDays,
  MapPin,
  Phone,
  User,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  FileClock,
  AlertCircle,
  ShieldCheck,
  ArrowUpRight,
  Activity,
  CalendarCheck,
} from "lucide-react";

const initialHistory = [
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
    fromDate: "2026-11-20",
    toDate: "2026-11-21",
    departure: "09:00 AM",
    returnTime: "07:00 PM",
    submittedAt: "2026-11-19T09:30:00",
    updatedAt: "2026-11-19T11:00:00",
    status: "Completed",
    otpStatus: "Verified",
    gateStatus: "Checked in",
    handledBy: "Hostel Admin",
    remarks: "Student returned within the approved time.",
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
    type: "Medical",
    destination: "City Hospital",
    reason: "Medical appointment",
    fromDate: "2026-11-22",
    toDate: "2026-11-22",
    departure: "10:00 AM",
    returnTime: "02:00 PM",
    submittedAt: "2026-11-21T10:15:00",
    updatedAt: "2026-11-21T11:30:00",
    status: "Approved",
    otpStatus: "Verified",
    gateStatus: "Not checked out",
    handledBy: "Hostel Admin",
    remarks: "Approved after parent verification.",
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
    type: "Personal Work",
    destination: "Srikakulam",
    reason: "Personal work",
    fromDate: "2026-11-23",
    toDate: "2026-11-23",
    departure: "11:00 AM",
    returnTime: "05:00 PM",
    submittedAt: "2026-11-22T09:00:00",
    updatedAt: "2026-11-22T12:00:00",
    status: "Rejected",
    otpStatus: "Not Verified",
    gateStatus: "Not checked out",
    handledBy: "Hostel Admin",
    remarks: "Parent OTP verification was not completed.",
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
    fromDate: "2026-11-24",
    toDate: "2026-11-25",
    departure: "08:00 AM",
    returnTime: "08:00 PM",
    submittedAt: "2026-11-23T10:00:00",
    updatedAt: "2026-11-23T13:00:00",
    status: "Completed",
    otpStatus: "Verified",
    gateStatus: "Checked in",
    handledBy: "Hostel Admin",
    remarks: "Outpass completed successfully.",
  },
  {
    id: "OP-2026-005",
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
    fromDate: "2026-11-26",
    toDate: "2026-11-26",
    departure: "09:30 AM",
    returnTime: "01:30 PM",
    submittedAt: "2026-11-25T08:30:00",
    updatedAt: "2026-11-25T10:00:00",
    status: "Pending",
    otpStatus: "Pending",
    gateStatus: "Not checked out",
    handledBy: "Awaiting Admin",
    remarks: "Waiting for final approval.",
  },
  {
    id: "OP-2026-006",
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
    fromDate: "2026-11-18",
    toDate: "2026-11-18",
    departure: "01:00 PM",
    returnTime: "06:00 PM",
    submittedAt: "2026-11-17T09:00:00",
    updatedAt: "2026-11-17T12:00:00",
    status: "Expired",
    otpStatus: "Verified",
    gateStatus: "Not checked out",
    handledBy: "Hostel Admin",
    remarks: "Outpass validity period has ended.",
  },
  {
    id: "OP-2026-007",
    student: "Divya Lakshmi",
    rollNo: "22CS138",
    department: "Data Science",
    year: "2nd Year",
    hostel: "Girls Hostel - B",
    room: "B-215",
    phone: "9876543236",
    parentPhone: "9876543237",
    type: "Home Visit",
    destination: "Srikakulam",
    reason: "Family visit",
    fromDate: "2026-11-27",
    toDate: "2026-11-28",
    departure: "08:00 AM",
    returnTime: "07:00 PM",
    submittedAt: "2026-11-26T10:00:00",
    updatedAt: "2026-11-26T12:00:00",
    status: "Completed",
    otpStatus: "Verified",
    gateStatus: "Checked in",
    handledBy: "Hostel Admin",
    remarks: "Student returned safely.",
  },
];

const statusStyles = {
  Pending: "bg-amber-50 text-amber-700 border-amber-100",
  Approved: "bg-blue-50 text-blue-700 border-blue-100",
  Rejected: "bg-rose-50 text-rose-700 border-rose-100",
  Completed: "bg-emerald-50 text-emerald-700 border-emerald-100",
  Expired: "bg-slate-100 text-slate-600 border-slate-200",
};

const statusIcons = {
  Pending: Clock,
  Approved: CheckCircle2,
  Rejected: XCircle,
  Completed: ShieldCheck,
  Expired: AlertCircle,
};

const formatDate = (value) => {
  if (!value) return "—";

  return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatDateTime = (value) => {
  if (!value) return "—";

  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

function StatusBadge({ status }) {
  const Icon = statusIcons[status] || Clock;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${
        statusStyles[status] || statusStyles.Pending
      }`}
    >
      <Icon size={13} />
      {status}
    </span>
  );
}

function StatCard({ title, value, description, icon: Icon, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    emerald: "bg-emerald-50 text-emerald-600",
    rose: "bg-rose-50 text-rose-600",
    amber: "bg-amber-50 text-amber-600",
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

export default function OutpassHistory() {
  const [records] = useState(initialHistory);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [hostelFilter, setHostelFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [otpFilter, setOtpFilter] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [page, setPage] = useState(1);

  const pageSize = 5;

  const filteredRecords = useMemo(() => {
    return records.filter((item) => {
      const query = search.toLowerCase();

      const matchesSearch =
        item.id.toLowerCase().includes(query) ||
        item.student.toLowerCase().includes(query) ||
        item.rollNo.toLowerCase().includes(query) ||
        item.destination.toLowerCase().includes(query) ||
        item.hostel.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const matchesHostel =
        hostelFilter === "All" || item.hostel === hostelFilter;

      const matchesType = typeFilter === "All" || item.type === typeFilter;

      const matchesOtp = otpFilter === "All" || item.otpStatus === otpFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesHostel &&
        matchesType &&
        matchesOtp
      );
    });
  }, [records, search, statusFilter, hostelFilter, typeFilter, otpFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredRecords.length / pageSize)
  );

  const safePage = Math.min(page, totalPages);

  const paginatedRecords = filteredRecords.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const stats = {
    total: records.length,
    completed: records.filter((item) => item.status === "Completed").length,
    approved: records.filter((item) => item.status === "Approved").length,
    rejected: records.filter((item) => item.status === "Rejected").length,
  };

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setHostelFilter("All");
    setTypeFilter("All");
    setOtpFilter("All");
    setPage(1);
  };

  const exportCSV = () => {
    const headers = [
      "Outpass ID",
      "Student",
      "Roll Number",
      "Department",
      "Hostel",
      "Room",
      "Type",
      "Destination",
      "From Date",
      "To Date",
      "Departure",
      "Return Time",
      "Submitted At",
      "Last Updated",
      "Status",
      "OTP Status",
      "Gate Status",
      "Handled By",
      "Remarks",
    ];

    const rows = filteredRecords.map((item) => [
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
      item.departure,
      item.returnTime,
      formatDateTime(item.submittedAt),
      formatDateTime(item.updatedAt),
      item.status,
      item.otpStatus,
      item.gateStatus,
      item.handledBy,
      item.remarks,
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
    anchor.download = "outpass-history.csv";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const activeFilterCount = [
    statusFilter !== "All",
    hostelFilter !== "All",
    typeFilter !== "All",
    otpFilter !== "All",
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-[#f5f7fb] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-6">

        {/* HEADER */}

        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-blue-600">
              <History size={15} />
              Outpass Management
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Outpass History
            </h1>

            <p className="mt-1.5 text-sm text-slate-500">
              Complete record of student outpass requests and their status.
            </p>
          </div>

          <button
            type="button"
            onClick={exportCSV}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
          >
            <Download size={17} />
            Export History
          </button>
        </header>

        {/* NOTICE */}

        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3">
          <AlertCircle size={18} className="mt-0.5 shrink-0 text-blue-600" />
          <div>
            <p className="text-sm font-semibold text-blue-900">
              Historical outpass records
            </p>
            <p className="mt-1 text-xs leading-5 text-blue-700">
              This page currently uses sample frontend data. Live history and
              cross-page synchronization require backend integration.
            </p>
          </div>
        </div>

        {/* STATS */}

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Records"
            value={stats.total}
            description="All outpass applications"
            icon={ClipboardList}
            color="blue"
          />

          <StatCard
            title="Completed"
            value={stats.completed}
            description="Successfully completed"
            icon={CalendarCheck}
            color="emerald"
          />

          <StatCard
            title="Approved"
            value={stats.approved}
            description="Approved applications"
            icon={CheckCircle2}
            color="amber"
          />

          <StatCard
            title="Rejected"
            value={stats.rejected}
            description="Rejected applications"
            icon={XCircle}
            color="rose"
          />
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
                placeholder="Search outpass ID, student, roll number or destination..."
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
                  <option value="Completed">Completed</option>
                  <option value="Expired">Expired</option>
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

              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-500">
                  Parent OTP
                </label>
                <select
                  value={otpFilter}
                  onChange={(event) => {
                    setOtpFilter(event.target.value);
                    setPage(1);
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
                >
                  <option value="All">All OTP Statuses</option>
                  <option value="Verified">Verified</option>
                  <option value="Pending">Pending</option>
                  <option value="Not Verified">Not Verified</option>
                </select>
              </div>
            </div>
          )}
        </section>

        {/* HISTORY TABLE */}

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                All Outpass Records
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Historical application activity and decisions.
              </p>
            </div>

            <span className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
              {filteredRecords.length} Records
            </span>
          </div>

          {/* DESKTOP TABLE */}

          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full min-w-[1150px] text-left">
              <thead className="bg-slate-50">
                <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <th className="px-5 py-4">Student</th>
                  <th className="px-5 py-4">Outpass ID</th>
                  <th className="px-5 py-4">Type / Destination</th>
                  <th className="px-5 py-4">Submitted On</th>
                  <th className="px-5 py-4">OTP Status</th>
                  <th className="px-5 py-4">Request Status</th>
                  <th className="px-5 py-4 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {paginatedRecords.map((item) => (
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
                      <p className="text-sm font-semibold text-blue-700">
                        {item.id}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Updated: {formatDate(item.updatedAt.slice(0, 10))}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-slate-700">
                        {item.type}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.destination}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-slate-700">
                        {formatDate(item.submittedAt.slice(0, 10))}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {new Date(item.submittedAt).toLocaleTimeString(
                          "en-IN",
                          { hour: "2-digit", minute: "2-digit" }
                        )}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      {item.otpStatus === "Verified" ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                          <CheckCircle2 size={13} />
                          Verified
                        </span>
                      ) : item.otpStatus === "Pending" ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-100 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                          <Clock size={13} />
                          Pending
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-100 bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700">
                          <XCircle size={13} />
                          Not Verified
                        </span>
                      )}
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={item.status} />
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedRecord(item)}
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                      >
                        <Eye size={15} />
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* MOBILE CARDS */}

          <div className="grid grid-cols-1 gap-3 p-4 lg:hidden">
            {paginatedRecords.map((item) => (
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

                  <StatusBadge status={item.status} />
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 border-y border-slate-100 py-3">
                  <div>
                    <p className="text-[11px] text-slate-400">Outpass ID</p>
                    <p className="mt-1 text-xs font-semibold text-blue-700">
                      {item.id}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] text-slate-400">Type</p>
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
                    <p className="text-[11px] text-slate-400">Submitted</p>
                    <p className="mt-1 text-xs font-semibold text-slate-700">
                      {formatDate(item.submittedAt.slice(0, 10))}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between gap-3">
                  <span
                    className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${
                      item.otpStatus === "Verified"
                        ? "border-emerald-100 bg-emerald-50 text-emerald-700"
                        : item.otpStatus === "Pending"
                          ? "border-amber-100 bg-amber-50 text-amber-700"
                          : "border-rose-100 bg-rose-50 text-rose-700"
                    }`}
                  >
                    OTP: {item.otpStatus}
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedRecord(item)}
                    className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-blue-50 hover:text-blue-700"
                  >
                    <Eye size={14} />
                    Details
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* EMPTY STATE */}

          {paginatedRecords.length === 0 && (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <History size={27} />
              </div>

              <h3 className="mt-4 text-base font-bold text-slate-800">
                No outpass history found
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Try changing your search or filter options.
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

          {filteredRecords.length > 0 && (
            <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-xs text-slate-500">
                Showing{" "}
                <strong className="text-slate-800">
                  {(safePage - 1) * pageSize + 1}
                </strong>{" "}
                to{" "}
                <strong className="text-slate-800">
                  {Math.min(safePage * pageSize, filteredRecords.length)}
                </strong>{" "}
                of{" "}
                <strong className="text-slate-800">
                  {filteredRecords.length}
                </strong>{" "}
                records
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
          Hostel Outpass Management System · Outpass History
        </footer>
      </div>

      {/* DETAILS MODAL */}

      {selectedRecord && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm sm:p-5"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedRecord(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="history-modal-title"
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                  Outpass History Details
                </p>
                <h2
                  id="history-modal-title"
                  className="mt-1 text-lg font-bold text-slate-900"
                >
                  {selectedRecord.id}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedRecord(null)}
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
                    {selectedRecord.student}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {selectedRecord.rollNo} · {selectedRecord.department}
                  </p>
                </div>

                <StatusBadge status={selectedRecord.status} />
              </div>

              <section>
                <h3 className="mb-2 text-sm font-bold text-slate-800">
                  Student Information
                </h3>

                <div className="grid grid-cols-1 gap-x-6 divide-y divide-slate-100 sm:grid-cols-2 sm:divide-y-0">
                  <DetailItem
                    icon={User}
                    label="Student Name"
                    value={selectedRecord.student}
                  />
                  <DetailItem
                    icon={ClipboardList}
                    label="Roll Number"
                    value={selectedRecord.rollNo}
                  />
                  <DetailItem
                    icon={MapPin}
                    label="Hostel / Room"
                    value={`${selectedRecord.hostel} · ${selectedRecord.room}`}
                  />
                  <DetailItem
                    icon={Phone}
                    label="Student Phone"
                    value={selectedRecord.phone}
                  />
                  <DetailItem
                    icon={Phone}
                    label="Parent Phone"
                    value={selectedRecord.parentPhone}
                  />
                </div>
              </section>

              <section className="border-t border-slate-100 pt-4">
                <h3 className="mb-2 text-sm font-bold text-slate-800">
                  Outpass Information
                </h3>

                <div className="grid grid-cols-1 gap-x-6 divide-y divide-slate-100 sm:grid-cols-2 sm:divide-y-0">
                  <DetailItem
                    icon={ClipboardList}
                    label="Outpass Type"
                    value={selectedRecord.type}
                  />
                  <DetailItem
                    icon={MapPin}
                    label="Destination"
                    value={selectedRecord.destination}
                  />
                  <DetailItem
                    icon={CalendarDays}
                    label="Departure Date"
                    value={formatDate(selectedRecord.fromDate)}
                  />
                  <DetailItem
                    icon={CalendarDays}
                    label="Return Date"
                    value={formatDate(selectedRecord.toDate)}
                  />
                  <DetailItem
                    icon={Clock}
                    label="Departure Time"
                    value={selectedRecord.departure}
                  />
                  <DetailItem
                    icon={Clock}
                    label="Expected Return"
                    value={selectedRecord.returnTime}
                  />
                  <DetailItem
                    icon={MessageSquare}
                    label="Purpose"
                    value={selectedRecord.reason}
                  />
                </div>
              </section>

              <section className="border-t border-slate-100 pt-4">
                <h3 className="mb-2 text-sm font-bold text-slate-800">
                  Request Timeline
                </h3>

                <div className="grid grid-cols-1 gap-x-6 divide-y divide-slate-100 sm:grid-cols-2 sm:divide-y-0">
                  <DetailItem
                    icon={CalendarDays}
                    label="Submitted At"
                    value={formatDateTime(selectedRecord.submittedAt)}
                  />
                  <DetailItem
                    icon={Activity}
                    label="Last Updated"
                    value={formatDateTime(selectedRecord.updatedAt)}
                  />
                  <DetailItem
                    icon={User}
                    label="Handled By"
                    value={selectedRecord.handledBy}
                  />
                  <DetailItem
                    icon={ShieldCheck}
                    label="Parent OTP"
                    value={selectedRecord.otpStatus}
                  />
                  <DetailItem
                    icon={ArrowUpRight}
                    label="Gate Activity"
                    value={selectedRecord.gateStatus}
                  />
                </div>
              </section>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold text-slate-500">
                  Admin Remarks
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  {selectedRecord.remarks}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedRecord(null)}
                className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
