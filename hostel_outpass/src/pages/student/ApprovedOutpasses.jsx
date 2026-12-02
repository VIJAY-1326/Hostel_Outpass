
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Filter,
  CheckCircle2,
  QrCode,
  CalendarDays,
  Clock3,
  MapPin,
  Ticket,
  Eye,
  X,
  ShieldCheck,
  Download,
  ArrowUpRight,
  FileText,
  User,
  Phone,
} from "lucide-react";

const approvedPasses = [
  {
    id: "OP-2026-1042",
    destination: "Visakhapatnam",
    address: "MVP Colony, Visakhapatnam, Andhra Pradesh",
    reason: "Personal Work",
    departureDate: "2026-12-02",
    departureTime: "10:00 AM",
    returnDate: "2026-12-02",
    returnTime: "06:00 PM",
    parentName: "Ramesh Kumar",
    parentPhone: "******4321",
    approvedBy: "Boys Hostel Admin",
    approvedAt: "02 Dec 2026, 09:15 AM",
    transport: "Public Bus",
    status: "Approved",
    qrStatus: "Generated",
    notes: "Personal work in the city.",
  },
  {
    id: "OP-2026-1038",
    destination: "Tekkali",
    address: "Tekkali Main Road, Andhra Pradesh",
    reason: "Medical Appointment",
    departureDate: "2026-11-28",
    departureTime: "11:00 AM",
    returnDate: "2026-11-28",
    returnTime: "04:00 PM",
    parentName: "Ramesh Kumar",
    parentPhone: "******4321",
    approvedBy: "Boys Hostel Admin",
    approvedAt: "27 Nov 2026, 05:30 PM",
    transport: "Private Vehicle",
    status: "Completed",
    qrStatus: "Used",
    notes: "Medical consultation.",
  },
  {
    id: "OP-2026-1035",
    destination: "Srikakulam",
    address: "Srikakulam Town, Andhra Pradesh",
    reason: "Family Function",
    departureDate: "2026-12-05",
    departureTime: "09:00 AM",
    returnDate: "2026-12-05",
    returnTime: "07:00 PM",
    parentName: "Ramesh Kumar",
    parentPhone: "******4321",
    approvedBy: "Boys Hostel Admin",
    approvedAt: "01 Dec 2026, 03:20 PM",
    transport: "College Bus",
    status: "Approved",
    qrStatus: "Generated",
    notes: "Attending a family function.",
  },
];

const statusStyles = {
  Approved: "bg-green-50 text-green-700 border-green-200",
  Completed: "bg-blue-50 text-blue-700 border-blue-200",
};

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${
        statusStyles[status] || "bg-slate-50 text-slate-600 border-slate-200"
      }`}
    >
      <CheckCircle2 size={14} />
      {status}
    </span>
  );
}

function ApprovedOutpasses() {
  const [passes] = useState(approvedPasses);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedPass, setSelectedPass] = useState(null);

  const filteredPasses = useMemo(() => {
    return passes.filter((pass) => {
      const query = search.toLowerCase();

      const matchesSearch =
        pass.id.toLowerCase().includes(query) ||
        pass.destination.toLowerCase().includes(query) ||
        pass.reason.toLowerCase().includes(query);

      const matchesFilter =
        filter === "All" || pass.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [passes, search, filter]);

  const approvedCount = passes.filter(
    (pass) => pass.status === "Approved"
  ).length;

  const completedCount = passes.filter(
    (pass) => pass.status === "Completed"
  ).length;

  const qrCount = passes.filter(
    (pass) => pass.qrStatus === "Generated"
  ).length;

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const downloadPass = (pass) => {
    const content = `
HOSTEL OUTPASS MANAGEMENT SYSTEM
--------------------------------
OUTPASS DETAILS

Outpass ID: ${pass.id}
Destination: ${pass.destination}
Address: ${pass.address}
Reason: ${pass.reason}

Departure: ${formatDate(pass.departureDate)} - ${pass.departureTime}
Expected Return: ${formatDate(pass.returnDate)} - ${pass.returnTime}

Parent Name: ${pass.parentName}
Parent Contact: ${pass.parentPhone}

Approved By: ${pass.approvedBy}
Approved At: ${pass.approvedAt}
Status: ${pass.status}
QR Status: ${pass.qrStatus}

Note: This is a frontend demo pass summary.
    `.trim();

    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = `${pass.id}.txt`;
    anchor.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1400px] space-y-6">

        {/* Header */}
        <section>
          <div className="mb-2 flex items-center gap-2 text-xs text-slate-500">
            <Link to="/student/dashboard" className="hover:text-[#123C78]">
              Student Portal
            </Link>
            <span>/</span>
            <span className="font-medium text-[#123C78]">
              Approved Outpasses
            </span>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                Approved Outpasses
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                View your approved passes, schedules and QR code access.
              </p>
            </div>

            <Link
              to="/student/my-qr-code"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-900"
            >
              <QrCode size={18} />
              View My QR Code
            </Link>
          </div>
        </section>

        {/* Summary Cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "Approved Passes",
              value: approvedCount,
              note: "Currently approved",
              icon: CheckCircle2,
              style: "bg-green-50 text-green-700",
            },
            {
              label: "Completed Passes",
              value: completedCount,
              note: "Previous completed trips",
              icon: Ticket,
              style: "bg-blue-50 text-blue-700",
            },
            {
              label: "QR Codes Available",
              value: qrCount,
              note: "Generated demo QR passes",
              icon: QrCode,
              style: "bg-indigo-50 text-indigo-700",
            },
            {
              label: "Total Passes",
              value: passes.length,
              note: "All approved records",
              icon: FileText,
              style: "bg-amber-50 text-amber-700",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.style}`}>
                    <Icon size={21} />
                  </div>
                  <span className="text-2xl font-bold text-slate-900">
                    {item.value.toString().padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-4 text-sm font-bold text-slate-800">
                  {item.label}
                </h3>
                <p className="mt-1 text-xs text-slate-400">{item.note}</p>
              </div>
            );
          })}
        </section>

        {/* QR Information */}
        <section className="flex flex-col gap-4 rounded-2xl border border-blue-100 bg-blue-50/70 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#123C78] shadow-sm">
              <ShieldCheck size={22} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-800">
                Your approved pass is ready
              </h3>
              <p className="mt-1 max-w-2xl text-xs leading-5 text-slate-600">
                Use the QR code linked to your approved outpass at the main
                gate for check-out and check-in verification.
              </p>
            </div>
          </div>

          <Link
            to="/student/my-qr-code"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#123C78] px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-900"
          >
            Open QR Code <ArrowUpRight size={16} />
          </Link>
        </section>

        {/* Search and Filter */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by outpass ID, destination or reason..."
                className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#123C78] focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter size={17} className="text-slate-400" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="min-w-40 rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-600 outline-none focus:border-[#123C78]"
              >
                <option value="All">All Passes</option>
                <option value="Approved">Approved</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>
        </section>

        {/* Pass List */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-800">
                My Approved Passes
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {filteredPasses.length} pass(es) found
              </p>
            </div>

            <button
              onClick={() => {
                setSearch("");
                setFilter("All");
              }}
              className="text-xs font-semibold text-[#123C78] hover:underline"
            >
              Reset Filters
            </button>
          </div>

          {filteredPasses.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white px-5 py-14 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <Ticket size={26} />
              </div>
              <h3 className="mt-4 font-bold text-slate-800">
                No approved passes found
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Try another search or filter.
              </p>
            </div>
          ) : (
            filteredPasses.map((pass) => (
              <article
                key={pass.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-start sm:p-6">
                  <div className="flex items-start gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-700">
                      <Ticket size={22} />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-slate-900">
                          {pass.destination}
                        </h3>
                        <StatusBadge status={pass.status} />
                      </div>

                      <p className="mt-1 text-xs text-slate-500">
                        {pass.id} · {pass.reason}
                      </p>

                      <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-400">
                        <CheckCircle2 size={13} className="text-green-600" />
                        Approved by {pass.approvedBy}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedPass(pass)}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      <Eye size={15} />
                      Details
                    </button>

                    <button
                      onClick={() => downloadPass(pass)}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      <Download size={15} />
                      Download
                    </button>

                    {pass.status === "Approved" && (
                      <Link
                        to="/student/my-qr-code"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#123C78] px-3 py-2 text-xs font-semibold text-white hover:bg-blue-900"
                      >
                        <QrCode size={15} />
                        View QR
                      </Link>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 border-t border-slate-100 bg-slate-50/70 p-5 sm:grid-cols-3 sm:px-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#123C78]">
                      <CalendarDays size={17} />
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-400">Departure</p>
                      <p className="mt-1 text-sm font-semibold text-slate-700">
                        {formatDate(pass.departureDate)}
                      </p>
                      <p className="text-xs text-slate-500">
                        {pass.departureTime}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-green-700">
                      <Clock3 size={17} />
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-400">
                        Expected Return
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-700">
                        {formatDate(pass.returnDate)}
                      </p>
                      <p className="text-xs text-slate-500">
                        {pass.returnTime}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-indigo-700">
                      <QrCode size={17} />
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-400">QR Code Status</p>
                      <p className="mt-1 text-sm font-semibold text-slate-700">
                        {pass.qrStatus}
                      </p>
                      <p className="text-xs text-slate-500">
                        {pass.status === "Completed"
                          ? "Pass completed"
                          : "Available for gate verification"}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))
          )}
        </section>

        <footer className="border-t border-slate-200 py-4 text-center text-xs text-slate-400">
          Hostel Outpass Management System · Student Portal
        </footer>
      </div>

      {/* Pass Details Modal */}
      {selectedPass && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Outpass Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {selectedPass.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedPass(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {selectedPass.destination}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {selectedPass.reason}
                  </p>
                </div>
                <StatusBadge status={selectedPass.status} />
              </div>

              <div className="rounded-xl border border-green-100 bg-green-50 p-4">
                <div className="flex items-center gap-2 text-green-700">
                  <ShieldCheck size={18} />
                  <p className="text-sm font-bold">Admin Approved</p>
                </div>
                <p className="mt-2 text-xs text-green-700">
                  Approved by: {selectedPass.approvedBy}
                </p>
                <p className="mt-1 text-xs text-green-700">
                  Date: {selectedPass.approvedAt}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  ["Departure Date", formatDate(selectedPass.departureDate)],
                  ["Departure Time", selectedPass.departureTime],
                  ["Return Date", formatDate(selectedPass.returnDate)],
                  ["Return Time", selectedPass.returnTime],
                  ["Transport", selectedPass.transport],
                  ["QR Status", selectedPass.qrStatus],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl bg-slate-50 p-3">
                    <p className="text-[11px] text-slate-400">{label}</p>
                    <p className="mt-1 text-sm font-semibold text-slate-700">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <p className="flex items-center gap-2 text-xs font-bold text-slate-600">
                  <MapPin size={15} />
                  Destination Address
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  {selectedPass.address}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 p-4">
                <p className="flex items-center gap-2 text-xs font-bold text-slate-700">
                  <User size={15} />
                  Parent / Guardian Details
                </p>
                <p className="mt-3 text-sm font-semibold text-slate-700">
                  {selectedPass.parentName}
                </p>
                <p className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                  <Phone size={13} />
                  {selectedPass.parentPhone}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold text-slate-600">
                  Additional Notes
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {selectedPass.notes || "No additional notes."}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-slate-100 p-5 sm:flex-row">
              {selectedPass.status === "Approved" && (
                <Link
                  to="/student/my-qr-code"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#123C78] px-4 py-3 text-sm font-semibold text-white hover:bg-blue-900"
                >
                  <QrCode size={17} />
                  Open QR Code
                </Link>
              )}

              <button
                onClick={() => setSelectedPass(null)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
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

export default ApprovedOutpasses;
