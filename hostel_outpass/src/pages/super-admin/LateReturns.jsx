
import React, { useMemo, useState } from "react";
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

  const paginatedRecords = filteredRecords.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const stats = [
    {
      title: "Total Late Returns",
      value: records.length,
      icon: Clock,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Pending Cases",
      value: records.filter((r) => r.status === "Pending").length,
      icon: AlertTriangle,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Resolved Cases",
      value: records.filter((r) => r.status === "Resolved").length,
      icon: CheckCircle,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Critical Cases",
      value: records.filter(
        (r) => r.severity === "Critical" && r.status === "Pending"
      ).length,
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
      alert("No records available to export.");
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

  return (
    <div className="min-h-screen bg-[#F5F7FB] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Page Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <span>Super Admin</span>
              <span>/</span>
              <span className="text-[#123C78]">Late Returns</span>
            </div>

            <h1 className="mt-2 text-2xl font-bold text-slate-800">
              Late Return Monitoring
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Monitor students who have not returned within their approved
              outpass time.
            </p>
          </div>

          <button
            onClick={exportCSV}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#123C78] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0d2e5e]"
          >
            <Download size={17} />
            Export CSV
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">
                      {stat.title}
                    </p>
                    <h2 className="mt-2 text-2xl font-bold text-slate-800">
                      {stat.value}
                    </h2>
                  </div>

                  <div className={`rounded-xl p-3 ${stat.color}`}>
                    <Icon size={22} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Late Return Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

          <div className="flex flex-col gap-4 border-b border-slate-200 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-semibold text-slate-800">
                Late Return Records
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Track delayed student returns and follow-up status.
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative">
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
                  className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#123C78] sm:w-72"
                />
              </div>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                <Filter size={16} />
                Filters
              </button>
            </div>
          </div>

          {showFilters && (
            <div className="grid grid-cols-1 gap-4 border-b border-slate-200 bg-slate-50 p-5 sm:grid-cols-2 lg:grid-cols-4">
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
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#123C78]"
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
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#123C78]"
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
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#123C78]"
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
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
                >
                  <RefreshCw size={15} />
                  Reset Filters
                </button>
              </div>
            </div>
          )}

          {/* Table */}
          <div className="overflow-x-auto">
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
                  <th className="px-5 py-4 text-center font-semibold">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {paginatedRecords.map((record) => (
                  <tr
                    key={record.id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-slate-800">
                        {record.studentName}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {record.rollNumber}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm font-medium text-[#123C78]">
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
                      <span className="text-sm font-semibold text-red-600">
                        {record.lateMinutes} mins
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-semibold ${severityStyles[record.severity]}`}
                      >
                        {record.severity}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[record.status]}`}
                      >
                        {record.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-center">
                      <button
                        onClick={() => setSelectedRecord(record)}
                        title="View Details"
                        className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-[#123C78] hover:bg-blue-50 hover:text-[#123C78]"
                      >
                        <Eye size={17} />
                      </button>
                    </td>
                  </tr>
                ))}

                {paginatedRecords.length === 0 && (
                  <tr>
                    <td colSpan="8" className="px-5 py-12 text-center">
                      <Clock
                        size={35}
                        className="mx-auto mb-3 text-slate-300"
                      />
                      <p className="font-medium text-slate-600">
                        No late return records found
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
          <div className="flex flex-col gap-3 border-t border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500">
              Showing{" "}
              <span className="font-semibold text-slate-700">
                {filteredRecords.length === 0
                  ? 0
                  : (currentPage - 1) * pageSize + 1}
              </span>
              {" "}to{" "}
              <span className="font-semibold text-slate-700">
                {Math.min(currentPage * pageSize, filteredRecords.length)}
              </span>
              {" "}of{" "}
              <span className="font-semibold text-slate-700">
                {filteredRecords.length}
              </span>
              {" "}records
            </p>

            <div className="flex items-center gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage((p) => Math.max(1, p - 1))
                }
                className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={17} />
              </button>

              <span className="px-3 text-sm font-medium text-slate-600">
                Page {currentPage} of {totalPages}
              </span>

              <button
                disabled={currentPage >= totalPages}
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-400">
          Demo interface only. Records and status updates are stored in
          temporary React state. Live gate tracking and parent notifications
          are not connected.
        </p>
      </div>

      {/* Details Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">

            <div className="flex items-center justify-between border-b border-slate-200 p-5">
              <div>
                <h2 className="font-bold text-slate-800">
                  Late Return Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {selectedRecord.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedRecord(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-5">

              {/* Student */}
              <div className="flex items-center gap-4 rounded-xl bg-slate-50 p-4">
                <div className="rounded-full bg-blue-100 p-3 text-[#123C78]">
                  <User size={25} />
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold text-slate-800">
                    {selectedRecord.studentName}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {selectedRecord.rollNumber} · {selectedRecord.hostel}
                  </p>
                </div>

                <span
                  className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[selectedRecord.status]}`}
                >
                  {selectedRecord.status}
                </span>
              </div>

              {/* Contact */}
              <div>
                <h3 className="mb-3 text-sm font-semibold text-slate-800">
                  Contact Information
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-slate-200 p-3">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Phone size={14} />
                      Student Phone
                    </div>
                    <p className="mt-2 text-sm font-medium text-slate-700">
                      {selectedRecord.phone}
                    </p>
                  </div>

                  <div className="rounded-lg border border-slate-200 p-3">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Phone size={14} />
                      Parent Phone
                    </div>
                    <p className="mt-2 text-sm font-medium text-slate-700">
                      {selectedRecord.parentPhone}
                    </p>
                  </div>
                </div>
              </div>

              {/* Outpass Information */}
              <div>
                <h3 className="mb-3 text-sm font-semibold text-slate-800">
                  Outpass Information
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    ["Outpass ID", selectedRecord.outpassId],
                    ["Room Number", selectedRecord.room],
                    ["Departure Time", selectedRecord.departureTime],
                    ["Expected Return", selectedRecord.expectedReturn],
                    ["Actual Return", selectedRecord.actualReturn],
                    ["Gate", selectedRecord.gate],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <p className="text-xs text-slate-400">{label}</p>
                      <p className="mt-1 text-sm font-medium text-slate-700">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delay */}
              <div className="rounded-xl border border-red-100 bg-red-50 p-4">
                <div className="flex items-center gap-2 text-red-700">
                  <AlertTriangle size={18} />
                  <h3 className="text-sm font-semibold">
                    Late Return Information
                  </h3>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-red-500">
                      Recorded Delay
                    </p>
                    <p className="mt-1 text-2xl font-bold text-red-700">
                      {selectedRecord.lateMinutes} minutes
                    </p>
                  </div>

                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-semibold ${severityStyles[selectedRecord.severity]}`}
                  >
                    {selectedRecord.severity} Severity
                  </span>
                </div>
              </div>

              {/* Remarks */}
              <div className="rounded-xl border border-slate-200 p-4">
                <h3 className="mb-2 text-sm font-semibold text-slate-800">
                  Remarks / Follow-up
                </h3>
                <p className="text-sm leading-6 text-slate-600">
                  {selectedRecord.remarks}
                </p>
              </div>

              {selectedRecord.status === "Pending" && (
                <button
                  onClick={() => updateStatus(selectedRecord.id)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                >
                  <Check size={17} />
                  Mark as Resolved
                </button>
              )}

              <button
                onClick={() => setSelectedRecord(null)}
                className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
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
