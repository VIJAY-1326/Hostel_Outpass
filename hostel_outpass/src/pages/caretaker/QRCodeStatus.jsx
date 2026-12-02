
import { useMemo, useState } from "react";
import {
  QrCode,
  Search,
  Download,
  Eye,
  X,
  CheckCircle2,
  Clock,
  ShieldCheck,
  AlertTriangle,
  CalendarDays,
  UserRound,
  Building2,
  MapPin,
  DoorOpen,
  RotateCcw,
  ClipboardList,
  ScanLine,
  Timer,
  FileText,
  Phone,
} from "lucide-react";

const initialRecords = [
  {
    id: "QR-2026-101",
    outpassId: "OP-2026-101",
    student: "Rahul Kumar",
    rollNo: "23CSD012",
    department: "CSD",
    year: "2nd Year",
    hostel: "Boys Hostel - Block A",
    room: "A-102",
    phone: "9876543210",
    destination: "Government Hospital",
    purpose: "Medical",
    departureDate: "2026-12-02",
    departureTime: "09:00 AM",
    returnDate: "2026-12-02",
    returnTime: "01:00 PM",
    generatedAt: "2026-12-01T10:35:00",
    validUntil: "2026-12-02T13:00:00",
    status: "Generated",
    exitTime: null,
    entryTime: null,
    gate: "Main Gate",
    approvedBy: "Hostel Admin",
  },
  {
    id: "QR-2026-102",
    outpassId: "OP-2026-102",
    student: "Arjun Reddy",
    rollNo: "22CSD025",
    department: "CSD",
    year: "3rd Year",
    hostel: "Boys Hostel - Block A",
    room: "B-201",
    phone: "9876543212",
    destination: "Srikakulam",
    purpose: "Personal Work",
    departureDate: "2026-12-02",
    departureTime: "08:00 AM",
    returnDate: "2026-12-02",
    returnTime: "06:00 PM",
    generatedAt: "2026-12-01T11:15:00",
    validUntil: "2026-12-02T18:00:00",
    status: "Used",
    exitTime: "2026-12-02T08:20:00",
    entryTime: "2026-12-02T17:40:00",
    gate: "Main Gate",
    approvedBy: "Hostel Admin",
  },
  {
    id: "QR-2026-103",
    outpassId: "OP-2026-103",
    student: "Sandeep Kumar",
    rollNo: "23CSD032",
    department: "CSD",
    year: "2nd Year",
    hostel: "Boys Hostel - Block A",
    room: "B-108",
    phone: "9876543213",
    destination: "Palasa",
    purpose: "Family Function",
    departureDate: "2026-12-03",
    departureTime: "08:00 AM",
    returnDate: "2026-12-03",
    returnTime: "08:00 PM",
    generatedAt: "2026-12-01T12:00:00",
    validUntil: "2026-12-03T20:00:00",
    status: "Generated",
    exitTime: null,
    entryTime: null,
    gate: "Main Gate",
    approvedBy: "Hostel Admin",
  },
  {
    id: "QR-2026-104",
    outpassId: "OP-2026-104",
    student: "Kiran Kumar",
    rollNo: "22CSD041",
    department: "CSD",
    year: "3rd Year",
    hostel: "Boys Hostel - Block A",
    room: "A-205",
    phone: "9876543215",
    destination: "Visakhapatnam",
    purpose: "Personal Work",
    departureDate: "2026-11-28",
    departureTime: "09:00 AM",
    returnDate: "2026-11-28",
    returnTime: "07:00 PM",
    generatedAt: "2026-11-27T09:30:00",
    validUntil: "2026-11-28T19:00:00",
    status: "Expired",
    exitTime: null,
    entryTime: null,
    gate: "Main Gate",
    approvedBy: "Hostel Admin",
  },
  {
    id: "QR-2026-105",
    outpassId: "OP-2026-105",
    student: "Naveen Reddy",
    rollNo: "23CSD058",
    department: "CSD",
    year: "2nd Year",
    hostel: "Boys Hostel - Block A",
    room: "B-205",
    phone: "9876543218",
    destination: "Palasa",
    purpose: "Medical",
    departureDate: "2026-12-04",
    departureTime: "10:00 AM",
    returnDate: "2026-12-04",
    returnTime: "02:00 PM",
    generatedAt: null,
    validUntil: "2026-12-04T14:00:00",
    status: "Pending",
    exitTime: null,
    entryTime: null,
    gate: "Main Gate",
    approvedBy: "Hostel Admin",
  },
  {
    id: "QR-2026-106",
    outpassId: "OP-2026-106",
    student: "Rohit Sharma",
    rollNo: "23CSD062",
    department: "CSD",
    year: "2nd Year",
    hostel: "Boys Hostel - Block A",
    room: "B-212",
    phone: "9876543219",
    destination: "Tekkali",
    purpose: "Personal Work",
    departureDate: "2026-12-01",
    departureTime: "09:00 AM",
    returnDate: "2026-12-01",
    returnTime: "05:00 PM",
    generatedAt: "2026-11-30T15:00:00",
    validUntil: "2026-12-01T17:00:00",
    status: "Used",
    exitTime: "2026-12-01T09:15:00",
    entryTime: "2026-12-01T16:30:00",
    gate: "Main Gate",
    approvedBy: "Hostel Admin",
  },
];

function formatDate(value) {
  if (!value) return "—";

  const date = new Date(
    value.length === 10 ? `${value}T00:00:00` : value
  );

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatDateTime(value) {
  if (!value) return "Not recorded";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function QRStatusBadge({ status }) {
  const styles = {
    Generated: "bg-blue-50 text-blue-700",
    Used: "bg-emerald-50 text-emerald-700",
    Expired: "bg-red-50 text-red-700",
    Pending: "bg-amber-50 text-amber-700",
  };

  const icons = {
    Generated: QrCode,
    Used: CheckCircle2,
    Expired: AlertTriangle,
    Pending: Clock,
  };

  const Icon = icons[status] || Clock;

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold ${styles[status] || "bg-slate-100 text-slate-600"}`}
    >
      <Icon size={12} />
      {status}
    </span>
  );
}

function StatCard({ title, value, subtitle, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-800">
            {value}
          </h3>
          <p className="mt-1 text-[10px] text-slate-400">{subtitle}</p>
        </div>

        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${color}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

function DetailSection({ icon: Icon, title, items }) {
  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <Icon size={16} className="text-[#416FB5]" />
        <h3 className="text-xs font-bold text-slate-800">{title}</h3>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {items.map(([label, value]) => (
          <div key={label}>
            <p className="text-[10px] text-slate-400">{label}</p>
            <p className="mt-1 break-words text-xs font-semibold text-slate-700">
              {value || "—"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function exportCSV(records) {
  const headers = [
    "QR Reference",
    "Outpass ID",
    "Student",
    "Roll Number",
    "Hostel",
    "Room",
    "Purpose",
    "Destination",
    "Departure Date",
    "Return Date",
    "Generated At",
    "Valid Until",
    "Status",
    "Exit Time",
    "Entry Time",
    "Gate",
  ];

  const rows = records.map((item) => [
    item.id,
    item.outpassId,
    item.student,
    item.rollNo,
    item.hostel,
    item.room,
    item.purpose,
    item.destination,
    item.departureDate,
    item.returnDate,
    item.generatedAt,
    item.validUntil,
    item.status,
    item.exitTime,
    item.entryTime,
    item.gate,
  ]);

  const csv = [headers, ...rows]
    .map((row) =>
      row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(",")
    )
    .join("\n");

  const blob = new Blob(["\uFEFF" + csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "caretaker-qr-code-status.csv";
  link.click();

  URL.revokeObjectURL(url);
}

function CaretakerQRCodeStatus() {
  const [records] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [page, setPage] = useState(1);

  const pageSize = 5;

  const filteredRecords = useMemo(() => {
    return records.filter((item) => {
      const term = search.toLowerCase();

      const matchesSearch =
        item.student.toLowerCase().includes(term) ||
        item.rollNo.toLowerCase().includes(term) ||
        item.id.toLowerCase().includes(term) ||
        item.outpassId.toLowerCase().includes(term) ||
        item.destination.toLowerCase().includes(term);

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const matchesDate =
        !dateFilter || item.departureDate === dateFilter;

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [records, search, statusFilter, dateFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredRecords.length / pageSize)
  );

  const paginatedRecords = filteredRecords.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const stats = [
    {
      title: "Total QR Records",
      value: records.length,
      subtitle: "All outpass QR records",
      icon: QrCode,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Generated",
      value: records.filter((item) => item.status === "Generated").length,
      subtitle: "Ready for gate scanning",
      icon: ScanLine,
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Used",
      value: records.filter((item) => item.status === "Used").length,
      subtitle: "Gate movement recorded",
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Expired / Pending",
      value: records.filter((item) =>
        ["Expired", "Pending"].includes(item.status)
      ).length,
      subtitle: "Need status monitoring",
      icon: AlertTriangle,
      color: "bg-amber-50 text-amber-600",
    },
  ];

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setDateFilter("");
    setPage(1);
  };

  return (
    <div className="min-h-screen space-y-6">

      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <QrCode size={22} />
          </div>

          <div>
            <h1 className="text-xl font-bold text-[#123C78] sm:text-2xl">
              QR Code Status
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Monitor student outpass QR codes and gate movement status.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => exportCSV(filteredRecords)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-4 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-[#0D2F61]"
        >
          <Download size={16} />
          Export CSV
        </button>
      </div>

      {/* DEMO NOTICE */}
      <div className="flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50/70 p-4">
        <AlertTriangle size={18} className="mt-0.5 shrink-0 text-amber-600" />
        <div>
          <p className="text-xs font-bold text-amber-900">
            Frontend Demo Mode
          </p>
          <p className="mt-1 text-[11px] leading-5 text-amber-800">
            QR records and gate timestamps shown here are sample data.
            Actual QR generation, validation, expiry and scan transactions
            will be connected to the backend.
          </p>
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </div>

      {/* STATUS GUIDE */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-bold text-slate-800">
          QR Status Guide
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
              <QrCode size={17} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-700">Generated</p>
              <p className="mt-1 text-[10px] leading-4 text-slate-500">
                QR code is ready for gate verification.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
              <CheckCircle2 size={17} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-700">Used</p>
              <p className="mt-1 text-[10px] leading-4 text-slate-500">
                Gate movement has been recorded.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-red-50 p-2 text-red-600">
              <AlertTriangle size={17} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-700">Expired</p>
              <p className="mt-1 text-[10px] leading-4 text-slate-500">
                QR validity period has ended.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-amber-50 p-2 text-amber-600">
              <Clock size={17} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-700">Pending</p>
              <p className="mt-1 text-[10px] leading-4 text-slate-500">
                QR generation is not completed yet.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* QR RECORDS */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* SEARCH AND FILTERS */}
        <div className="border-b border-slate-100 p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-bold text-slate-800">
                Student QR Records
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {filteredRecords.length} record(s) found
              </p>
            </div>

            <div className="relative w-full lg:max-w-sm">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Search student, QR ID or outpass ID..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-xs outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <label>
              <span className="mb-1.5 block text-[10px] font-semibold text-slate-500">
                QR Code Status
              </span>
              <select
                value={statusFilter}
                onChange={(event) => {
                  setStatusFilter(event.target.value);
                  setPage(1);
                }}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs outline-none focus:border-blue-400"
              >
                <option value="All">All Status</option>
                <option value="Generated">Generated</option>
                <option value="Used">Used</option>
                <option value="Expired">Expired</option>
                <option value="Pending">Pending</option>
              </select>
            </label>

            <label>
              <span className="mb-1.5 block text-[10px] font-semibold text-slate-500">
                Departure Date
              </span>
              <input
                type="date"
                value={dateFilter}
                onChange={(event) => {
                  setDateFilter(event.target.value);
                  setPage(1);
                }}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs outline-none focus:border-blue-400"
              />
            </label>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              <RotateCcw size={14} />
              Reset Filters
            </button>
          </div>
        </div>

        {/* DESKTOP TABLE */}
        <div className="hidden overflow-x-auto lg:block">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50">
              <tr>
                {[
                  "QR Reference",
                  "Student",
                  "Outpass Details",
                  "Validity",
                  "QR Status",
                  "Gate Movement",
                  "Actions",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-5 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-500"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {paginatedRecords.map((item) => (
                <tr key={item.id} className="transition hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <p className="text-xs font-bold text-slate-800">
                      {item.id}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-500">
                      {item.outpassId}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-xs font-bold text-slate-800">
                      {item.student}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-500">
                      {item.rollNo}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      Room {item.room}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-xs font-semibold text-slate-700">
                      {item.purpose}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-500">
                      {item.destination}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      {formatDate(item.departureDate)}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-[10px] font-semibold text-slate-700">
                      {item.generatedAt
                        ? formatDate(item.validUntil)
                        : "Not generated"}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      {item.generatedAt ? "Valid until" : "Awaiting QR"}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <QRStatusBadge status={item.status} />
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-[10px] font-semibold text-slate-700">
                      Exit: {item.exitTime ? formatDateTime(item.exitTime) : "—"}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      Entry: {item.entryTime ? formatDateTime(item.entryTime) : "—"}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <button
                      type="button"
                      title="View QR details"
                      onClick={() => setSelectedRecord(item)}
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-700"
                    >
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* MOBILE CARDS */}
        <div className="divide-y divide-slate-100 lg:hidden">
          {paginatedRecords.map((item) => (
            <div key={item.id} className="space-y-4 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-slate-800">
                    {item.student}
                  </p>
                  <p className="mt-1 text-[10px] text-slate-500">
                    {item.rollNo} · {item.id}
                  </p>
                </div>
                <QRStatusBadge status={item.status} />
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3">
                <div>
                  <p className="text-[10px] text-slate-400">Outpass ID</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {item.outpassId}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400">Room</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {item.room}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400">Destination</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {item.destination}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400">Departure</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {formatDate(item.departureDate)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedRecord(item)}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                <Eye size={15} />
                View QR Details
              </button>
            </div>
          ))}
        </div>

        {/* EMPTY STATE */}
        {paginatedRecords.length === 0 && (
          <div className="px-5 py-16 text-center">
            <QrCode size={30} className="mx-auto text-slate-300" />
            <p className="mt-3 text-sm font-bold text-slate-700">
              No QR records found
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Try changing your filters or search keyword.
            </p>
          </div>
        )}

        {/* PAGINATION */}
        <div className="flex flex-col gap-3 border-t border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            Showing{" "}
            {filteredRecords.length === 0 ? 0 : (page - 1) * pageSize + 1}
            {" "}to{" "}
            {Math.min(page * pageSize, filteredRecords.length)}
            {" "}of {filteredRecords.length} records
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page === 1}
              onClick={() => setPage((previous) => previous - 1)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40"
            >
              Previous
            </button>

            <span className="rounded-lg bg-[#123C78] px-3 py-2 text-xs font-bold text-white">
              {page} / {totalPages}
            </span>

            <button
              type="button"
              disabled={page === totalPages}
              onClick={() => setPage((previous) => previous + 1)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* DETAILS MODAL */}
      {selectedRecord && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-5 py-4">
              <div>
                <h2 className="text-base font-bold text-[#123C78]">
                  QR Code Details
                </h2>
                <p className="mt-1 text-[10px] text-slate-400">
                  {selectedRecord.id}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedRecord(null)}
                aria-label="Close modal"
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-5 p-5">

              {/* STATUS */}
              <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Current QR Status
                  </p>
                  <div className="mt-2">
                    <QRStatusBadge status={selectedRecord.status} />
                  </div>
                </div>

                <div>
                  <p className="text-[10px] text-slate-400">QR Reference</p>
                  <p className="mt-1 text-sm font-bold text-slate-800">
                    {selectedRecord.id}
                  </p>
                </div>
              </div>

              <DetailSection
                icon={UserRound}
                title="Student Information"
                items={[
                  ["Student Name", selectedRecord.student],
                  ["Roll Number", selectedRecord.rollNo],
                  ["Department", selectedRecord.department],
                  ["Academic Year", selectedRecord.year],
                  ["Phone Number", selectedRecord.phone],
                  ["Hostel", selectedRecord.hostel],
                  ["Room", selectedRecord.room],
                ]}
              />

              <DetailSection
                icon={FileText}
                title="Outpass Information"
                items={[
                  ["Outpass ID", selectedRecord.outpassId],
                  ["Purpose", selectedRecord.purpose],
                  ["Destination", selectedRecord.destination],
                  ["Departure Date", `${formatDate(selectedRecord.departureDate)} · ${selectedRecord.departureTime}`],
                  ["Expected Return", `${formatDate(selectedRecord.returnDate)} · ${selectedRecord.returnTime}`],
                  ["Approved By", selectedRecord.approvedBy],
                ]}
              />

              <DetailSection
                icon={QrCode}
                title="QR Validity Information"
                items={[
                  ["QR Reference", selectedRecord.id],
                  ["QR Status", selectedRecord.status],
                  ["Generated At", formatDateTime(selectedRecord.generatedAt)],
                  ["Valid Until", formatDateTime(selectedRecord.validUntil)],
                ]}
              />

              <DetailSection
                icon={DoorOpen}
                title="Gate Movement Information"
                items={[
                  ["Assigned Gate", selectedRecord.gate],
                  ["Exit Recorded At", formatDateTime(selectedRecord.exitTime)],
                  ["Entry Recorded At", formatDateTime(selectedRecord.entryTime)],
                ]}
              />

              <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={17} className="text-blue-700" />
                  <p className="text-xs font-bold text-blue-900">
                    Caretaker Access
                  </p>
                </div>
                <p className="mt-2 text-[11px] leading-5 text-blue-800">
                  This page is for monitoring QR status only. QR generation,
                  approval, and gate scanning are handled by their respective
                  authorized roles.
                </p>
              </div>
            </div>

            <div className="border-t border-slate-100 p-4">
              <button
                type="button"
                onClick={() => setSelectedRecord(null)}
                className="w-full rounded-xl bg-[#123C78] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#0D2F61]"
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

export default CaretakerQRCodeStatus;
