
import React, { useEffect, useMemo, useState } from "react";
import {
  Search,
  QrCode,
  Download,
  Eye,
  X,
  ShieldCheck,
  ShieldAlert,
  Clock,
  CheckCircle,
  Ban,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Filter,
  CalendarDays,
  MapPin,
  User,
  Building2,
  AlertCircle,
} from "lucide-react";

const initialRecords = [
  {
    id: "QR-2026-001",
    outpassId: "OP-2026-001",
    studentName: "Rahul Kumar",
    rollNumber: "22CSD101",
    hostel: "Boys Hostel",
    room: "B-204",
    purpose: "Personal Work",
    generatedAt: "01 Dec 2026, 09:15 AM",
    validUntil: "01 Dec 2026, 06:00 PM",
    status: "Active",
    scannedAt: "Not Scanned",
    gate: "Main Gate",
  },
  {
    id: "QR-2026-002",
    outpassId: "OP-2026-002",
    studentName: "Priya Sharma",
    rollNumber: "22CSD102",
    hostel: "Girls Hostel",
    room: "G-105",
    purpose: "Medical Appointment",
    generatedAt: "01 Dec 2026, 08:30 AM",
    validUntil: "01 Dec 2026, 04:00 PM",
    status: "Used",
    scannedAt: "01 Dec 2026, 10:20 AM",
    gate: "Main Gate",
  },
  {
    id: "QR-2026-003",
    outpassId: "OP-2026-003",
    studentName: "Arjun Reddy",
    rollNumber: "22CSD103",
    hostel: "Boys Hostel",
    room: "B-301",
    purpose: "Family Function",
    generatedAt: "30 Nov 2026, 11:00 AM",
    validUntil: "30 Nov 2026, 08:00 PM",
    status: "Expired",
    scannedAt: "Not Scanned",
    gate: "Main Gate",
  },
  {
    id: "QR-2026-004",
    outpassId: "OP-2026-004",
    studentName: "Sneha Patel",
    rollNumber: "22CSD104",
    hostel: "Girls Hostel",
    room: "G-202",
    purpose: "Personal Work",
    generatedAt: "01 Dec 2026, 10:00 AM",
    validUntil: "01 Dec 2026, 07:00 PM",
    status: "Active",
    scannedAt: "Not Scanned",
    gate: "North Gate",
  },
  {
    id: "QR-2026-005",
    outpassId: "OP-2026-005",
    studentName: "Kiran Kumar",
    rollNumber: "22CSD105",
    hostel: "Boys Hostel",
    room: "B-110",
    purpose: "Shopping",
    generatedAt: "29 Nov 2026, 09:00 AM",
    validUntil: "29 Nov 2026, 05:00 PM",
    status: "Revoked",
    scannedAt: "Not Scanned",
    gate: "Main Gate",
  },
  {
    id: "QR-2026-006",
    outpassId: "OP-2026-006",
    studentName: "Anjali Rao",
    rollNumber: "22CSD106",
    hostel: "Girls Hostel",
    room: "G-305",
    purpose: "Medical Appointment",
    generatedAt: "01 Dec 2026, 11:15 AM",
    validUntil: "01 Dec 2026, 08:00 PM",
    status: "Active",
    scannedAt: "Not Scanned",
    gate: "Main Gate",
  },
  {
    id: "QR-2026-007",
    outpassId: "OP-2026-007",
    studentName: "Vamsi Krishna",
    rollNumber: "22CSD107",
    hostel: "Boys Hostel",
    room: "B-402",
    purpose: "Personal Work",
    generatedAt: "28 Nov 2026, 08:00 AM",
    validUntil: "28 Nov 2026, 06:00 PM",
    status: "Used",
    scannedAt: "28 Nov 2026, 09:45 AM",
    gate: "South Gate",
  },
];

const statusStyles = {
  Active: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Used: "bg-blue-50 text-blue-700 border-blue-200",
  Expired: "bg-amber-50 text-amber-700 border-amber-200",
  Revoked: "bg-red-50 text-red-700 border-red-200",
};

const statusIcons = {
  Active: ShieldCheck,
  Used: CheckCircle,
  Expired: Clock,
  Revoked: ShieldAlert,
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-[#123C78] focus:ring-4 focus:ring-blue-100";

function StatusBadge({ status }) {
  const Icon = statusIcons[status] || Clock;

  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${
        statusStyles[status] || statusStyles.Active
      }`}
    >
      <Icon size={13} />
      {status}
    </span>
  );
}

function StatCard({ title, value, icon: Icon, color, description }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-800">
            {value}
          </h3>
          <p className="mt-1 text-xs text-slate-400">{description}</p>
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

function QrRecordCard({ record, onView }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="shrink-0 rounded-xl bg-blue-50 p-2.5 text-[#123C78]">
            <QrCode size={21} />
          </div>

          <div className="min-w-0">
            <p className="break-all text-sm font-bold text-[#123C78]">
              {record.id}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Outpass: {record.outpassId}
            </p>
          </div>
        </div>

        <StatusBadge status={record.status} />
      </div>

      <div className="my-4 h-px bg-slate-100" />

      <div className="flex items-start gap-3">
        <div className="rounded-xl bg-slate-100 p-2.5 text-slate-600">
          <User size={19} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-slate-800">
            {record.studentName}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {record.rollNumber}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {record.hostel} · Room {record.room}
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-xs text-slate-400">Purpose</p>
          <p className="mt-1 text-sm font-semibold text-slate-700">
            {record.purpose}
          </p>
        </div>

        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-xs text-slate-400">Gate</p>
          <p className="mt-1 text-sm font-semibold text-slate-700">
            {record.gate}
          </p>
        </div>

        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-xs text-slate-400">Generated At</p>
          <p className="mt-1 text-sm font-semibold text-slate-700">
            {record.generatedAt}
          </p>
        </div>

        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-xs text-slate-400">Valid Until</p>
          <p className="mt-1 text-sm font-semibold text-slate-700">
            {record.validUntil}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <div>
          <p className="text-xs text-slate-400">Scan Status</p>
          <p className="mt-1 text-xs font-semibold text-slate-600">
            {record.scannedAt === "Not Scanned"
              ? "Not Scanned"
              : "Scanned"}
          </p>
        </div>

        <button
          onClick={() => onView(record)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#123C78] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#0d2f61] hover:shadow-md"
        >
          <Eye size={15} />
          View Details
        </button>
      </div>
    </div>
  );
}

export default function QrCodesRecords() {
  const [records, setRecords] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [hostelFilter, setHostelFilter] = useState("All");
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [showFilters, setShowFilters] = useState(false);

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const query = search.trim().toLowerCase();

      const matchesSearch =
        record.id.toLowerCase().includes(query) ||
        record.outpassId.toLowerCase().includes(query) ||
        record.studentName.toLowerCase().includes(query) ||
        record.rollNumber.toLowerCase().includes(query) ||
        record.hostel.toLowerCase().includes(query);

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

  const safePage = Math.min(currentPage, totalPages);

  useEffect(() => {
    if (currentPage !== safePage) {
      setCurrentPage(safePage);
    }
  }, [currentPage, safePage]);

  const paginatedRecords = filteredRecords.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const total = records.length;
  const activeCount = records.filter((r) => r.status === "Active").length;
  const usedCount = records.filter((r) => r.status === "Used").length;
  const expiredRevokedCount = records.filter(
    (r) => r.status === "Expired" || r.status === "Revoked"
  ).length;

  const stats = [
    {
      title: "Total QR Codes",
      value: total,
      description: "All generated records",
      icon: QrCode,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Active QR Codes",
      value: activeCount,
      description: "Currently active records",
      icon: ShieldCheck,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Used QR Codes",
      value: usedCount,
      description: "Already scanned records",
      icon: CheckCircle,
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Expired / Revoked",
      value: expiredRevokedCount,
      description: "Inactive QR records",
      icon: ShieldAlert,
      color: "bg-amber-50 text-amber-600",
    },
  ];

  const hasActiveFilters =
    search !== "" || statusFilter !== "All" || hostelFilter !== "All";

  const updateStatus = (id, newStatus) => {
    setRecords((previous) =>
      previous.map((record) =>
        record.id === id ? { ...record, status: newStatus } : record
      )
    );

    setSelectedRecord((previous) =>
      previous?.id === id
        ? { ...previous, status: newStatus }
        : previous
    );
  };

  const exportCSV = () => {
    if (filteredRecords.length === 0) {
      alert("No records available to export.");
      return;
    }

    const headers = [
      "QR ID",
      "Outpass ID",
      "Student Name",
      "Roll Number",
      "Hostel",
      "Room",
      "Purpose",
      "Generated At",
      "Valid Until",
      "Status",
      "Scanned At",
      "Gate",
    ];

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const rows = filteredRecords.map((record) => [
      record.id,
      record.outpassId,
      record.studentName,
      record.rollNumber,
      record.hostel,
      record.room,
      record.purpose,
      record.generatedAt,
      record.validUntil,
      record.status,
      record.scannedAt,
      record.gate,
    ]);

    const csvContent = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\r\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "qr-code-records.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setHostelFilter("All");
    setCurrentPage(1);
  };

  const changeStatus = (status) => {
    setStatusFilter(status);
    setCurrentPage(1);
  };

  const openDetails = (record) => {
    setSelectedRecord(record);
  };

  const closeDetails = () => {
    setSelectedRecord(null);
  };

  return (
    <div className="qr-records-page min-h-full w-full min-w-0 bg-[#F5F7FB] p-3 sm:p-5 lg:p-7 xl:p-8">
      <div className="mx-auto max-w-[1600px] space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 sm:text-sm">
              <QrCode size={16} className="text-[#123C78]" />
              <span>Super Admin</span>
              <span>/</span>
              <span className="text-[#123C78]">QR Code Records</span>
            </div>

            <h1 className="mt-2 text-xl font-bold tracking-tight text-slate-800 sm:text-2xl lg:text-3xl">
              QR Code Records
            </h1>

            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Monitor and manage generated student outpass QR codes.
            </p>
          </div>

          <button
            onClick={exportCSV}
            disabled={filteredRecords.length === 0}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#123C78] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-900/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0d2f61] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            <Download size={18} />
            Export CSV
          </button>
        </div>

        {/* Demo Notice */}
        <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 px-4 py-4 text-sm text-blue-800">
          <AlertCircle size={19} className="mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold">Demo Mode</p>
            <p className="mt-1 text-xs leading-5 text-blue-700 sm:text-sm">
              QR records and status changes are stored only in temporary React
              state. Real QR generation, scanning and backend validation are
              not connected.
            </p>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>

        {/* Records Section */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-4 sm:p-5 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-bold text-slate-800">
                Generated QR Code Records
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Search and manage student QR code records.
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative min-w-0 sm:w-72">
                <Search
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search QR, student, roll no..."
                  aria-label="Search QR records"
                  className={`${inputClass} pl-10`}
                />
              </div>

              <button
                onClick={() => setShowFilters((previous) => !previous)}
                aria-expanded={showFilters}
                className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-all ${
                  showFilters
                    ? "border-blue-200 bg-blue-50 text-[#123C78]"
                    : "border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Filter size={16} />
                Filters
                {(statusFilter !== "All" || hostelFilter !== "All") && (
                  <span className="h-2 w-2 rounded-full bg-blue-600" />
                )}
              </button>
            </div>
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="grid grid-cols-1 gap-4 border-b border-slate-100 bg-slate-50 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                  QR Code Status
                </label>

                <select
                  value={statusFilter}
                  onChange={(e) => changeStatus(e.target.value)}
                  className={inputClass}
                >
                  <option value="All">All Statuses</option>
                  <option value="Active">Active</option>
                  <option value="Used">Used</option>
                  <option value="Expired">Expired</option>
                  <option value="Revoked">Revoked</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                  Hostel
                </label>

                <select
                  value={hostelFilter}
                  onChange={(e) => {
                    setHostelFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className={inputClass}
                >
                  <option value="All">All Hostels</option>
                  <option value="Boys Hostel">Boys Hostel</option>
                  <option value="Girls Hostel">Girls Hostel</option>
                </select>
              </div>

              <div className="flex items-end">
                <button
                  onClick={resetFilters}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-[#123C78]"
                >
                  <RefreshCw size={15} />
                  Reset Filters
                </button>
              </div>
            </div>
          )}

          {/* Results summary */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-4 py-3 sm:px-5">
            <p className="text-xs text-slate-500">
              Showing{" "}
              <span className="font-semibold text-slate-700">
                {filteredRecords.length}
              </span>{" "}
              matching QR record(s)
            </p>

            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="text-xs font-semibold text-[#123C78] transition hover:underline"
              >
                Clear all filters
              </button>
            )}
          </div>

          {/* Mobile and Tablet Cards */}
          <div className="grid grid-cols-1 gap-3 p-3 lg:hidden sm:p-4">
            {paginatedRecords.map((record) => (
              <QrRecordCard
                key={record.id}
                record={record}
                onView={openDetails}
              />
            ))}

            {paginatedRecords.length === 0 && (
              <div className="px-4 py-12 text-center">
                <QrCode size={36} className="mx-auto text-slate-300" />
                <h3 className="mt-3 font-bold text-slate-700">
                  No QR code records found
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
            <table className="w-full min-w-[1100px] text-left">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">QR Code ID</th>
                  <th className="px-5 py-4 font-semibold">Student Details</th>
                  <th className="px-5 py-4 font-semibold">Outpass ID</th>
                  <th className="px-5 py-4 font-semibold">Generated At</th>
                  <th className="px-5 py-4 font-semibold">Valid Until</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-center font-semibold">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {paginatedRecords.map((record) => (
                  <tr
                    key={record.id}
                    className="transition-colors duration-200 hover:bg-blue-50/40"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2.5">
                        <div className="rounded-xl bg-blue-50 p-2.5 text-[#123C78]">
                          <QrCode size={19} />
                        </div>
                        <span className="text-sm font-bold text-[#123C78]">
                          {record.id}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-slate-800">
                        {record.studentName}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {record.rollNumber}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {record.hostel} · {record.room}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm font-medium text-slate-600">
                      {record.outpassId}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {record.generatedAt}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {record.validUntil}
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={record.status} />
                    </td>

                    <td className="px-5 py-4 text-center">
                      <button
                        onClick={() => openDetails(record)}
                        title="View Details"
                        aria-label={`View ${record.id} details`}
                        className="rounded-xl border border-slate-200 p-2.5 text-slate-500 transition-all hover:scale-105 hover:border-blue-200 hover:bg-blue-50 hover:text-[#123C78]"
                      >
                        <Eye size={17} />
                      </button>
                    </td>
                  </tr>
                ))}

                {paginatedRecords.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-5 py-14 text-center">
                      <QrCode
                        className="mx-auto text-slate-300"
                        size={36}
                      />
                      <p className="mt-3 font-semibold text-slate-600">
                        No QR code records found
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
                aria-label="Rows per page"
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 outline-none focus:border-[#123C78]"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
              </select>

              <span>
                Showing{" "}
                {filteredRecords.length === 0
                  ? 0
                  : (safePage - 1) * pageSize + 1}
                {" - "}
                {Math.min(
                  safePage * pageSize,
                  filteredRecords.length
                )}
                {" of "}
                {filteredRecords.length}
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

        <p className="text-center text-xs text-slate-400">
          Hostel Outpass Management System · QR Code Records
        </p>
      </div>

      {/* QR Details Modal */}
      {selectedRecord && (
        <div
          className="qr-modal-overlay fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/55 p-3 backdrop-blur-sm sm:p-5"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeDetails();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="qr-modal-title"
            className="qr-modal-panel my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <div className="shrink-0 rounded-xl bg-blue-50 p-2.5 text-[#123C78]">
                  <QrCode size={23} />
                </div>

                <div className="min-w-0">
                  <h2
                    id="qr-modal-title"
                    className="font-bold text-slate-800"
                  >
                    QR Code Details
                  </h2>
                  <p className="mt-1 break-all text-xs text-slate-500">
                    {selectedRecord.id}
                  </p>
                </div>
              </div>

              <button
                onClick={closeDetails}
                aria-label="Close details"
                className="shrink-0 rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            <div className="max-h-[72vh] space-y-5 overflow-y-auto p-4 sm:p-6">
              {/* QR Preview */}
              <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 sm:p-7">
                <div className="rounded-2xl bg-white p-5 shadow-sm">
                  <QrCode
                    size={105}
                    strokeWidth={1.5}
                    className="text-[#123C78]"
                  />
                </div>

                <p className="mt-3 text-sm font-bold text-slate-800">
                  {selectedRecord.id}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Demo QR reference — not scannable
                </p>

                <div className="mt-3">
                  <StatusBadge status={selectedRecord.status} />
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
                    value={selectedRecord.studentName}
                  />
                  <DetailItem
                    label="Roll Number"
                    value={selectedRecord.rollNumber}
                  />
                  <DetailItem
                    label="Hostel"
                    value={selectedRecord.hostel}
                  />
                  <DetailItem
                    label="Room Number"
                    value={selectedRecord.room}
                  />
                  <DetailItem
                    label="Outpass ID"
                    value={selectedRecord.outpassId}
                  />
                  <DetailItem
                    label="Purpose"
                    value={selectedRecord.purpose}
                  />
                </div>
              </section>

              {/* QR Information */}
              <section>
                <h3 className="mb-3 flex items-center gap-2 font-bold text-slate-800">
                  <CalendarDays size={18} className="text-[#123C78]" />
                  QR Code Information
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <DetailItem
                    label="Generated At"
                    value={selectedRecord.generatedAt}
                  />
                  <DetailItem
                    label="Valid Until"
                    value={selectedRecord.validUntil}
                  />
                  <DetailItem
                    label="Scanned At"
                    value={selectedRecord.scannedAt}
                  />
                  <DetailItem
                    label="Gate"
                    value={selectedRecord.gate}
                  />
                </div>
              </section>

              {/* Scan Status */}
              <section className="rounded-2xl border border-slate-200 p-4">
                <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-800">
                  <MapPin size={17} className="text-[#123C78]" />
                  Gate Scan Information
                </h3>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-slate-400">Scan Status</p>
                    <p className="mt-1 text-sm font-semibold text-slate-700">
                      {selectedRecord.scannedAt === "Not Scanned"
                        ? "Not Scanned"
                        : "Scanned"}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                      selectedRecord.scannedAt === "Not Scanned"
                        ? "bg-amber-50 text-amber-700"
                        : "bg-emerald-50 text-emerald-700"
                    }`}
                  >
                    {selectedRecord.scannedAt === "Not Scanned"
                      ? "Awaiting Scan"
                      : "Scan Recorded"}
                  </span>
                </div>
              </section>

              {/* Revoke Information */}
              {selectedRecord.status === "Revoked" && (
                <div className="flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4">
                  <ShieldAlert
                    size={19}
                    className="mt-0.5 shrink-0 text-red-600"
                  />
                  <div>
                    <p className="text-sm font-bold text-red-700">
                      QR Code Revoked
                    </p>
                    <p className="mt-1 text-xs leading-5 text-red-600">
                      This QR code has been revoked and is marked as inactive
                      in this demo interface.
                    </p>
                  </div>
                </div>
              )}

              {selectedRecord.status === "Active" && (
                <div className="rounded-xl border border-red-100 bg-red-50 p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle
                      size={18}
                      className="mt-0.5 shrink-0 text-red-600"
                    />
                    <div>
                      <p className="text-sm font-semibold text-red-700">
                        Revoke this QR code?
                      </p>
                      <p className="mt-1 text-xs leading-5 text-red-600">
                        Revoking changes this record's status to Revoked.
                        This action only updates the local demo state.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      updateStatus(selectedRecord.id, "Revoked")
                    }
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                  >
                    <Ban size={17} />
                    Revoke QR Code
                  </button>
                </div>
              )}

              {selectedRecord.status === "Used" && (
                <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
                  <CheckCircle
                    size={19}
                    className="mt-0.5 shrink-0 text-blue-600"
                  />
                  <div>
                    <p className="text-sm font-bold text-blue-700">
                      QR Code Already Used
                    </p>
                    <p className="mt-1 text-xs leading-5 text-blue-600">
                      This record has a scan timestamp and is marked as Used.
                    </p>
                  </div>
                </div>
              )}

              {selectedRecord.status === "Expired" && (
                <div className="flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50 p-4">
                  <Clock
                    size={19}
                    className="mt-0.5 shrink-0 text-amber-600"
                  />
                  <div>
                    <p className="text-sm font-bold text-amber-700">
                      QR Code Expired
                    </p>
                    <p className="mt-1 text-xs leading-5 text-amber-600">
                      The validity period for this QR code has ended.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="border-t border-slate-100 px-4 py-4 sm:px-6">
              <button
                onClick={closeDetails}
                className="w-full rounded-xl bg-[#123C78] py-3 text-sm font-semibold text-white transition-all hover:bg-[#0d2f61] hover:shadow-lg"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Local Responsive Animations */}
      <style>{`
        .qr-records-page {
          animation: qrPageEnter 0.35s ease-out;
        }

        .qr-modal-overlay {
          animation: qrOverlayEnter 0.2s ease-out;
        }

        .qr-modal-panel {
          animation: qrModalEnter 0.25s ease-out;
        }

        @keyframes qrPageEnter {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes qrOverlayEnter {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes qrModalEnter {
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
          .qr-records-page {
            padding: 12px;
          }
        }

        @media (min-width: 641px) and (max-width: 1023px) {
          .qr-records-page {
            padding: 20px;
          }
        }

        @media (min-width: 1024px) {
          .qr-records-page {
            padding: 28px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .qr-records-page,
          .qr-modal-overlay,
          .qr-modal-panel {
            animation: none !important;
          }

          .qr-records-page *,
          .qr-records-page *::before,
          .qr-records-page *::after {
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
}
