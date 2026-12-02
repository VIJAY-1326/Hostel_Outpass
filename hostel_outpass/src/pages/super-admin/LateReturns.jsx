
import React, { useMemo, useState, useEffect } from "react";
import {
  Search,
  Download,
  Eye,
  X,
  Clock,
  AlertTriangle,
  CheckCircle,
  ShieldAlert,
  RefreshCw,
  Filter,
  ChevronLeft,
  ChevronRight,
  Phone,
  MapPin,
  Calendar,
  User,
  Check,
} from "lucide-react";

const initialRecords = [
  {
    id: "LR-2026-001",
    outpassId: "OP-2026-001",
    studentName: "Rahul Kumar",
    rollNumber: "22CSD101",
    hostel: "Boys Hostel",
    room: "B-204",
    phone: "9876543210",
    parentPhone: "9876501234",
    departureTime: "01 Dec 2026, 09:00 AM",
    expectedReturn: "01 Dec 2026, 01:00 PM",
    actualReturn: "Not Returned",
    lateMinutes: 120,
    severity: "Critical",
    status: "Pending",
    gate: "Main Gate",
    remarks: "Student has not returned within the expected time.",
  },
  {
    id: "LR-2026-002",
    outpassId: "OP-2026-002",
    studentName: "Priya Sharma",
    rollNumber: "22CSD102",
    hostel: "Girls Hostel",
    room: "G-105",
    phone: "9876543211",
    parentPhone: "9876501235",
    departureTime: "01 Dec 2026, 08:30 AM",
    expectedReturn: "01 Dec 2026, 12:00 PM",
    actualReturn: "01 Dec 2026, 12:45 PM",
    lateMinutes: 45,
    severity: "Medium",
    status: "Resolved",
    gate: "Main Gate",
    remarks: "Student returned late. Caretaker informed.",
  },
  {
    id: "LR-2026-003",
    outpassId: "OP-2026-003",
    studentName: "Arjun Reddy",
    rollNumber: "22CSD103",
    hostel: "Boys Hostel",
    room: "B-301",
    phone: "9876543212",
    parentPhone: "9876501236",
    departureTime: "30 Nov 2026, 10:00 AM",
    expectedReturn: "30 Nov 2026, 05:00 PM",
    actualReturn: "Not Returned",
    lateMinutes: 180,
    severity: "Critical",
    status: "Pending",
    gate: "North Gate",
    remarks: "Parent and hostel administration contacted.",
  },
  {
    id: "LR-2026-004",
    outpassId: "OP-2026-004",
    studentName: "Sneha Patel",
    rollNumber: "22CSD104",
    hostel: "Girls Hostel",
    room: "G-202",
    phone: "9876543213",
    parentPhone: "9876501237",
    departureTime: "01 Dec 2026, 11:00 AM",
    expectedReturn: "01 Dec 2026, 02:00 PM",
    actualReturn: "Not Returned",
    lateMinutes: 30,
    severity: "Low",
    status: "Pending",
    gate: "Main Gate",
    remarks: "Awaiting student return confirmation.",
  },
  {
    id: "LR-2026-005",
    outpassId: "OP-2026-005",
    studentName: "Kiran Kumar",
    rollNumber: "22CSD105",
    hostel: "Boys Hostel",
    room: "B-110",
    phone: "9876543214",
    parentPhone: "9876501238",
    departureTime: "29 Nov 2026, 09:00 AM",
    expectedReturn: "29 Nov 2026, 04:00 PM",
    actualReturn: "29 Nov 2026, 04:30 PM",
    lateMinutes: 30,
    severity: "Low",
    status: "Resolved",
    gate: "South Gate",
    remarks: "Returned safely. Delay recorded.",
  },
  {
    id: "LR-2026-006",
    outpassId: "OP-2026-006",
    studentName: "Anjali Rao",
    rollNumber: "22CSD106",
    hostel: "Girls Hostel",
    room: "G-305",
    phone: "9876543215",
    parentPhone: "9876501239",
    departureTime: "01 Dec 2026, 08:00 AM",
    expectedReturn: "01 Dec 2026, 11:00 AM",
    actualReturn: "Not Returned",
    lateMinutes: 90,
    severity: "High",
    status: "Pending",
    gate: "Main Gate",
    remarks: "Follow-up required from hostel caretaker.",
  },
  {
    id: "LR-2026-007",
    outpassId: "OP-2026-007",
    studentName: "Vamsi Krishna",
    rollNumber: "22CSD107",
    hostel: "Boys Hostel",
    room: "B-402",
    phone: "9876543216",
    parentPhone: "9876501240",
    departureTime: "28 Nov 2026, 08:00 AM",
    expectedReturn: "28 Nov 2026, 05:00 PM",
    actualReturn: "28 Nov 2026, 06:15 PM",
    lateMinutes: 75,
    severity: "Medium",
    status: "Resolved",
    gate: "Main Gate",
    remarks: "Student returned and explanation recorded.",
  },
];

const severityStyles = {
  Low: "bg-blue-50 text-blue-700 border-blue-200",
  Medium: "bg-amber-50 text-amber-700 border-amber-200",
  High: "bg-orange-50 text-orange-700 border-orange-200",
  Critical: "bg-red-50 text-red-700 border-red-200",
};

const statusStyles = {
  Pending: "bg-red-50 text-red-700 border-red-200",
  Resolved: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-700 outline-none transition-all duration-200 focus:border-[#123C78] focus:ring-4 focus:ring-blue-100";

function StatCard({ title, value, icon: Icon, color, subtitle }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-800">
            {value}
          </h2>
          <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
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

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${statusStyles[status]}`}
    >
      {status === "Resolved" ? (
        <CheckCircle size={13} />
      ) : (
        <Clock size={13} />
      )}
      {status}
    </span>
  );
}

function SeverityBadge({ severity }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${severityStyles[severity]}`}
    >
      {severity === "Critical" && <ShieldAlert size={13} />}
      {severity === "High" && <AlertTriangle size={13} />}
      {severity}
    </span>
  );
}

function DetailItem({ label, value, icon: Icon }) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-100 bg-slate-50/70 p-3">
      <div className="flex items-center gap-2 text-xs text-slate-400">
        {Icon && <Icon size={14} />}
        {label}
      </div>
      <p className="mt-2 break-words text-sm font-semibold text-slate-700">
        {value}
      </p>
    </div>
  );
}

export default function LateReturns() {
  const [records, setRecords] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [hostelFilter, setHostelFilter] = useState("All");
  const [severityFilter, setSeverityFilter] = useState("All");
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 5;

  const filteredRecords = useMemo(() => {
    const query = search.toLowerCase().trim();

    return records.filter((record) => {
      const matchesSearch =
        record.id.toLowerCase().includes(query) ||
        record.outpassId.toLowerCase().includes(query) ||
        record.studentName.toLowerCase().includes(query) ||
        record.rollNumber.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || record.status === statusFilter;

      const matchesHostel =
        hostelFilter === "All" || record.hostel === hostelFilter;

      const matchesSeverity =
        severityFilter === "All" ||
        record.severity === severityFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesHostel &&
        matchesSeverity
      );
    });
  }, [records, search, statusFilter, hostelFilter, severityFilter]);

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

  const pendingCount = records.filter(
    (r) => r.status === "Pending"
  ).length;

  const resolvedCount = records.filter(
    (r) => r.status === "Resolved"
  ).length;

  const criticalCount = records.filter(
    (r) => r.severity === "Critical" && r.status === "Pending"
  ).length;

  const stats = [
    {
      title: "Total Late Returns",
      value: records.length,
      subtitle: "All recorded cases",
      icon: Clock,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Pending Cases",
      value: pendingCount,
      subtitle: "Require follow-up",
      icon: AlertTriangle,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Resolved Cases",
      value: resolvedCount,
      subtitle: "Successfully closed",
      icon: CheckCircle,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Critical Cases",
      value: criticalCount,
      subtitle: "Pending critical cases",
      icon: ShieldAlert,
      color: "bg-red-50 text-red-600",
    },
  ];

  const updateStatus = (id) => {
    setRecords((previous) =>
      previous.map((record) =>
        record.id === id
          ? { ...record, status: "Resolved" }
          : record
      )
    );

    setSelectedRecord((previous) =>
      previous?.id === id
        ? { ...previous, status: "Resolved" }
        : previous
    );
  };

  const exportCSV = () => {
    if (filteredRecords.length === 0) {
      window.alert("No records available to export.");
      return;
    }

    const headers = [
      "Late Return ID",
      "Outpass ID",
      "Student Name",
      "Roll Number",
      "Hostel",
      "Room",
      "Student Phone",
      "Parent Phone",
      "Departure Time",
      "Expected Return",
      "Actual Return",
      "Late Minutes",
      "Severity",
      "Status",
      "Gate",
      "Remarks",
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
      record.phone,
      record.parentPhone,
      record.departureTime,
      record.expectedReturn,
      record.actualReturn,
      record.lateMinutes,
      record.severity,
      record.status,
      record.gate,
      record.remarks,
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
    link.download = "late-returns.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setHostelFilter("All");
    setSeverityFilter("All");
    setCurrentPage(1);
  };

  const openDetails = (record) => {
    setSelectedRecord(record);
  };

  const closeDetails = () => {
    setSelectedRecord(null);
  };

  const LateReturnCard = ({ record }) => (
    <div className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-3 text-[#123C78] transition-transform group-hover:scale-110">
            <User size={20} />
          </div>
          <div className="min-w-0">
            <h3 className="truncate font-bold text-slate-800">
              {record.studentName}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              {record.rollNumber}
            </p>
          </div>
        </div>
        <StatusBadge status={record.status} />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <SeverityBadge severity={record.severity} />
        <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
          {record.id}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <DetailItem label="Outpass ID" value={record.outpassId} />
        <DetailItem label="Hostel" value={record.hostel} />
        <DetailItem label="Room" value={record.room} />
        <DetailItem
          label="Expected Return"
          value={record.expectedReturn}
          icon={Calendar}
        />
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl bg-red-50 px-4 py-3">
        <div>
          <p className="text-xs text-red-500">Late Duration</p>
          <p className="mt-1 text-lg font-bold text-red-700">
            {record.lateMinutes} minutes
          </p>
        </div>
        <Clock size={22} className="text-red-400" />
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs text-slate-400">{record.gate}</span>
        <button
          onClick={() => openDetails(record)}
          className="flex items-center gap-2 rounded-xl bg-blue-50 px-4 py-2 text-sm font-semibold text-[#123C78] transition hover:bg-[#123C78] hover:text-white"
        >
          <Eye size={16} />
          View Details
        </button>
      </div>
    </div>
  );

  return (
    <div className="late-returns-page min-h-full bg-[#F5F7FB] p-3 sm:p-5 lg:p-7 xl:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Page Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500 sm:text-sm">
              <span>Super Admin</span>
              <span>/</span>
              <span className="text-[#123C78]">Late Returns</span>
            </div>

            <h1 className="mt-2 text-xl font-bold tracking-tight text-slate-800 sm:text-2xl lg:text-3xl">
              Late Return Monitoring
            </h1>

            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Monitor students who have not returned within their approved
              outpass time.
            </p>
          </div>

          <button
            onClick={exportCSV}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#123C78] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-900/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0d2e5e] hover:shadow-lg sm:w-auto"
          >
            <Download size={17} />
            Export CSV
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>

        {/* Late Return Records */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-200 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-bold text-slate-800">
                Late Return Records
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Track delayed student returns and follow-up status.
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative min-w-0 flex-1">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search student, roll no, ID..."
                  className={`${inputClass} pl-9 sm:w-72`}
                />
              </div>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                  showFilters
                    ? "border-blue-200 bg-blue-50 text-[#123C78]"
                    : "border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Filter size={16} />
                Filters
              </button>
            </div>
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="grid grid-cols-1 gap-4 border-b border-slate-200 bg-slate-50 p-4 sm:grid-cols-2 lg:grid-cols-4 sm:p-5">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                  Status
                </label>
                <select
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className={inputClass}
                >
                  <option value="All">All Statuses</option>
                  <option value="Pending">Pending</option>
                  <option value="Resolved">Resolved</option>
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

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                  Severity
                </label>
                <select
                  value={severityFilter}
                  onChange={(e) => {
                    setSeverityFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className={inputClass}
                >
                  <option value="All">All Severities</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
              </div>

              <div className="flex items-end">
                <button
                  onClick={resetFilters}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
                >
                  <RefreshCw size={15} />
                  Reset Filters
                </button>
              </div>
            </div>
          )}

          {/* Result Count */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-5">
            <p className="text-xs text-slate-500">
              Showing {filteredRecords.length} matching records
            </p>
            {(search ||
              statusFilter !== "All" ||
              hostelFilter !== "All" ||
              severityFilter !== "All") && (
              <button
                onClick={resetFilters}
                className="text-xs font-semibold text-[#123C78] hover:underline"
              >
                Clear all filters
              </button>
            )}
          </div>

          {/* Mobile and Tablet Cards */}
          <div className="grid grid-cols-1 gap-4 px-4 pb-4 md:grid-cols-2 lg:hidden">
            {paginatedRecords.map((record) => (
              <LateReturnCard key={record.id} record={record} />
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full min-w-[1100px] text-left">
              <thead className="bg-slate-50">
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                  <th className="px-5 py-4 font-semibold">Student</th>
                  <th className="px-5 py-4 font-semibold">Outpass ID</th>
                  <th className="px-5 py-4 font-semibold">Hostel</th>
                  <th className="px-5 py-4 font-semibold">Expected Return</th>
                  <th className="px-5 py-4 font-semibold">Late Duration</th>
                  <th className="px-5 py-4 font-semibold">Severity</th>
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
                      <p className="text-sm font-semibold text-slate-800">
                        {record.studentName}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {record.rollNumber}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm font-semibold text-[#123C78]">
                      {record.outpassId}
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm text-slate-700">
                        {record.hostel}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Room {record.room}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {record.expectedReturn}
                    </td>

                    <td className="px-5 py-4">
                      <span className="text-sm font-bold text-red-600">
                        {record.lateMinutes} mins
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <SeverityBadge severity={record.severity} />
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={record.status} />
                    </td>

                    <td className="px-5 py-4 text-center">
                      <button
                        onClick={() => openDetails(record)}
                        title="View Details"
                        className="rounded-xl border border-slate-200 p-2.5 text-slate-600 transition-all hover:scale-110 hover:border-[#123C78] hover:bg-blue-50 hover:text-[#123C78]"
                      >
                        <Eye size={17} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {paginatedRecords.length === 0 && (
            <div className="px-5 py-12 text-center">
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <Clock size={28} />
              </div>
              <p className="font-semibold text-slate-700">
                No late return records found
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Try changing your search or filters.
              </p>
              <button
                onClick={resetFilters}
                className="mt-4 text-sm font-semibold text-[#123C78] hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}

          {/* Pagination */}
          <div className="flex flex-col gap-3 border-t border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <p className="text-xs text-slate-500 sm:text-sm">
              Showing{" "}
              <span className="font-semibold text-slate-700">
                {filteredRecords.length === 0
                  ? 0
                  : (safePage - 1) * pageSize + 1}
              </span>
              {" "}to{" "}
              <span className="font-semibold text-slate-700">
                {Math.min(safePage * pageSize, filteredRecords.length)}
              </span>
              {" "}of{" "}
              <span className="font-semibold text-slate-700">
                {filteredRecords.length}
              </span>
              {" "}records
            </p>

            <div className="flex items-center justify-between gap-2 sm:justify-end">
              <button
                disabled={safePage === 1}
                onClick={() =>
                  setCurrentPage((p) => Math.max(1, p - 1))
                }
                aria-label="Previous page"
                className="rounded-xl border border-slate-200 p-2.5 text-slate-600 transition hover:bg-blue-50 hover:text-[#123C78] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={17} />
              </button>

              <span className="px-3 text-sm font-medium text-slate-600">
                Page {safePage} of {totalPages}
              </span>

              <button
                disabled={safePage >= totalPages}
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                aria-label="Next page"
                className="rounded-xl border border-slate-200 p-2.5 text-slate-600 transition hover:bg-blue-50 hover:text-[#123C78] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </div>

        <p className="text-xs leading-5 text-slate-400">
          Demo interface only. Records and status updates are stored in
          temporary React state. Live gate tracking and parent notifications
          are not connected.
        </p>
      </div>

      {/* Details Modal */}
      {selectedRecord && (
        <div
          className="late-modal-overlay fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/55 p-3 backdrop-blur-sm sm:p-5"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeDetails();
          }}
        >
          <div className="late-modal-panel my-auto max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/95 p-4 backdrop-blur sm:p-5">
              <div>
                <h2 className="font-bold text-slate-800">
                  Late Return Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {selectedRecord.id}
                </p>
              </div>

              <button
                onClick={closeDetails}
                aria-label="Close details"
                className="rounded-xl p-2 text-slate-500 transition hover:rotate-90 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-4 sm:p-6">
              {/* Student Information */}
              <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-blue-50 p-4">
                <div className="rounded-xl bg-white p-3 text-[#123C78] shadow-sm">
                  <User size={25} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-slate-800">
                    {selectedRecord.studentName}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {selectedRecord.rollNumber} · {selectedRecord.hostel}
                  </p>
                </div>

                <StatusBadge status={selectedRecord.status} />
              </div>

              {/* Contact */}
              <div>
                <h3 className="mb-3 text-sm font-bold text-slate-800">
                  Contact Information
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <DetailItem
                    label="Student Phone"
                    value={selectedRecord.phone}
                    icon={Phone}
                  />
                  <DetailItem
                    label="Parent Phone"
                    value={selectedRecord.parentPhone}
                    icon={Phone}
                  />
                </div>
              </div>

              {/* Outpass Information */}
              <div>
                <h3 className="mb-3 text-sm font-bold text-slate-800">
                  Outpass Information
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <DetailItem
                    label="Outpass ID"
                    value={selectedRecord.outpassId}
                  />
                  <DetailItem
                    label="Room Number"
                    value={selectedRecord.room}
                  />
                  <DetailItem
                    label="Departure Time"
                    value={selectedRecord.departureTime}
                    icon={Calendar}
                  />
                  <DetailItem
                    label="Expected Return"
                    value={selectedRecord.expectedReturn}
                    icon={Calendar}
                  />
                  <DetailItem
                    label="Actual Return"
                    value={selectedRecord.actualReturn}
                    icon={Clock}
                  />
                  <DetailItem
                    label="Gate"
                    value={selectedRecord.gate}
                    icon={MapPin}
                  />
                </div>
              </div>

              {/* Delay Information */}
              <div className="rounded-2xl border border-red-100 bg-red-50 p-4">
                <div className="flex items-center gap-2 text-red-700">
                  <AlertTriangle size={18} />
                  <h3 className="text-sm font-bold">
                    Late Return Information
                  </h3>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-red-500">
                      Recorded Delay
                    </p>
                    <p className="mt-1 text-2xl font-bold text-red-700">
                      {selectedRecord.lateMinutes} minutes
                    </p>
                  </div>

                  <SeverityBadge severity={selectedRecord.severity} />
                </div>
              </div>

              {/* Remarks */}
              <div className="rounded-xl border border-slate-200 p-4">
                <h3 className="mb-2 text-sm font-bold text-slate-800">
                  Remarks / Follow-up
                </h3>
                <p className="text-sm leading-6 text-slate-600">
                  {selectedRecord.remarks}
                </p>
              </div>

              {selectedRecord.status === "Pending" && (
                <button
                  onClick={() => updateStatus(selectedRecord.id)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-lg"
                >
                  <Check size={17} />
                  Mark as Resolved
                </button>
              )}

              <button
                onClick={closeDetails}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Responsive CSS and Animations */}
      <style>{`
        .late-returns-page {
          width: 100%;
          min-width: 0;
          animation: latePageFade 0.35s ease-out;
        }

        .late-modal-overlay {
          animation: lateOverlayFade 0.2s ease-out;
        }

        .late-modal-panel {
          animation: lateModalEnter 0.25s ease-out;
        }

        @keyframes latePageFade {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes lateOverlayFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes lateModalEnter {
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
          .late-returns-page {
            padding: 12px;
          }
        }

        @media (min-width: 641px) and (max-width: 1023px) {
          .late-returns-page {
            padding: 20px;
          }
        }

        @media (min-width: 1024px) {
          .late-returns-page {
            padding: 28px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .late-returns-page,
          .late-modal-overlay,
          .late-modal-panel {
            animation: none !important;
          }

          .late-returns-page *,
          .late-returns-page *::before,
          .late-returns-page *::after {
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
}
