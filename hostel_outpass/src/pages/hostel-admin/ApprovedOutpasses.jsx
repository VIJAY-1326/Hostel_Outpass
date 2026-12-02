
import React, { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Download,
  Eye,
  QrCode,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Users,
  ClipboardCheck,
  CalendarDays,
  MapPin,
  Phone,
  User,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  X,
  Ban,
  AlertCircle,
  ArrowUpRight,
  FileCheck2,
  Ticket,
} from "lucide-react";

const initialOutpasses = [
  {
    id: "OP-2026-003",
    qrId: "QR-2026-003",
    student: "Rahul Reddy",
    rollNo: "22CS120",
    department: "Computer Science",
    year: "3rd Year",
    hostel: "Boys Hostel - B",
    room: "B-302",
    phone: "9876543214",
    parentPhone: "9876543215",
    type: "Medical",
    destination: "City Hospital",
    reason: "Medical appointment",
    fromDate: "2026-12-02",
    toDate: "2026-12-02",
    departure: "11:00 AM",
    returnTime: "02:00 PM",
    approvedAt: "2026-12-01T10:30:00",
    approvedBy: "Hostel Admin",
    status: "Active",
    qrStatus: "Active",
    gateStatus: "Not checked out",
    remarks: "Approved after parent OTP verification.",
  },
  {
    id: "OP-2026-008",
    qrId: "QR-2026-008",
    student: "Priya Sharma",
    rollNo: "22CS115",
    department: "Data Science",
    year: "3rd Year",
    hostel: "Girls Hostel - A",
    room: "A-105",
    phone: "9876543212",
    parentPhone: "9876543213",
    type: "Home Visit",
    destination: "Srikakulam",
    reason: "Weekend home visit",
    fromDate: "2026-12-03",
    toDate: "2026-12-04",
    departure: "09:00 AM",
    returnTime: "07:00 PM",
    approvedAt: "2026-12-01T11:20:00",
    approvedBy: "Hostel Admin",
    status: "Active",
    qrStatus: "Active",
    gateStatus: "Not checked out",
    remarks: "Parent OTP verified.",
  },
  {
    id: "OP-2026-009",
    qrId: "QR-2026-009",
    student: "Sneha Rao",
    rollNo: "22CS132",
    department: "Data Science",
    year: "3rd Year",
    hostel: "Girls Hostel - B",
    room: "B-210",
    phone: "9876543216",
    parentPhone: "9876543217",
    type: "Personal Work",
    destination: "Vizianagaram",
    reason: "Personal work",
    fromDate: "2026-12-01",
    toDate: "2026-12-01",
    departure: "10:00 AM",
    returnTime: "05:00 PM",
    approvedAt: "2026-11-30T14:10:00",
    approvedBy: "Hostel Admin",
    status: "Used",
    qrStatus: "Used",
    gateStatus: "Checked in",
    remarks: "Entry and exit recorded.",
  },
  {
    id: "OP-2026-010",
    qrId: "QR-2026-010",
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
    fromDate: "2026-11-28",
    toDate: "2026-11-29",
    departure: "08:00 AM",
    returnTime: "08:00 PM",
    approvedAt: "2026-11-27T12:00:00",
    approvedBy: "Hostel Admin",
    status: "Expired",
    qrStatus: "Expired",
    gateStatus: "Not checked out",
    remarks: "Validity period completed.",
  },
  {
    id: "OP-2026-011",
    qrId: "QR-2026-011",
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
    fromDate: "2026-12-04",
    toDate: "2026-12-04",
    departure: "09:30 AM",
    returnTime: "01:30 PM",
    approvedAt: "2026-12-01T15:00:00",
    approvedBy: "Hostel Admin",
    status: "Active",
    qrStatus: "Active",
    gateStatus: "Not checked out",
    remarks: "Medical request approved.",
  },
  {
    id: "OP-2026-012",
    qrId: "QR-2026-012",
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
    fromDate: "2026-11-25",
    toDate: "2026-11-25",
    departure: "01:00 PM",
    returnTime: "06:00 PM",
    approvedAt: "2026-11-24T09:00:00",
    approvedBy: "Hostel Admin",
    status: "Used",
    qrStatus: "Used",
    gateStatus: "Checked in",
    remarks: "Completed successfully.",
  },
];

const statusStyles = {
  Active: "bg-emerald-50 text-emerald-700 border-emerald-100",
  Used: "bg-blue-50 text-blue-700 border-blue-100",
  Expired: "bg-slate-100 text-slate-600 border-slate-200",
  Revoked: "bg-rose-50 text-rose-700 border-rose-100",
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
  const icons = {
    Active: CheckCircle2,
    Used: ShieldCheck,
    Expired: Clock,
    Revoked: Ban,
  };

  const Icon = icons[status] || AlertCircle;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${
        statusStyles[status] || statusStyles.Expired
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
    violet: "bg-violet-50 text-violet-600",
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

function ConfirmModal({ item, onCancel, onConfirm }) {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="revoke-title"
        className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
          <Ban size={24} />
        </div>

        <h2 id="revoke-title" className="mt-4 text-lg font-bold text-slate-900">
          Revoke Approved Outpass?
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Are you sure you want to revoke the outpass for{" "}
          <strong className="text-slate-800">{item.student}</strong>?
          This will mark its demo status as revoked.
        </p>

        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 rounded-xl bg-rose-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-rose-700"
          >
            Confirm Revoke
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ApprovedOutpasses() {
  const [outpasses, setOutpasses] = useState(initialOutpasses);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [hostelFilter, setHostelFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedOutpass, setSelectedOutpass] = useState(null);
  const [revokeTarget, setRevokeTarget] = useState(null);
  const [message, setMessage] = useState("");
  const [page, setPage] = useState(1);

  const pageSize = 5;

  const filteredOutpasses = useMemo(() => {
    return outpasses.filter((item) => {
      const query = search.toLowerCase();

      const matchesSearch =
        item.id.toLowerCase().includes(query) ||
        item.student.toLowerCase().includes(query) ||
        item.rollNo.toLowerCase().includes(query) ||
        item.qrId.toLowerCase().includes(query) ||
        item.destination.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const matchesHostel =
        hostelFilter === "All" || item.hostel === hostelFilter;

      const matchesType = typeFilter === "All" || item.type === typeFilter;

      return matchesSearch && matchesStatus && matchesHostel && matchesType;
    });
  }, [outpasses, search, statusFilter, hostelFilter, typeFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredOutpasses.length / pageSize)
  );

  const safePage = Math.min(page, totalPages);

  const paginatedOutpasses = filteredOutpasses.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const counts = {
    total: outpasses.length,
    active: outpasses.filter((item) => item.status === "Active").length,
    used: outpasses.filter((item) => item.status === "Used").length,
    expired: outpasses.filter(
      (item) => item.status === "Expired" || item.status === "Revoked"
    ).length,
  };

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setHostelFilter("All");
    setTypeFilter("All");
    setPage(1);
  };

  const showMessage = (text) => {
    setMessage(text);
    window.setTimeout(() => setMessage(""), 3000);
  };

  const revokeOutpass = () => {
    if (!revokeTarget) return;

    const id = revokeTarget.id;

    setOutpasses((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              status: "Revoked",
              qrStatus: "Revoked",
              remarks: "Revoked by Hostel Admin.",
            }
          : item
      )
    );

    setSelectedOutpass((previous) =>
      previous?.id === id
        ? {
            ...previous,
            status: "Revoked",
            qrStatus: "Revoked",
            remarks: "Revoked by Hostel Admin.",
          }
        : previous
    );

    setRevokeTarget(null);
    showMessage("Outpass revoked successfully in demo mode.");
  };

  const exportCSV = () => {
    const headers = [
      "Outpass ID",
      "QR ID",
      "Student",
      "Roll Number",
      "Hostel",
      "Room",
      "Type",
      "Destination",
      "From Date",
      "To Date",
      "Approved At",
      "Approved By",
      "Status",
      "QR Status",
      "Gate Status",
    ];

    const rows = filteredOutpasses.map((item) => [
      item.id,
      item.qrId,
      item.student,
      item.rollNo,
      item.hostel,
      item.room,
      item.type,
      item.destination,
      item.fromDate,
      item.toDate,
      formatDateTime(item.approvedAt),
      item.approvedBy,
      item.status,
      item.qrStatus,
      item.gateStatus,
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
    anchor.download = "approved-outpasses.csv";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const activeFilterCount = [
    statusFilter !== "All",
    hostelFilter !== "All",
    typeFilter !== "All",
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-[#f5f7fb] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-6">

        {/* HEADER */}

        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-blue-600">
              <FileCheck2 size={15} />
              Outpass Management
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Approved Outpasses
            </h1>

            <p className="mt-1.5 text-sm text-slate-500">
              Monitor approved student outpasses and their QR status.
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

        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3">
          <AlertCircle size={18} className="mt-0.5 shrink-0 text-blue-600" />
          <div>
            <p className="text-sm font-semibold text-blue-900">
              Approved outpass records
            </p>
            <p className="mt-1 text-xs leading-5 text-blue-700">
              Sample records are displayed for frontend testing. QR generation,
              actual gate scanning and permanent revocation require backend
              integration.
            </p>
          </div>
        </div>

        {/* STATISTICS */}

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Approved"
            value={counts.total}
            description="All approved records"
            icon={ClipboardCheck}
            color="blue"
          />

          <StatCard
            title="Active Outpasses"
            value={counts.active}
            description="Currently valid in demo data"
            icon={CheckCircle2}
            color="emerald"
          />

          <StatCard
            title="Used Outpasses"
            value={counts.used}
            description="Completed gate activity"
            icon={ShieldCheck}
            color="violet"
          />

          <StatCard
            title="Expired / Revoked"
            value={counts.expired}
            description="No longer active"
            icon={Clock}
            color="amber"
          />
        </section>

        {/* MESSAGE */}

        {message && (
          <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm font-medium text-blue-800">
            <CheckCircle2 size={17} />
            {message}
          </div>
        )}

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
                placeholder="Search outpass ID, student, roll number or QR ID..."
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
            <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-3">
              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-500">
                  Outpass Status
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
                  <option value="Active">Active</option>
                  <option value="Used">Used</option>
                  <option value="Expired">Expired</option>
                  <option value="Revoked">Revoked</option>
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
            </div>
          )}
        </section>

        {/* TABLE */}

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Approved Applications
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                View and manage approved outpass records.
              </p>
            </div>

            <span className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
              {filteredOutpasses.length} Records
            </span>
          </div>

          {/* DESKTOP TABLE */}

          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full min-w-[1100px] text-left">
              <thead className="bg-slate-50">
                <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <th className="px-5 py-4">Student</th>
                  <th className="px-5 py-4">Outpass / QR ID</th>
                  <th className="px-5 py-4">Destination</th>
                  <th className="px-5 py-4">Schedule</th>
                  <th className="px-5 py-4">QR Status</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {paginatedOutpasses.map((item) => (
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
                      <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                        <QrCode size={12} /> {item.qrId}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-slate-700">
                        {item.destination}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">{item.type}</p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-slate-700">
                        {formatDate(item.fromDate)}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Return: {formatDate(item.toDate)}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={item.qrStatus} />
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={item.status} />
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedOutpass(item)}
                          title="View details"
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Eye size={16} />
                        </button>

                        {item.status === "Active" && (
                          <button
                            type="button"
                            onClick={() => setRevokeTarget(item)}
                            title="Revoke outpass"
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-50 text-rose-600 transition hover:bg-rose-600 hover:text-white"
                          >
                            <Ban size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* MOBILE / TABLET CARDS */}

          <div className="grid grid-cols-1 gap-3 p-4 lg:hidden">
            {paginatedOutpasses.map((item) => (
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
                    <p className="text-[11px] text-slate-400">QR ID</p>
                    <p className="mt-1 text-xs font-semibold text-slate-700">
                      {item.qrId}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] text-slate-400">Destination</p>
                    <p className="mt-1 text-xs font-semibold text-slate-700">
                      {item.destination}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] text-slate-400">Departure</p>
                    <p className="mt-1 text-xs font-semibold text-slate-700">
                      {formatDate(item.fromDate)}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <StatusBadge status={item.qrStatus} />

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedOutpass(item)}
                      className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
                    >
                      <Eye size={14} /> Details
                    </button>

                    {item.status === "Active" && (
                      <button
                        type="button"
                        onClick={() => setRevokeTarget(item)}
                        className="flex items-center gap-1.5 rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-600 hover:text-white"
                      >
                        <Ban size={14} /> Revoke
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* EMPTY STATE */}

          {paginatedOutpasses.length === 0 && (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <Ticket size={27} />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-800">
                No approved outpasses found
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

          {filteredOutpasses.length > 0 && (
            <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-xs text-slate-500">
                Showing{" "}
                <strong className="text-slate-800">
                  {(safePage - 1) * pageSize + 1}
                </strong>{" "}
                to{" "}
                <strong className="text-slate-800">
                  {Math.min(safePage * pageSize, filteredOutpasses.length)}
                </strong>{" "}
                of{" "}
                <strong className="text-slate-800">
                  {filteredOutpasses.length}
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
          Hostel Outpass Management System · Approved Outpasses
        </footer>
      </div>

      {/* DETAILS MODAL */}

      {selectedOutpass && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm sm:p-5"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedOutpass(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="outpass-modal-title"
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                  Approved Outpass Details
                </p>
                <h2
                  id="outpass-modal-title"
                  className="mt-1 text-lg font-bold text-slate-900"
                >
                  {selectedOutpass.id}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedOutpass(null)}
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
                    {selectedOutpass.student}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {selectedOutpass.rollNo} · {selectedOutpass.department}
                  </p>
                </div>
                <StatusBadge status={selectedOutpass.status} />
              </div>

              <section>
                <h3 className="mb-2 text-sm font-bold text-slate-800">
                  Student Information
                </h3>

                <div className="grid grid-cols-1 gap-x-6 divide-y divide-slate-100 sm:grid-cols-2 sm:divide-y-0">
                  <DetailItem
                    icon={User}
                    label="Student Name"
                    value={selectedOutpass.student}
                  />
                  <DetailItem
                    icon={ClipboardCheck}
                    label="Roll Number"
                    value={selectedOutpass.rollNo}
                  />
                  <DetailItem
                    icon={MapPin}
                    label="Hostel / Room"
                    value={`${selectedOutpass.hostel} · ${selectedOutpass.room}`}
                  />
                  <DetailItem
                    icon={Phone}
                    label="Student Phone"
                    value={selectedOutpass.phone}
                  />
                  <DetailItem
                    icon={Phone}
                    label="Parent Phone"
                    value={selectedOutpass.parentPhone}
                  />
                </div>
              </section>

              <section className="border-t border-slate-100 pt-4">
                <h3 className="mb-2 text-sm font-bold text-slate-800">
                  Outpass Schedule
                </h3>

                <div className="grid grid-cols-1 gap-x-6 divide-y divide-slate-100 sm:grid-cols-2 sm:divide-y-0">
                  <DetailItem
                    icon={Ticket}
                    label="Outpass Type"
                    value={selectedOutpass.type}
                  />
                  <DetailItem
                    icon={MapPin}
                    label="Destination"
                    value={selectedOutpass.destination}
                  />
                  <DetailItem
                    icon={CalendarDays}
                    label="Departure Date"
                    value={formatDate(selectedOutpass.fromDate)}
                  />
                  <DetailItem
                    icon={CalendarDays}
                    label="Return Date"
                    value={formatDate(selectedOutpass.toDate)}
                  />
                  <DetailItem
                    icon={Clock}
                    label="Departure Time"
                    value={selectedOutpass.departure}
                  />
                  <DetailItem
                    icon={Clock}
                    label="Expected Return"
                    value={selectedOutpass.returnTime}
                  />
                </div>
              </section>

              <section className="border-t border-slate-100 pt-4">
                <h3 className="mb-2 text-sm font-bold text-slate-800">
                  Approval & Gate Information
                </h3>

                <div className="grid grid-cols-1 gap-x-6 divide-y divide-slate-100 sm:grid-cols-2 sm:divide-y-0">
                  <DetailItem
                    icon={CalendarDays}
                    label="Approved At"
                    value={formatDateTime(selectedOutpass.approvedAt)}
                  />
                  <DetailItem
                    icon={User}
                    label="Approved By"
                    value={selectedOutpass.approvedBy}
                  />
                  <DetailItem
                    icon={QrCode}
                    label="QR Record ID"
                    value={selectedOutpass.qrId}
                  />
                  <DetailItem
                    icon={ShieldCheck}
                    label="Gate Status"
                    value={selectedOutpass.gateStatus}
                  />
                </div>
              </section>

              <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                <div className="flex items-start gap-3">
                  <QrCode
                    size={21}
                    className="mt-0.5 shrink-0 text-blue-600"
                  />
                  <div>
                    <p className="text-sm font-semibold text-blue-900">
                      QR Code Record
                    </p>
                    <p className="mt-1 text-xs leading-5 text-blue-700">
                      QR ID: {selectedOutpass.qrId}. This is a record reference
                      only; a scannable QR image is not generated by this demo.
                    </p>
                    <p className="mt-2">
                      <StatusBadge status={selectedOutpass.qrStatus} />
                    </p>
                  </div>
                </div>
              </div>

              {selectedOutpass.remarks && (
                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-xs font-semibold text-slate-500">
                    Admin Remarks
                  </p>
                  <p className="mt-1 text-sm text-slate-700">
                    {selectedOutpass.remarks}
                  </p>
                </div>
              )}

              {selectedOutpass.status === "Active" && (
                <button
                  type="button"
                  onClick={() => setRevokeTarget(selectedOutpass)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700 transition hover:bg-rose-600 hover:text-white"
                >
                  <Ban size={17} />
                  Revoke This Outpass
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* REVOKE CONFIRMATION */}

      <ConfirmModal
        item={revokeTarget}
        onCancel={() => setRevokeTarget(null)}
        onConfirm={revokeOutpass}
      />
    </div>
  );
}
