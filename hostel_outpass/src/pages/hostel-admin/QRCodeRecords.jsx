
import { useMemo, useState } from "react";
import {
  Search,
  Download,
  QrCode,
  Users,
  ShieldCheck,
  Clock,
  Ban,
  Eye,
  X,
  Building2,
  CalendarDays,
  UserRound,
  Hash,
  Filter,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  ScanLine,
  AlertCircle,
  CheckCircle2,
  Copy,
} from "lucide-react";

const initialRecords = [
  {
    id: "QR-2026-001",
    student: "Arjun Kumar",
    rollNo: "22CSD001",
    hostel: "Boys Hostel A",
    outpassId: "OP-2026-001",
    purpose: "Home Visit",
    issueDate: "2026-12-02",
    expiryDate: "2026-12-02",
    expiryTime: "06:00 PM",
    status: "Active",
    used: false,
  },
  {
    id: "QR-2026-002",
    student: "Priya Sharma",
    rollNo: "22CSD014",
    hostel: "Girls Hostel A",
    outpassId: "OP-2026-002",
    purpose: "Medical",
    issueDate: "2026-12-02",
    expiryDate: "2026-12-02",
    expiryTime: "01:00 PM",
    status: "Used",
    used: true,
  },
  {
    id: "QR-2026-003",
    student: "Rahul Reddy",
    rollNo: "23CSD021",
    hostel: "Boys Hostel B",
    outpassId: "OP-2026-003",
    purpose: "Personal Work",
    issueDate: "2026-12-01",
    expiryDate: "2026-12-01",
    expiryTime: "08:00 PM",
    status: "Expired",
    used: false,
  },
  {
    id: "QR-2026-004",
    student: "Sneha Rao",
    rollNo: "22CSD032",
    hostel: "Girls Hostel B",
    outpassId: "OP-2026-004",
    purpose: "Family Function",
    issueDate: "2026-12-02",
    expiryDate: "2026-12-02",
    expiryTime: "09:00 PM",
    status: "Active",
    used: false,
  },
  {
    id: "QR-2026-005",
    student: "Karthik Varma",
    rollNo: "23CSD009",
    hostel: "Boys Hostel A",
    outpassId: "OP-2026-005",
    purpose: "Home Visit",
    issueDate: "2026-11-30",
    expiryDate: "2026-11-30",
    expiryTime: "07:00 PM",
    status: "Revoked",
    used: false,
  },
  {
    id: "QR-2026-006",
    student: "Meena Kumari",
    rollNo: "22CSD045",
    hostel: "Girls Hostel A",
    outpassId: "OP-2026-006",
    purpose: "Medical",
    issueDate: "2026-12-02",
    expiryDate: "2026-12-02",
    expiryTime: "05:00 PM",
    status: "Active",
    used: false,
  },
  {
    id: "QR-2026-007",
    student: "Vamsi Krishna",
    rollNo: "23CSD018",
    hostel: "Boys Hostel B",
    outpassId: "OP-2026-007",
    purpose: "Personal Work",
    issueDate: "2026-11-29",
    expiryDate: "2026-11-29",
    expiryTime: "06:30 PM",
    status: "Expired",
    used: true,
  },
  {
    id: "QR-2026-008",
    student: "Ananya Das",
    rollNo: "22CSD052",
    hostel: "Girls Hostel B",
    outpassId: "OP-2026-008",
    purpose: "Home Visit",
    issueDate: "2026-12-02",
    expiryDate: "2026-12-02",
    expiryTime: "08:00 PM",
    status: "Active",
    used: false,
  },
];

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

function StatCard({ title, value, note, icon: Icon, color }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">{value}</h3>
          <p className="mt-1 text-xs text-slate-400">{note}</p>
        </div>
        <div className={`rounded-xl p-3 ${color} transition group-hover:scale-110`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Active: "bg-emerald-50 text-emerald-700",
    Used: "bg-blue-50 text-blue-700",
    Expired: "bg-amber-50 text-amber-700",
    Revoked: "bg-red-50 text-red-700",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
        styles[status] || "bg-slate-100 text-slate-600"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

function QRPreview({ code }) {
  // Decorative preview only. This is not a scannable QR code.
  const cells = Array.from({ length: 121 }, (_, index) => {
    const row = Math.floor(index / 11);
    const col = index % 11;

    const inFinder = (r, c, startR, startC) =>
      r >= startR &&
      r < startR + 3 &&
      c >= startC &&
      c < startC + 3;

    const finderCell = (r, c, startR, startC) => {
      if (!inFinder(r, c, startR, startC)) return false;
      const localR = r - startR;
      const localC = c - startC;
      return (
        localR === 0 ||
        localR === 2 ||
        localC === 0 ||
        localC === 2 ||
        (localR === 1 && localC === 1)
      );
    };

    const finder =
      finderCell(row, col, 0, 0) ||
      finderCell(row, col, 0, 8) ||
      finderCell(row, col, 8, 0);

    const pattern = (row * 7 + col * 11 + code.length * 3) % 5 !== 0;

    return finder || (pattern && (row + col) % 2 === 0);
  });

  return (
    <div className="inline-grid grid-cols-11 gap-[3px] rounded-xl border border-slate-200 bg-white p-3">
      {cells.map((active, index) => (
        <span
          key={index}
          className={`h-3 w-3 rounded-[2px] ${
            active ? "bg-slate-900" : "bg-white"
          }`}
        />
      ))}
    </div>
  );
}

export default function QRCodeRecords() {
  const [records, setRecords] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [hostelFilter, setHostelFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const [modal, setModal] = useState(null);
  const [copied, setCopied] = useState(false);

  const pageSize = 5;

  const stats = useMemo(
    () => ({
      total: records.length,
      active: records.filter((item) => item.status === "Active").length,
      used: records.filter((item) => item.status === "Used").length,
      expired: records.filter(
        (item) =>
          item.status === "Expired" || item.status === "Revoked"
      ).length,
    }),
    [records]
  );

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();

    return records.filter((item) => {
      const matchesSearch =
        !term ||
        item.student.toLowerCase().includes(term) ||
        item.rollNo.toLowerCase().includes(term) ||
        item.id.toLowerCase().includes(term) ||
        item.outpassId.toLowerCase().includes(term);

      return (
        matchesSearch &&
        (hostelFilter === "All" || item.hostel === hostelFilter) &&
        (statusFilter === "All" || item.status === statusFilter)
      );
    });
  }, [records, search, hostelFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const changeFilter = (setter, value) => {
    setter(value);
    setPage(1);
  };

  const clearFilters = () => {
    setSearch("");
    setHostelFilter("All");
    setStatusFilter("All");
    setPage(1);
  };

  const openDetails = (record) => {
    setSelected(record);
    setCopied(false);
    setModal("view");
  };

  const revokeRecord = () => {
    if (!selected || selected.status !== "Active") return;

    setRecords((previous) =>
      previous.map((item) =>
        item.id === selected.id
          ? { ...item, status: "Revoked" }
          : item
      )
    );

    setSelected((previous) =>
      previous ? { ...previous, status: "Revoked" } : previous
    );
    setModal("view");
  };

  const exportCSV = () => {
    const headers = [
      "QR ID",
      "Student",
      "Roll Number",
      "Hostel",
      "Outpass ID",
      "Purpose",
      "Issue Date",
      "Expiry Date",
      "Expiry Time",
      "Status",
      "Used",
    ];

    const rows = filtered.map((item) => [
      item.id,
      item.student,
      item.rollNo,
      item.hostel,
      item.outpassId,
      item.purpose,
      item.issueDate,
      item.expiryDate,
      item.expiryTime,
      item.status,
      item.used ? "Yes" : "No",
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
    const link = document.createElement("a");
    link.href = url;
    link.download = "hostel-qr-code-records.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const copyRecordId = async () => {
    if (!selected) return;

    try {
      await navigator.clipboard.writeText(selected.id);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
              <span>Hostel Admin</span>
              <span>/</span>
              <span className="font-medium text-blue-600">QR Code Records</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              QR Code Records
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage student outpass QR records and monitor their status.
            </p>
          </div>

          <button
            onClick={exportCSV}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
          >
            <Download size={17} />
            Export Records
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total QR Records"
            value={stats.total}
            note="All generated records"
            icon={QrCode}
            color="bg-blue-50 text-blue-600"
          />
          <StatCard
            title="Active QR Codes"
            value={stats.active}
            note="Currently active records"
            icon={ShieldCheck}
            color="bg-emerald-50 text-emerald-600"
          />
          <StatCard
            title="Used QR Codes"
            value={stats.used}
            note="Already scanned records"
            icon={CheckCircle2}
            color="bg-violet-50 text-violet-600"
          />
          <StatCard
            title="Expired / Revoked"
            value={stats.expired}
            note="No longer valid"
            icon={Ban}
            color="bg-red-50 text-red-600"
          />
        </div>

        {/* QR Information Banner */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl bg-gradient-to-r from-slate-900 to-blue-900 p-5 text-white sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-white/10 p-3">
              <ScanLine size={24} />
            </div>
            <div>
              <h2 className="font-bold">Digital Outpass QR Management</h2>
              <p className="mt-1 max-w-xl text-sm leading-relaxed text-blue-100">
                Review QR records linked to approved student outpasses.
                Revoke an active record when necessary.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-blue-100">
            <ShieldCheck size={16} />
            Admin monitoring
          </div>
        </div>

        {/* Filters */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-4 flex items-center gap-2">
            <Filter size={18} className="text-blue-600" />
            <h2 className="font-semibold text-slate-800">
              Search & Filters
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search student, QR ID, outpass..."
                className={`${inputClass} pl-9`}
              />
            </div>

            <select
              value={hostelFilter}
              onChange={(e) =>
                changeFilter(setHostelFilter, e.target.value)
              }
              className={inputClass}
            >
              <option value="All">All Hostels</option>
              <option value="Boys Hostel A">Boys Hostel A</option>
              <option value="Boys Hostel B">Boys Hostel B</option>
              <option value="Girls Hostel A">Girls Hostel A</option>
              <option value="Girls Hostel B">Girls Hostel B</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) =>
                changeFilter(setStatusFilter, e.target.value)
              }
              className={inputClass}
            >
              <option value="All">All QR Statuses</option>
              <option value="Active">Active</option>
              <option value="Used">Used</option>
              <option value="Expired">Expired</option>
              <option value="Revoked">Revoked</option>
            </select>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3">
            <p className="text-xs text-slate-500">
              {filtered.length} QR records found
            </p>
            <button
              onClick={clearFilters}
              className="text-xs font-semibold text-blue-600 transition hover:text-blue-800"
            >
              Clear filters
            </button>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:block">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-slate-900">QR Code Directory</h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Outpass QR records and validity information
              </p>
            </div>
            <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
              {filtered.length} Records
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px] text-left">
              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">QR Record</th>
                  <th className="px-5 py-4 font-semibold">Student</th>
                  <th className="px-5 py-4 font-semibold">Hostel</th>
                  <th className="px-5 py-4 font-semibold">Outpass ID</th>
                  <th className="px-5 py-4 font-semibold">Expiry</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {paginated.map((item) => (
                  <tr
                    key={item.id}
                    className="transition hover:bg-slate-50/80"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-slate-100 p-2.5 text-slate-700">
                          <QrCode size={21} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-800">
                            {item.id}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            Issued {item.issueDate}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-slate-800">
                        {item.student}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.rollNo}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {item.hostel}
                    </td>
                    <td className="px-5 py-4 text-sm font-medium text-blue-600">
                      {item.outpassId}
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-sm text-slate-700">
                        {item.expiryDate}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.expiryTime}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => openDetails(item)}
                        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-50"
                      >
                        <Eye size={15} />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && (
            <div className="px-5 py-14 text-center">
              <QrCode className="mx-auto text-slate-300" size={38} />
              <p className="mt-3 font-semibold text-slate-700">
                No QR records found
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Try changing your search or filters.
              </p>
            </div>
          )}

          {filtered.length > 0 && (
            <div className="flex items-center justify-between border-t border-slate-100 px-5 py-4">
              <p className="text-xs text-slate-500">
                Showing {(currentPage - 1) * pageSize + 1}–
                {Math.min(currentPage * pageSize, filtered.length)} of{" "}
                {filtered.length}
              </p>
              <div className="flex items-center gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50 disabled:opacity-40"
                >
                  <ChevronLeft size={17} />
                </button>
                <span className="px-2 text-sm font-semibold text-slate-700">
                  {currentPage} / {totalPages}
                </span>
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50 disabled:opacity-40"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Cards */}
        <div className="space-y-3 lg:hidden">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-slate-900">QR Code Directory</h2>
            <span className="text-xs text-slate-500">
              {filtered.length} Records
            </span>
          </div>

          {paginated.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-slate-100 p-2.5 text-slate-700">
                    <QrCode size={22} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {item.id}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      {item.outpassId}
                    </p>
                  </div>
                </div>
                <StatusBadge status={item.status} />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3">
                <div>
                  <p className="text-xs text-slate-400">Student</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {item.student}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {item.rollNo}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Hostel</p>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {item.hostel}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Issue Date</p>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {item.issueDate}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Expiry</p>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {item.expiryDate} · {item.expiryTime}
                  </p>
                </div>
              </div>

              <button
                onClick={() => openDetails(item)}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-50 py-2.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
              >
                <Eye size={15} />
                View QR Details
              </button>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white px-5 py-12 text-center">
              <QrCode className="mx-auto text-slate-300" size={38} />
              <p className="mt-3 font-semibold text-slate-700">
                No QR records found
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Try changing your search or filters.
              </p>
            </div>
          )}

          {filtered.length > 0 && (
            <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3">
              <p className="text-xs text-slate-500">
                Page {currentPage} of {totalPages}
              </p>
              <div className="flex gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="rounded-lg border border-slate-200 p-2 disabled:opacity-40"
                >
                  <ChevronLeft size={17} />
                </button>
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="rounded-lg border border-slate-200 p-2 disabled:opacity-40"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Demo Notice */}
        <div className="flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50/70 p-4">
          <AlertCircle className="mt-0.5 shrink-0 text-amber-600" size={19} />
          <div>
            <p className="text-sm font-semibold text-amber-900">
              Demo QR records
            </p>
            <p className="mt-1 text-xs leading-relaxed text-amber-800">
              The QR preview is decorative and is not a real scannable QR
              code. Records and revoke actions use temporary React state.
              Real QR generation, verification, scanning and database
              integration are not connected.
            </p>
          </div>
        </div>
      </div>

      {/* QR Details Modal */}
      {modal === "view" && selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-3 backdrop-blur-sm sm:p-6">
          <div className="my-auto w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                  QR Record Details
                </p>
                <h2 className="mt-1 text-lg font-bold text-slate-900">
                  {selected.id}
                </h2>
              </div>
              <button
                onClick={() => setModal(null)}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              <div className="flex flex-col items-center rounded-2xl bg-slate-50 p-5">
                <QRPreview code={selected.id} />
                <p className="mt-3 text-sm font-bold text-slate-800">
                  {selected.id}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Decorative preview — not scannable
                </p>
                <div className="mt-3">
                  <StatusBadge status={selected.status} />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  ["Student", selected.student, UserRound],
                  ["Roll Number", selected.rollNo, Hash],
                  ["Hostel", selected.hostel, Building2],
                  ["Outpass ID", selected.outpassId, QrCode],
                  ["Purpose", selected.purpose, ScanLine],
                  ["Issue Date", selected.issueDate, CalendarDays],
                  ["Expiry Date", selected.expiryDate, Clock],
                  ["Expiry Time", selected.expiryTime, Clock],
                ].map(([label, value, Icon]) => (
                  <div
                    key={label}
                    className="rounded-xl border border-slate-100 p-3"
                  >
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <Icon size={14} />
                      {label}
                    </div>
                    <p className="mt-1.5 break-words text-sm font-semibold text-slate-800">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              <button
                onClick={copyRecordId}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <Copy size={16} />
                {copied ? "Record ID Copied" : "Copy QR Record ID"}
              </button>

              {selected.status === "Active" && (
                <div className="rounded-xl border border-red-100 bg-red-50 p-4">
                  <div className="flex items-start gap-2">
                    <AlertCircle
                      size={17}
                      className="mt-0.5 shrink-0 text-red-600"
                    />
                    <div>
                      <p className="text-sm font-semibold text-red-800">
                        Revoke QR Record
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-red-700">
                        This demo action changes the record status to Revoked.
                        It does not invalidate a real QR token.
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={revokeRecord}
                    className="mt-3 w-full rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
                  >
                    Revoke QR Record
                  </button>
                </div>
              )}

              <div className="flex justify-end">
                <button
                  onClick={() => setModal(null)}
                  className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
