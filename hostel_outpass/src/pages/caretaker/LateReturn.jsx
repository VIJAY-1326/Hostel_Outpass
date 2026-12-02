
import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Eye,
  Filter,
  MapPin,
  Phone,
  Search,
  ShieldAlert,
  UserRound,
  X,
} from "lucide-react";

const initialRecords = [
  {
    id: "LR-2026-001",
    outpassId: "OP-2026-101",
    name: "Rahul Kumar",
    roll: "23A91A0501",
    room: "A-102",
    phone: "9876543210",
    destination: "Srikakulam",
    reason: "Family function",
    departure: "02 Dec 2026, 09:00 AM",
    expectedReturn: "02 Dec 2026, 04:00 PM",
    lastMovement: "Check-Out",
    lastMovementTime: "02 Dec 2026, 09:12 AM",
    overdue: "3 hours 45 minutes",
    overdueMinutes: 225,
    severity: "Critical",
    status: "Not Returned",
    parentPhone: "9876501234",
    remarks: "Student has not recorded a gate entry.",
  },
  {
    id: "LR-2026-002",
    outpassId: "OP-2026-102",
    name: "Suresh Reddy",
    roll: "23A91A0502",
    room: "A-108",
    phone: "9876543211",
    destination: "Visakhapatnam",
    reason: "Medical appointment",
    departure: "02 Dec 2026, 10:00 AM",
    expectedReturn: "02 Dec 2026, 05:00 PM",
    lastMovement: "Check-Out",
    lastMovementTime: "02 Dec 2026, 10:15 AM",
    overdue: "45 minutes",
    overdueMinutes: 45,
    severity: "Warning",
    status: "Not Returned",
    parentPhone: "9876501235",
    remarks: "Awaiting return gate transaction.",
  },
  {
    id: "LR-2026-003",
    outpassId: "OP-2026-103",
    name: "Kiran Teja",
    roll: "23A91A0503",
    room: "A-115",
    phone: "9876543212",
    destination: "Palasa",
    reason: "Personal work",
    departure: "01 Dec 2026, 08:00 AM",
    expectedReturn: "01 Dec 2026, 08:00 PM",
    lastMovement: "Check-Out",
    lastMovementTime: "01 Dec 2026, 08:10 AM",
    overdue: "21 hours",
    overdueMinutes: 1260,
    severity: "Critical",
    status: "Not Returned",
    parentPhone: "9876501236",
    remarks: "Requires follow-up by the hostel administration.",
  },
  {
    id: "LR-2026-004",
    outpassId: "OP-2026-104",
    name: "Arjun Varma",
    roll: "23A91A0504",
    room: "A-121",
    phone: "9876543213",
    destination: "Tekkali",
    reason: "Personal work",
    departure: "02 Dec 2026, 08:00 AM",
    expectedReturn: "02 Dec 2026, 03:00 PM",
    lastMovement: "Check-In",
    lastMovementTime: "02 Dec 2026, 04:20 PM",
    overdue: "1 hour 20 minutes",
    overdueMinutes: 80,
    severity: "Resolved",
    status: "Returned Late",
    parentPhone: "9876501237",
    remarks: "Student returned. Gate entry recorded.",
  },
  {
    id: "LR-2026-005",
    outpassId: "OP-2026-105",
    name: "Naveen Kumar",
    roll: "23A91A0505",
    room: "A-130",
    phone: "9876543214",
    destination: "Narasannapeta",
    reason: "Shopping",
    departure: "02 Dec 2026, 01:00 PM",
    expectedReturn: "02 Dec 2026, 06:00 PM",
    lastMovement: "Check-Out",
    lastMovementTime: "02 Dec 2026, 01:10 PM",
    overdue: "Not overdue",
    overdueMinutes: 0,
    severity: "Due Soon",
    status: "Not Returned",
    parentPhone: "9876501238",
    remarks: "Expected return time is approaching.",
  },
  {
    id: "LR-2026-006",
    outpassId: "OP-2026-106",
    name: "Sai Charan",
    roll: "23A91A0506",
    room: "A-135",
    phone: "9876543215",
    destination: "Amadalavalasa",
    reason: "Family visit",
    departure: "01 Dec 2026, 11:00 AM",
    expectedReturn: "01 Dec 2026, 07:00 PM",
    lastMovement: "Check-In",
    lastMovementTime: "01 Dec 2026, 08:05 PM",
    overdue: "1 hour 5 minutes",
    overdueMinutes: 65,
    severity: "Resolved",
    status: "Returned Late",
    parentPhone: "9876501239",
    remarks: "Late return recorded by gate security.",
  },
];

const severityStyles = {
  Critical: "bg-red-50 text-red-700 border-red-200",
  Warning: "bg-amber-50 text-amber-700 border-amber-200",
  Resolved: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Due Soon": "bg-blue-50 text-blue-700 border-blue-200",
};

const statusStyles = {
  "Not Returned": "bg-red-50 text-red-700",
  "Returned Late": "bg-emerald-50 text-emerald-700",
};

function StatCard({ label, value, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <div className={`rounded-xl p-2.5 ${color}`}>
          <Icon size={20} />
        </div>
      </div>
      <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
        {value}
      </p>
    </div>
  );
}

function Badge({ children, className = "" }) {
  return (
    <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${className}`}>
      {children}
    </span>
  );
}

export default function CaretakerLateReturn() {
  const [records] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [severity, setSeverity] = useState("All");
  const [status, setStatus] = useState("All");
  const [selected, setSelected] = useState(null);
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const filtered = useMemo(() => {
    const query = search.toLowerCase().trim();

    return records.filter((record) => {
      const matchesSearch =
        !query ||
        [
          record.name,
          record.roll,
          record.id,
          record.outpassId,
          record.destination,
          record.room,
        ].some((value) => value.toLowerCase().includes(query));

      const matchesSeverity =
        severity === "All" || record.severity === severity;

      const matchesStatus =
        status === "All" || record.status === status;

      return matchesSearch && matchesSeverity && matchesStatus;
    });
  }, [records, search, severity, status]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const stats = {
    critical: records.filter((r) => r.severity === "Critical").length,
    warning: records.filter((r) => r.severity === "Warning").length,
    resolved: records.filter((r) => r.severity === "Resolved").length,
    active: records.filter((r) => r.status === "Not Returned" && r.severity !== "Due Soon").length,
  };

  const exportCSV = () => {
    const headers = [
      "Record ID",
      "Student",
      "Roll Number",
      "Room",
      "Outpass ID",
      "Destination",
      "Expected Return",
      "Overdue",
      "Severity",
      "Status",
    ];

    const rows = filtered.map((r) => [
      r.id,
      r.name,
      r.roll,
      r.room,
      r.outpassId,
      r.destination,
      r.expectedReturn,
      r.overdue,
      r.severity,
      r.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "caretaker-late-returns.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const resetFilters = () => {
    setSearch("");
    setSeverity("All");
    setStatus("All");
    setPage(1);
  };

  const updateSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  return (
    <div className="min-h-screen space-y-6 bg-slate-50 p-4 sm:p-6 lg:p-8">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
            <span>Caretaker</span>
            <span>/</span>
            <span className="font-medium text-slate-700">Late Return Monitoring</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Late Return Monitoring
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Monitor students who have not returned within their approved outpass time.
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          <ArrowDownToLine size={18} />
          Export CSV
        </button>
      </div>

      {/* Demo notice */}
      <div className="flex gap-3 rounded-2xl border border-blue-200 bg-blue-50 p-4">
        <ShieldAlert className="mt-0.5 shrink-0 text-blue-700" size={21} />
        <div>
          <p className="text-sm font-semibold text-blue-900">Monitoring information</p>
          <p className="mt-1 text-sm leading-6 text-blue-800">
            This screen uses sample records for frontend demonstration. Actual overdue
            detection must use server time, approved outpass data, and verified gate
            transactions.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Critical Late Returns"
          value={stats.critical}
          icon={AlertTriangle}
          color="bg-red-50 text-red-600"
        />
        <StatCard
          label="Warning"
          value={stats.warning}
          icon={Clock3}
          color="bg-amber-50 text-amber-600"
        />
        <StatCard
          label="Returned Late"
          value={stats.resolved}
          icon={CheckCircle2}
          color="bg-emerald-50 text-emerald-600"
        />
        <StatCard
          label="Active Overdue"
          value={stats.active}
          icon={ShieldAlert}
          color="bg-violet-50 text-violet-600"
        />
      </div>

      {/* Alert summary */}
      <div className="rounded-2xl border border-red-200 bg-white p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-red-50 p-2.5 text-red-600">
            <AlertTriangle size={22} />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="font-semibold text-slate-900">Attention required</h2>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              {stats.critical} critical record(s) require follow-up. Check the latest
              gate movement and inform the hostel administration according to your
              institution's procedure.
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-4 flex items-center gap-2">
          <Filter size={18} className="text-slate-500" />
          <h2 className="font-semibold text-slate-900">Search & Filters</h2>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
          <div className="relative md:col-span-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              value={search}
              onChange={(e) => updateSearch(e.target.value)}
              placeholder="Search student, roll number, outpass ID..."
              className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <select
            value={severity}
            onChange={(e) => {
              setSeverity(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="All">All Severity</option>
            <option value="Critical">Critical</option>
            <option value="Warning">Warning</option>
            <option value="Due Soon">Due Soon</option>
            <option value="Resolved">Resolved</option>
          </select>

          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="All">All Status</option>
            <option value="Not Returned">Not Returned</option>
            <option value="Returned Late">Returned Late</option>
          </select>
        </div>

        <div className="mt-3 flex justify-end">
          <button
            onClick={resetFilters}
            className="text-sm font-semibold text-blue-700 hover:text-blue-900"
          >
            Reset filters
          </button>
        </div>
      </section>

      {/* Records */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-2 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-900">Late Return Records</h2>
            <p className="mt-1 text-sm text-slate-500">
              Showing {filtered.length} matching record(s)
            </p>
          </div>
          <Badge className="border-slate-200 bg-slate-50 text-slate-600">
            Boys Hostel · Block A
          </Badge>
        </div>

        {paginated.length === 0 ? (
          <div className="p-12 text-center">
            <CheckCircle2 className="mx-auto mb-3 text-emerald-500" size={38} />
            <h3 className="font-semibold text-slate-900">No records found</h3>
            <p className="mt-1 text-sm text-slate-500">
              Try changing your search or filter options.
            </p>
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Student</th>
                    <th className="px-5 py-4 font-semibold">Destination</th>
                    <th className="px-5 py-4 font-semibold">Expected Return</th>
                    <th className="px-5 py-4 font-semibold">Overdue</th>
                    <th className="px-5 py-4 font-semibold">Severity</th>
                    <th className="px-5 py-4 font-semibold">Status</th>
                    <th className="px-5 py-4 text-right font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {paginated.map((record) => (
                    <tr key={record.id} className="transition hover:bg-slate-50">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-900">{record.name}</p>
                        <p className="mt-1 text-xs text-slate-500">{record.roll}</p>
                        <p className="mt-1 text-xs text-slate-400">{record.room}</p>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1.5 text-slate-700">
                          <MapPin size={14} className="text-slate-400" />
                          {record.destination}
                        </div>
                        <p className="mt-1 text-xs text-slate-400">{record.outpassId}</p>
                      </td>
                      <td className="px-5 py-4 text-slate-600">{record.expectedReturn}</td>
                      <td className="px-5 py-4">
                        <span className="font-semibold text-slate-800">{record.overdue}</span>
                      </td>
                      <td className="px-5 py-4">
                        <Badge className={severityStyles[record.severity]}>
                          {record.severity}
                        </Badge>
                      </td>
                      <td className="px-5 py-4">
                        <Badge className={statusStyles[record.status]}>
                          {record.status}
                        </Badge>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          onClick={() => setSelected(record)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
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

            {/* Mobile and tablet cards */}
            <div className="grid gap-3 p-4 lg:hidden">
              {paginated.map((record) => (
                <div key={record.id} className="rounded-xl border border-slate-200 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-900">{record.name}</p>
                      <p className="mt-1 text-xs text-slate-500">{record.roll} · {record.room}</p>
                    </div>
                    <Badge className={severityStyles[record.severity]}>
                      {record.severity}
                    </Badge>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-xs text-slate-400">Destination</p>
                      <p className="mt-1 font-medium text-slate-700">{record.destination}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Overdue</p>
                      <p className="mt-1 font-semibold text-slate-800">{record.overdue}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-xs text-slate-400">Expected Return</p>
                      <p className="mt-1 text-slate-700">{record.expectedReturn}</p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <Badge className={statusStyles[record.status]}>{record.status}</Badge>
                    <button
                      onClick={() => setSelected(record)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white"
                    >
                      <Eye size={14} /> View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Pagination */}
        {filtered.length > 0 && (
          <div className="flex flex-col gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500">
              Page {currentPage} of {totalPages}
            </p>
            <div className="flex items-center gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft size={15} /> Previous
              </button>
              <button
                disabled={currentPage === totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next <ArrowRight size={15} />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Details modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="sticky top-0 flex items-center justify-between border-b border-slate-100 bg-white p-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Late Return Details</h2>
                <p className="mt-1 text-xs text-slate-500">{selected.id}</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Close details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className={severityStyles[selected.severity]}>
                  {selected.severity}
                </Badge>
                <Badge className={statusStyles[selected.status]}>
                  {selected.status}
                </Badge>
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-blue-100 p-3 text-blue-700">
                    <UserRound size={22} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">{selected.name}</h3>
                    <p className="text-sm text-slate-500">{selected.roll} · Room {selected.room}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  ["Outpass ID", selected.outpassId],
                  ["Destination", selected.destination],
                  ["Reason", selected.reason],
                  ["Departure", selected.departure],
                  ["Expected Return", selected.expectedReturn],
                  ["Overdue Duration", selected.overdue],
                  ["Last Gate Movement", selected.lastMovement],
                  ["Movement Time", selected.lastMovementTime],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl border border-slate-100 p-3">
                    <p className="text-xs font-medium text-slate-400">{label}</p>
                    <p className="mt-1 text-sm font-semibold text-slate-800">{value}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-slate-200 p-4">
                <h4 className="text-sm font-semibold text-slate-800">Contact Information</h4>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={`tel:${selected.phone}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                  >
                    <Phone size={15} /> Student: {selected.phone}
                  </a>
                  <a
                    href={`tel:${selected.parentPhone}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                  >
                    <Phone size={15} /> Parent: {selected.parentPhone}
                  </a>
                </div>
              </div>

              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                <p className="text-sm font-semibold text-amber-900">Monitoring Remarks</p>
                <p className="mt-1 text-sm leading-6 text-amber-800">{selected.remarks}</p>
              </div>
            </div>

            <div className="flex justify-end border-t border-slate-100 p-5">
              <button
                onClick={() => setSelected(null)}
                className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
