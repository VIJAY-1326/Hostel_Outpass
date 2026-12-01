
import React, { useMemo, useState } from "react";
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

export default function QrCodesRecords() {
  const [records, setRecords] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [hostelFilter, setHostelFilter] = useState("All");
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const pageSize = 5;

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const query = search.toLowerCase();

      const matchesSearch =
        record.id.toLowerCase().includes(query) ||
        record.outpassId.toLowerCase().includes(query) ||
        record.studentName.toLowerCase().includes(query) ||
        record.rollNumber.toLowerCase().includes(query);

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

  const paginatedRecords = filteredRecords.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const stats = [
    {
      title: "Total QR Codes",
      value: records.length,
      icon: QrCode,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Active QR Codes",
      value: records.filter((r) => r.status === "Active").length,
      icon: ShieldCheck,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Used QR Codes",
      value: records.filter((r) => r.status === "Used").length,
      icon: CheckCircle,
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Expired / Revoked",
      value: records.filter(
        (r) => r.status === "Expired" || r.status === "Revoked"
      ).length,
      icon: ShieldAlert,
      color: "bg-amber-50 text-amber-600",
    },
  ];

  const updateStatus = (id, newStatus) => {
    setRecords((previous) =>
      previous.map((record) =>
        record.id === id
          ? { ...record, status: newStatus }
          : record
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
    document.body.removeChild(link);

    setTimeout(() => URL.revokeObjectURL(url), 1000);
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

  return (
    <div className="min-h-screen bg-[#F5F7FB] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <span>Super Admin</span>
              <span>/</span>
              <span className="text-[#123C78]">QR Code Records</span>
            </div>

            <h1 className="mt-2 text-2xl font-bold text-slate-800">
              QR Code Records
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Monitor and manage generated student outpass QR codes.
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

        {/* Stats */}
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

        {/* Records */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

          <div className="flex flex-col gap-4 border-b border-slate-200 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-semibold text-slate-800">
                Generated QR Code Records
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Search and manage student QR code records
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
                  placeholder="Search QR, student, roll no..."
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
            <div className="grid grid-cols-1 gap-4 border-b border-slate-200 bg-slate-50 p-5 sm:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                  QR Code Status
                </label>
                <select
                  value={statusFilter}
                  onChange={(e) => changeStatus(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#123C78]"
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
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#123C78]"
                >
                  <option value="All">All Hostels</option>
                  <option value="Boys Hostel">Boys Hostel</option>
                  <option value="Girls Hostel">Girls Hostel</option>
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
            <table className="w-full min-w-[1050px] text-left">
              <thead className="bg-slate-50">
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                  <th className="px-5 py-4 font-semibold">QR Code ID</th>
                  <th className="px-5 py-4 font-semibold">Student Details</th>
                  <th className="px-5 py-4 font-semibold">Outpass ID</th>
                  <th className="px-5 py-4 font-semibold">Generated At</th>
                  <th className="px-5 py-4 font-semibold">Valid Until</th>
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
                      <div className="flex items-center gap-2">
                        <div className="rounded-lg bg-blue-50 p-2 text-[#123C78]">
                          <QrCode size={19} />
                        </div>
                        <span className="text-sm font-semibold text-[#123C78]">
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
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {record.outpassId}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {record.generatedAt}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {record.validUntil}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[record.status]}`}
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
                    <td colSpan="7" className="px-5 py-12 text-center">
                      <QrCode className="mx-auto mb-3 text-slate-300" size={35} />
                      <p className="font-medium text-slate-600">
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
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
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
          Demo interface only. QR code records and status changes are stored in
          temporary React state; no backend or real QR validation is connected.
        </p>
      </div>

      {/* Details Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-xl">

            <div className="flex items-center justify-between border-b border-slate-200 p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-2.5 text-[#123C78]">
                  <QrCode size={23} />
                </div>
                <div>
                  <h2 className="font-bold text-slate-800">
                    QR Code Details
                  </h2>
                  <p className="text-xs text-slate-500">
                    {selectedRecord.id}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedRecord(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div className="flex flex-col items-center rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6">
                <div className="rounded-xl bg-white p-5 shadow-sm">
                  <QrCode size={100} className="text-[#123C78]" />
                </div>
                <p className="mt-3 text-sm font-bold text-slate-800">
                  {selectedRecord.id}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Demo QR reference — not scannable
                </p>
              </div>

              <div>
                <h3 className="mb-3 text-sm font-semibold text-slate-800">
                  Student Information
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    ["Student Name", selectedRecord.studentName],
                    ["Roll Number", selectedRecord.rollNumber],
                    ["Hostel", selectedRecord.hostel],
                    ["Room Number", selectedRecord.room],
                    ["Outpass ID", selectedRecord.outpassId],
                    ["Purpose", selectedRecord.purpose],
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

              <div className="rounded-xl border border-slate-200 p-4">
                <h3 className="mb-3 text-sm font-semibold text-slate-800">
                  QR Code Information
                </h3>

                <div className="space-y-3">
                  <div className="flex justify-between gap-3 text-sm">
                    <span className="text-slate-500">Generated At</span>
                    <span className="text-right font-medium text-slate-700">
                      {selectedRecord.generatedAt}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3 text-sm">
                    <span className="text-slate-500">Valid Until</span>
                    <span className="text-right font-medium text-slate-700">
                      {selectedRecord.validUntil}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3 text-sm">
                    <span className="text-slate-500">Scanned At</span>
                    <span className="text-right font-medium text-slate-700">
                      {selectedRecord.scannedAt}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3 text-sm">
                    <span className="text-slate-500">Gate</span>
                    <span className="font-medium text-slate-700">
                      {selectedRecord.gate}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-slate-500">Current Status</span>
                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[selectedRecord.status]}`}
                    >
                      {selectedRecord.status}
                    </span>
                  </div>
                </div>
              </div>

              {selectedRecord.status === "Active" && (
                <button
                  onClick={() =>
                    updateStatus(selectedRecord.id, "Revoked")
                  }
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100"
                >
                  <Ban size={17} />
                  Revoke QR Code
                </button>
              )}

              {selectedRecord.status === "Revoked" && (
                <p className="rounded-lg bg-red-50 p-3 text-center text-sm text-red-700">
                  This QR code has been revoked and cannot be used.
                </p>
              )}

              <button
                onClick={() => setSelectedRecord(null)}
                className="w-full rounded-lg bg-[#123C78] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0d2e5e]"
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
