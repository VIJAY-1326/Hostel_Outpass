
import { useMemo, useState } from "react";
import {
  ClipboardCheck,
  Search,
  Download,
  CalendarDays,
  UserRound,
  Eye,
  X,
  CheckCircle2,
  Clock,
  QrCode,
  ShieldCheck,
  MapPin,
  FileText,
  Phone,
  RotateCcw,
  Building2,
  ArrowUpRight,
} from "lucide-react";

const initialRecords = [
  {
    id: "OP-2026-101",
    student: "Rahul Kumar",
    rollNo: "23CSD012",
    department: "CSD",
    year: "2nd Year",
    hostel: "Boys Hostel - Block A",
    room: "A-102",
    phone: "9876543210",
    parentName: "Ramesh Kumar",
    parentPhone: "9876501234",
    purpose: "Medical",
    destination: "Government Hospital",
    departureDate: "2026-12-02",
    departureTime: "09:00 AM",
    returnDate: "2026-12-02",
    returnTime: "01:00 PM",
    requestDate: "2026-11-30",
    approvedDate: "2026-12-01T10:30:00",
    approvedBy: "Hostel Admin",
    otpStatus: "Verified",
    qrStatus: "Generated",
    qrReference: "QR-2026-101",
  },
  {
    id: "OP-2026-102",
    student: "Priya Sharma",
    rollNo: "23CSD018",
    department: "CSD",
    year: "2nd Year",
    hostel: "Boys Hostel - Block A",
    room: "A-105",
    phone: "9876543211",
    parentName: "Suresh Sharma",
    parentPhone: "9876501235",
    purpose: "Personal Work",
    destination: "Srikakulam",
    departureDate: "2026-12-02",
    departureTime: "10:00 AM",
    returnDate: "2026-12-02",
    returnTime: "06:00 PM",
    requestDate: "2026-11-30",
    approvedDate: "2026-12-01T11:15:00",
    approvedBy: "Hostel Admin",
    otpStatus: "Verified",
    qrStatus: "Used",
    qrReference: "QR-2026-102",
  },
  {
    id: "OP-2026-103",
    student: "Arjun Reddy",
    rollNo: "22CSD025",
    department: "CSD",
    year: "3rd Year",
    hostel: "Boys Hostel - Block A",
    room: "B-201",
    phone: "9876543212",
    parentName: "Venkata Reddy",
    parentPhone: "9876501236",
    purpose: "Family Function",
    destination: "Palasa",
    departureDate: "2026-12-03",
    departureTime: "08:00 AM",
    returnDate: "2026-12-03",
    returnTime: "08:00 PM",
    requestDate: "2026-12-01",
    approvedDate: "2026-12-01T02:30:00",
    approvedBy: "Hostel Admin",
    otpStatus: "Verified",
    qrStatus: "Generated",
    qrReference: "QR-2026-103",
  },
  {
    id: "OP-2026-104",
    student: "Sandeep Kumar",
    rollNo: "23CSD032",
    department: "CSD",
    year: "2nd Year",
    hostel: "Boys Hostel - Block A",
    room: "B-108",
    phone: "9876543213",
    parentName: "Mohan Kumar",
    parentPhone: "9876501237",
    purpose: "Medical",
    destination: "Private Clinic",
    departureDate: "2026-12-04",
    departureTime: "11:00 AM",
    returnDate: "2026-12-04",
    returnTime: "02:00 PM",
    requestDate: "2026-12-01",
    approvedDate: "2026-12-02T09:00:00",
    approvedBy: "Hostel Admin",
    otpStatus: "Verified",
    qrStatus: "Generated",
    qrReference: "QR-2026-104",
  },
  {
    id: "OP-2026-105",
    student: "Kiran Kumar",
    rollNo: "22CSD041",
    department: "CSD",
    year: "3rd Year",
    hostel: "Boys Hostel - Block A",
    room: "A-205",
    phone: "9876543215",
    parentName: "Ravi Kumar",
    parentPhone: "9876501239",
    purpose: "Personal Work",
    destination: "Visakhapatnam",
    departureDate: "2026-12-05",
    departureTime: "09:00 AM",
    returnDate: "2026-12-05",
    returnTime: "07:00 PM",
    requestDate: "2026-12-02",
    approvedDate: "2026-12-02T10:15:00",
    approvedBy: "Hostel Admin",
    otpStatus: "Verified",
    qrStatus: "Pending",
    qrReference: "Not generated",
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
  if (!value) return "—";

  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function QRBadge({ status }) {
  const styles = {
    Generated: "bg-blue-50 text-blue-700",
    Used: "bg-emerald-50 text-emerald-700",
    Pending: "bg-amber-50 text-amber-700",
  };

  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold ${styles[status] || "bg-slate-100 text-slate-600"}`}>
      <QrCode size={12} />
      {status}
    </span>
  );
}

function OTPBadge({ status }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
      <CheckCircle2 size={12} />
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
    "Outpass ID",
    "Student",
    "Roll Number",
    "Hostel",
    "Room",
    "Purpose",
    "Destination",
    "Departure Date",
    "Return Date",
    "Approved By",
    "Approved Date",
    "OTP Status",
    "QR Status",
    "QR Reference",
  ];

  const rows = records.map((item) => [
    item.id,
    item.student,
    item.rollNo,
    item.hostel,
    item.room,
    item.purpose,
    item.destination,
    item.departureDate,
    item.returnDate,
    item.approvedBy,
    item.approvedDate,
    item.otpStatus,
    item.qrStatus,
    item.qrReference,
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
  link.download = "caretaker-approval-history.csv";
  link.click();

  URL.revokeObjectURL(url);
}

function CaretakerApprovalHistory() {
  const [records] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [qrFilter, setQrFilter] = useState("All");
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
        item.destination.toLowerCase().includes(term);

      const matchesQR =
        qrFilter === "All" || item.qrStatus === qrFilter;

      const matchesDate =
        !dateFilter ||
        item.approvedDate.slice(0, 10) === dateFilter;

      return matchesSearch && matchesQR && matchesDate;
    });
  }, [records, search, qrFilter, dateFilter]);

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
      title: "Total Approved",
      value: records.length,
      subtitle: "Approved outpass requests",
      icon: ClipboardCheck,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "QR Generated",
      value: records.filter((item) => item.qrStatus === "Generated").length,
      subtitle: "QR codes ready for gate",
      icon: QrCode,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "QR Used",
      value: records.filter((item) => item.qrStatus === "Used").length,
      subtitle: "QR codes used for movement",
      icon: ShieldCheck,
      color: "bg-violet-50 text-violet-600",
    },
    {
      title: "QR Pending",
      value: records.filter((item) => item.qrStatus === "Pending").length,
      subtitle: "Awaiting QR generation",
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
    },
  ];

  const resetFilters = () => {
    setSearch("");
    setQrFilter("All");
    setDateFilter("");
    setPage(1);
  };

  return (
    <div className="min-h-screen space-y-6">

      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <ClipboardCheck size={22} />
          </div>

          <div>
            <h1 className="text-xl font-bold text-[#123C78] sm:text-2xl">
              Approval History
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              View approved outpass requests and their QR code status.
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
        <Clock size={18} className="mt-0.5 shrink-0 text-amber-600" />
        <div>
          <p className="text-xs font-bold text-amber-900">
            Frontend Demo Mode
          </p>
          <p className="mt-1 text-[11px] leading-5 text-amber-800">
            These are sample approval records. Live approval data, QR status
            and role-based hostel filtering will be connected to the backend later.
          </p>
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </div>

      {/* WORKFLOW INFORMATION */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <ShieldCheck size={20} />
          </div>

          <div>
            <h2 className="text-sm font-bold text-slate-800">
              Approval and QR Tracking
            </h2>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Approved requests are retained for monitoring. The Hostel Admin
              is the final decision-maker; caretakers can review the approval
              history but cannot change approval decisions here.
            </p>
          </div>
        </div>
      </div>

      {/* RECORDS */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* FILTERS */}
        <div className="border-b border-slate-100 p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-bold text-slate-800">
                Approved Applications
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
                placeholder="Search student, roll number or ID..."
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
                value={qrFilter}
                onChange={(event) => {
                  setQrFilter(event.target.value);
                  setPage(1);
                }}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs outline-none focus:border-blue-400"
              >
                <option value="All">All QR Status</option>
                <option value="Generated">Generated</option>
                <option value="Used">Used</option>
                <option value="Pending">Pending</option>
              </select>
            </label>

            <label>
              <span className="mb-1.5 block text-[10px] font-semibold text-slate-500">
                Approval Date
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
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50">
              <tr>
                {[
                  "Student",
                  "Request Details",
                  "Approved Date",
                  "Parent OTP",
                  "QR Status",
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
                      {item.id}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-500">
                      {item.purpose}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      {item.destination}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-xs font-semibold text-slate-700">
                      {formatDateTime(item.approvedDate)}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      By {item.approvedBy}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <OTPBadge status={item.otpStatus} />
                  </td>

                  <td className="px-5 py-4">
                    <QRBadge status={item.qrStatus} />
                  </td>

                  <td className="px-5 py-4">
                    <button
                      type="button"
                      title="View details"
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

                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
                  Approved
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3">
                <div>
                  <p className="text-[10px] text-slate-400">Purpose</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {item.purpose}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] text-slate-400">Destination</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {item.destination}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] text-slate-400">Approved Date</p>
                  <p className="mt-1 text-xs font-semibold text-slate-700">
                    {formatDate(item.approvedDate)}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] text-slate-400">QR Status</p>
                  <div className="mt-1">
                    <QRBadge status={item.qrStatus} />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedRecord(item)}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                <Eye size={15} />
                View Full Details
              </button>
            </div>
          ))}
        </div>

        {/* EMPTY STATE */}
        {paginatedRecords.length === 0 && (
          <div className="px-5 py-16 text-center">
            <ClipboardCheck size={30} className="mx-auto text-slate-300" />
            <p className="mt-3 text-sm font-bold text-slate-700">
              No approved records found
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
                  Approved Outpass Details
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

              <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-emerald-600" />
                  <p className="text-sm font-bold text-emerald-800">
                    Outpass Approved
                  </p>
                </div>

                <p className="mt-2 text-xs leading-6 text-emerald-700">
                  Approved by {selectedRecord.approvedBy} on{" "}
                  {formatDateTime(selectedRecord.approvedDate)}.
                </p>
              </div>

              <DetailSection
                icon={UserRound}
                title="Student Information"
                items={[
                  ["Student Name", selectedRecord.student],
                  ["Roll Number", selectedRecord.rollNo],
                  ["Department", selectedRecord.department],
                  ["Academic Year", selectedRecord.year],
                  ["Phone", selectedRecord.phone],
                  ["Room", selectedRecord.room],
                  ["Hostel", selectedRecord.hostel],
                ]}
              />

              <DetailSection
                icon={FileText}
                title="Outpass Information"
                items={[
                  ["Request ID", selectedRecord.id],
                  ["Purpose", selectedRecord.purpose],
                  ["Destination", selectedRecord.destination],
                  ["Request Date", formatDate(selectedRecord.requestDate)],
                  ["Departure", `${formatDate(selectedRecord.departureDate)} · ${selectedRecord.departureTime}`],
                  ["Expected Return", `${formatDate(selectedRecord.returnDate)} · ${selectedRecord.returnTime}`],
                ]}
              />

              <DetailSection
                icon={Phone}
                title="Parent Information"
                items={[
                  ["Parent Name", selectedRecord.parentName],
                  ["Parent Phone", selectedRecord.parentPhone],
                  ["Parent OTP Status", selectedRecord.otpStatus],
                ]}
              />

              <DetailSection
                icon={ShieldCheck}
                title="Approval Information"
                items={[
                  ["Approved By", selectedRecord.approvedBy],
                  ["Approved Date", formatDateTime(selectedRecord.approvedDate)],
                  ["QR Status", selectedRecord.qrStatus],
                  ["QR Reference", selectedRecord.qrReference],
                ]}
              />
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

export default CaretakerApprovalHistory;
