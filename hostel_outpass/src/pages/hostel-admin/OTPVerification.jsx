
import React, { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Download,
  Eye,
  ShieldCheck,
  ShieldAlert,
  Clock,
  CheckCircle2,
  XCircle,
  ClipboardCheck,
  CalendarDays,
  User,
  Phone,
  Hash,
  MapPin,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  X,
  KeyRound,
  Activity,
  AlertTriangle,
} from "lucide-react";

const initialRecords = [
  {
    id: "OTP-2026-001",
    outpassId: "OP-2026-001",
    student: "Arjun Kumar",
    rollNo: "22CS101",
    hostel: "Boys Hostel - A",
    room: "A-204",
    parentName: "Ramesh Kumar",
    parentPhone: "9876543211",
    otp: "••••••",
    status: "Verified",
    attempts: 1,
    maxAttempts: 3,
    generatedAt: "2026-12-01T09:10:00",
    expiresAt: "2026-12-01T09:15:00",
    verifiedAt: "2026-12-01T09:11:25",
  },
  {
    id: "OTP-2026-002",
    outpassId: "OP-2026-002",
    student: "Priya Sharma",
    rollNo: "22CS115",
    hostel: "Girls Hostel - A",
    room: "A-105",
    parentName: "Suresh Sharma",
    parentPhone: "9876543213",
    otp: "••••••",
    status: "Pending",
    attempts: 1,
    maxAttempts: 3,
    generatedAt: "2026-12-02T09:30:00",
    expiresAt: "2026-12-02T09:35:00",
    verifiedAt: null,
  },
  {
    id: "OTP-2026-003",
    outpassId: "OP-2026-003",
    student: "Rahul Reddy",
    rollNo: "22CS120",
    hostel: "Boys Hostel - B",
    room: "B-302",
    parentName: "Ravi Reddy",
    parentPhone: "9876543215",
    otp: "••••••",
    status: "Verified",
    attempts: 2,
    maxAttempts: 3,
    generatedAt: "2026-12-01T10:00:00",
    expiresAt: "2026-12-01T10:05:00",
    verifiedAt: "2026-12-01T10:02:10",
  },
  {
    id: "OTP-2026-004",
    outpassId: "OP-2026-004",
    student: "Sneha Rao",
    rollNo: "22CS132",
    hostel: "Girls Hostel - B",
    room: "B-210",
    parentName: "Mohan Rao",
    parentPhone: "9876543217",
    otp: "••••••",
    status: "Expired",
    attempts: 0,
    maxAttempts: 3,
    generatedAt: "2026-12-01T08:00:00",
    expiresAt: "2026-12-01T08:05:00",
    verifiedAt: null,
  },
  {
    id: "OTP-2026-005",
    outpassId: "OP-2026-005",
    student: "Kiran Kumar",
    rollNo: "22CS145",
    hostel: "Boys Hostel - A",
    room: "A-108",
    parentName: "Venkat Kumar",
    parentPhone: "9876543219",
    otp: "••••••",
    status: "Failed",
    attempts: 3,
    maxAttempts: 3,
    generatedAt: "2026-12-01T11:00:00",
    expiresAt: "2026-12-01T11:05:00",
    verifiedAt: null,
  },
  {
    id: "OTP-2026-006",
    outpassId: "OP-2026-006",
    student: "Meena Devi",
    rollNo: "22CS150",
    hostel: "Girls Hostel - A",
    room: "A-301",
    parentName: "Krishna Devi",
    parentPhone: "9876543221",
    otp: "••••••",
    status: "Pending",
    attempts: 0,
    maxAttempts: 3,
    generatedAt: "2026-12-02T10:00:00",
    expiresAt: "2026-12-02T10:05:00",
    verifiedAt: null,
  },
  {
    id: "OTP-2026-007",
    outpassId: "OP-2026-007",
    student: "Ananya Singh",
    rollNo: "22CS160",
    hostel: "Girls Hostel - B",
    room: "B-110",
    parentName: "Raj Singh",
    parentPhone: "9876543223",
    otp: "••••••",
    status: "Verified",
    attempts: 1,
    maxAttempts: 3,
    generatedAt: "2026-12-01T12:00:00",
    expiresAt: "2026-12-01T12:05:00",
    verifiedAt: "2026-12-01T12:01:15",
  },
];

const statusConfig = {
  Verified: {
    style: "bg-emerald-50 text-emerald-700 border-emerald-100",
    dot: "bg-emerald-500",
    icon: CheckCircle2,
  },
  Pending: {
    style: "bg-amber-50 text-amber-700 border-amber-100",
    dot: "bg-amber-500",
    icon: Clock,
  },
  Expired: {
    style: "bg-slate-100 text-slate-600 border-slate-200",
    dot: "bg-slate-500",
    icon: Clock,
  },
  Failed: {
    style: "bg-rose-50 text-rose-700 border-rose-100",
    dot: "bg-rose-500",
    icon: XCircle,
  },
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
  const config = statusConfig[status] || statusConfig.Pending;
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${config.style}`}
    >
      <Icon size={13} />
      {status}
    </span>
  );
}

function StatCard({ title, value, icon: Icon, color, description }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    emerald: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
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

export default function OTPVerification() {
  const [records, setRecords] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [hostelFilter, setHostelFilter] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [page, setPage] = useState(1);

  const pageSize = 5;

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const query = search.toLowerCase();

      const matchesSearch =
        record.id.toLowerCase().includes(query) ||
        record.outpassId.toLowerCase().includes(query) ||
        record.student.toLowerCase().includes(query) ||
        record.rollNo.toLowerCase().includes(query) ||
        record.parentName.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || record.status === statusFilter;

      const matchesHostel =
        hostelFilter === "All" || record.hostel === hostelFilter;

      return matchesSearch && matchesStatus && matchesHostel;
    });
  }, [records, search, statusFilter, hostelFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredRecords.length / pageSize)
  );

  const safePage = Math.min(page, totalPages);

  const paginatedRecords = filteredRecords.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const counts = {
    total: records.length,
    verified: records.filter((record) => record.status === "Verified").length,
    pending: records.filter((record) => record.status === "Pending").length,
    failed: records.filter(
      (record) =>
        record.status === "Failed" || record.status === "Expired"
    ).length,
  };

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setHostelFilter("All");
    setPage(1);
  };

  const updateRecord = (id, status) => {
    const now = new Date().toISOString();

    setRecords((previous) =>
      previous.map((record) =>
        record.id === id
          ? {
              ...record,
              status,
              verifiedAt: status === "Verified" ? now : null,
            }
          : record
      )
    );

    setSelectedRecord((previous) =>
      previous?.id === id
        ? {
            ...previous,
            status,
            verifiedAt: status === "Verified" ? now : null,
          }
        : previous
    );
  };

  const exportCSV = () => {
    const headers = [
      "OTP ID",
      "Outpass ID",
      "Student",
      "Roll Number",
      "Hostel",
      "Parent Name",
      "Parent Phone",
      "Status",
      "Attempts",
      "Generated At",
      "Expires At",
      "Verified At",
    ];

    const rows = filteredRecords.map((record) => [
      record.id,
      record.outpassId,
      record.student,
      record.rollNo,
      record.hostel,
      record.parentName,
      record.parentPhone,
      record.status,
      `${record.attempts}/${record.maxAttempts}`,
      formatDateTime(record.generatedAt),
      formatDateTime(record.expiresAt),
      formatDateTime(record.verifiedAt),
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
    anchor.download = "hostel-otp-verification-records.csv";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const activeFilterCount = [
    statusFilter !== "All",
    hostelFilter !== "All",
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-[#f5f7fb] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-6">

        {/* HEADER */}

        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-blue-600">
              <ShieldCheck size={15} />
              Security & Verification
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              OTP Verification
            </h1>

            <p className="mt-1.5 text-sm text-slate-500">
              Monitor parent OTP verification records for student outpasses.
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

        {/* NOTICE */}

        <div className="flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50 px-4 py-3">
          <AlertTriangle size={18} className="mt-0.5 shrink-0 text-amber-600" />
          <div>
            <p className="text-sm font-semibold text-amber-900">
              Verification demo mode
            </p>
            <p className="mt-1 text-xs leading-5 text-amber-800">
              These are sample verification records. OTP delivery, expiry
              enforcement and secure verification require backend integration.
              Actual OTP values are intentionally not displayed.
            </p>
          </div>
        </div>

        {/* STATISTICS */}

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total OTP Records"
            value={counts.total}
            icon={ClipboardCheck}
            color="blue"
            description="All generated records"
          />

          <StatCard
            title="Verified"
            value={counts.verified}
            icon={CheckCircle2}
            color="emerald"
            description="Successfully verified"
          />

          <StatCard
            title="Pending Verification"
            value={counts.pending}
            icon={Clock}
            color="amber"
            description="Awaiting parent response"
          />

          <StatCard
            title="Failed / Expired"
            value={counts.failed}
            icon={ShieldAlert}
            color="rose"
            description="Requires attention"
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
                placeholder="Search OTP ID, outpass ID, student or parent..."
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
            <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-500">
                  Verification Status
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
                  <option value="Verified">Verified</option>
                  <option value="Pending">Pending</option>
                  <option value="Expired">Expired</option>
                  <option value="Failed">Failed</option>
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
            </div>
          )}
        </section>

        {/* RECORDS */}

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Verification Records
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Review OTP verification activity
              </p>
            </div>

            <span className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600">
              {filteredRecords.length} Records
            </span>
          </div>

          {/* DESKTOP TABLE */}

          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full min-w-[1050px] text-left">
              <thead className="bg-slate-50">
                <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <th className="px-5 py-4">Student</th>
                  <th className="px-5 py-4">OTP / Outpass ID</th>
                  <th className="px-5 py-4">Parent Details</th>
                  <th className="px-5 py-4">Attempts</th>
                  <th className="px-5 py-4">Generated At</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {paginatedRecords.map((record) => (
                  <tr
                    key={record.id}
                    className="transition-colors hover:bg-slate-50/80"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">
                          {record.student
                            .split(" ")
                            .map((part) => part[0])
                            .join("")
                            .slice(0, 2)}
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-slate-800">
                            {record.student}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {record.rollNo}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-blue-700">
                        {record.id}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {record.outpassId}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-slate-700">
                        {record.parentName}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {record.parentPhone}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <span className="text-sm font-semibold text-slate-700">
                        {record.attempts}/{record.maxAttempts}
                      </span>
                      <div className="mt-1 h-1.5 w-16 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full ${
                            record.attempts >= record.maxAttempts
                              ? "bg-rose-500"
                              : "bg-blue-500"
                          }`}
                          style={{
                            width: `${(record.attempts / record.maxAttempts) * 100}%`,
                          }}
                        />
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-xs font-medium text-slate-700">
                        {formatDateTime(record.generatedAt)}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={record.status} />
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedRecord(record)}
                        className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                      >
                        <Eye size={15} />
                        Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* MOBILE / TABLET CARDS */}

          <div className="grid grid-cols-1 gap-3 p-4 lg:hidden">
            {paginatedRecords.map((record) => (
              <article
                key={record.id}
                className="rounded-xl border border-slate-200 p-4 transition-all duration-300 hover:border-blue-200 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">
                      {record.student
                        .split(" ")
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-slate-800">
                        {record.student}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {record.rollNo}
                      </p>
                    </div>
                  </div>

                  <StatusBadge status={record.status} />
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 border-y border-slate-100 py-3">
                  <div>
                    <p className="text-[11px] text-slate-400">OTP ID</p>
                    <p className="mt-1 text-xs font-semibold text-blue-700">
                      {record.id}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] text-slate-400">Outpass ID</p>
                    <p className="mt-1 text-xs font-semibold text-slate-700">
                      {record.outpassId}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] text-slate-400">Parent</p>
                    <p className="mt-1 text-xs font-semibold text-slate-700">
                      {record.parentName}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] text-slate-400">Attempts</p>
                    <p className="mt-1 text-xs font-semibold text-slate-700">
                      {record.attempts}/{record.maxAttempts}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-400">
                    {formatDateTime(record.generatedAt)}
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedRecord(record)}
                    className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                  >
                    <Eye size={14} />
                    View Details
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* EMPTY STATE */}

          {paginatedRecords.length === 0 && (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <ShieldAlert size={27} />
              </div>

              <h3 className="mt-4 text-base font-bold text-slate-800">
                No verification records found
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
          Hostel Outpass Management System · OTP Verification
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
            aria-labelledby="otp-modal-title"
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                  Verification Details
                </p>
                <h2
                  id="otp-modal-title"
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
                    {selectedRecord.rollNo} · {selectedRecord.hostel}
                  </p>
                </div>
                <StatusBadge status={selectedRecord.status} />
              </div>

              <section>
                <h3 className="mb-2 text-sm font-bold text-slate-800">
                  Student & Outpass Details
                </h3>

                <div className="grid grid-cols-1 gap-x-6 divide-y divide-slate-100 sm:grid-cols-2 sm:divide-y-0">
                  <DetailItem
                    icon={User}
                    label="Student Name"
                    value={selectedRecord.student}
                  />
                  <DetailItem
                    icon={Hash}
                    label="Roll Number"
                    value={selectedRecord.rollNo}
                  />
                  <DetailItem
                    icon={ClipboardCheck}
                    label="Outpass ID"
                    value={selectedRecord.outpassId}
                  />
                  <DetailItem
                    icon={MapPin}
                    label="Hostel / Room"
                    value={`${selectedRecord.hostel} · ${selectedRecord.room}`}
                  />
                </div>
              </section>

              <section className="border-t border-slate-100 pt-4">
                <h3 className="mb-2 text-sm font-bold text-slate-800">
                  Parent Information
                </h3>

                <div className="grid grid-cols-1 gap-x-6 divide-y divide-slate-100 sm:grid-cols-2 sm:divide-y-0">
                  <DetailItem
                    icon={User}
                    label="Parent Name"
                    value={selectedRecord.parentName}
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
                  OTP Activity
                </h3>

                <div className="grid grid-cols-1 gap-x-6 divide-y divide-slate-100 sm:grid-cols-2 sm:divide-y-0">
                  <DetailItem
                    icon={KeyRound}
                    label="OTP Value"
                    value="Hidden for security"
                  />
                  <DetailItem
                    icon={Activity}
                    label="Verification Attempts"
                    value={`${selectedRecord.attempts} / ${selectedRecord.maxAttempts}`}
                  />
                  <DetailItem
                    icon={CalendarDays}
                    label="Generated At"
                    value={formatDateTime(selectedRecord.generatedAt)}
                  />
                  <DetailItem
                    icon={Clock}
                    label="Expiry Time"
                    value={formatDateTime(selectedRecord.expiresAt)}
                  />
                  <DetailItem
                    icon={CheckCircle2}
                    label="Verified At"
                    value={formatDateTime(selectedRecord.verifiedAt)}
                  />
                </div>
              </section>

              <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    size={20}
                    className="mt-0.5 shrink-0 text-blue-600"
                  />
                  <div>
                    <p className="text-sm font-semibold text-blue-900">
                      Verification Security
                    </p>
                    <p className="mt-1 text-xs leading-5 text-blue-700">
                      OTP values should never be exposed in admin records.
                      Store verification status and timestamps securely through
                      your backend.
                    </p>
                  </div>
                </div>
              </div>

              {selectedRecord.status === "Pending" && (
                <button
                  type="button"
                  onClick={() => updateRecord(selectedRecord.id, "Verified")}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
                >
                  <CheckCircle2 size={17} />
                  Mark as Verified (Demo)
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
