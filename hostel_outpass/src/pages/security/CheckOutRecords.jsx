
import React, { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Download,
  LogOut,
  CalendarDays,
  Clock,
  User,
  MapPin,
  CheckCircle2,
  XCircle,
  Eye,
  RotateCcw,
  ArrowUpDown,
  ShieldCheck,
} from "lucide-react";

const initialRecords = [
  {
    id: "OP-2026-1042",
    name: "Rahul Kumar",
    roll: "23A91A0501",
    hostel: "Boys Hostel - A",
    destination: "Visakhapatnam",
    reason: "Personal Work",
    date: "2026-12-02",
    time: "09:42 AM",
    status: "Completed",
    security: "Gate Staff 01",
  },
  {
    id: "OP-2026-1045",
    name: "Kiran Kumar",
    roll: "23A91A0503",
    hostel: "Boys Hostel - A",
    destination: "Srikakulam",
    reason: "Family Function",
    date: "2026-12-02",
    time: "10:15 AM",
    status: "Outside",
    security: "Gate Staff 01",
  },
  {
    id: "OP-2026-1047",
    name: "Arjun Reddy",
    roll: "23A91A0507",
    hostel: "Boys Hostel - B",
    destination: "Tekkali",
    reason: "Personal Work",
    date: "2026-12-02",
    time: "10:30 AM",
    status: "Outside",
    security: "Gate Staff 02",
  },
  {
    id: "OP-2026-1038",
    name: "Suresh Kumar",
    roll: "23A91A0510",
    hostel: "Boys Hostel - A",
    destination: "Palasa",
    reason: "Medical Appointment",
    date: "2026-12-02",
    time: "08:20 AM",
    status: "Completed",
    security: "Gate Staff 01",
  },
  {
    id: "OP-2026-1035",
    name: "Manoj Kumar",
    roll: "23A91A0512",
    hostel: "Boys Hostel - C",
    destination: "Narasannapeta",
    reason: "Personal Work",
    date: "2026-12-01",
    time: "04:45 PM",
    status: "Completed",
    security: "Gate Staff 02",
  },
  {
    id: "OP-2026-1032",
    name: "Vamsi Krishna",
    roll: "23A91A0515",
    hostel: "Boys Hostel - B",
    destination: "Srikakulam",
    reason: "Family Function",
    date: "2026-12-01",
    time: "03:30 PM",
    status: "Outside",
    security: "Gate Staff 01",
  },
];

const statusStyles = {
  Completed: "bg-emerald-50 text-emerald-700",
  Outside: "bg-blue-50 text-blue-700",
};

export default function CheckOutRecords() {
  const [records] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [hostelFilter, setHostelFilter] = useState("All");
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [sortOrder, setSortOrder] = useState("newest");

  const filteredRecords = useMemo(() => {
    let result = records.filter((record) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        record.name.toLowerCase().includes(searchValue) ||
        record.roll.toLowerCase().includes(searchValue) ||
        record.id.toLowerCase().includes(searchValue) ||
        record.destination.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || record.status === statusFilter;

      const matchesDate =
        !dateFilter || record.date === dateFilter;

      const matchesHostel =
        hostelFilter === "All" || record.hostel === hostelFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesDate &&
        matchesHostel
      );
    });

    result.sort((a, b) => {
      const comparison = `${a.date} ${a.time}`.localeCompare(
        `${b.date} ${b.time}`
      );
      return sortOrder === "newest" ? -comparison : comparison;
    });

    return result;
  }, [records, search, statusFilter, dateFilter, hostelFilter, sortOrder]);

  const today = "2026-12-02";

  const todayCount = records.filter((r) => r.date === today).length;
  const outsideCount = records.filter(
    (r) => r.status === "Outside"
  ).length;
  const completedCount = records.filter(
    (r) => r.status === "Completed"
  ).length;

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setDateFilter("");
    setHostelFilter("All");
    setSortOrder("newest");
  };

  const exportCSV = () => {
    const headers = [
      "Outpass ID",
      "Student Name",
      "Roll Number",
      "Hostel",
      "Destination",
      "Reason",
      "Date",
      "Time",
      "Status",
      "Security Staff",
    ];

    const rows = filteredRecords.map((r) => [
      r.id,
      r.name,
      r.roll,
      r.hostel,
      r.destination,
      r.reason,
      r.date,
      r.time,
      r.status,
      r.security,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "security-checkout-records.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Page Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm font-medium text-blue-700">
              <ShieldCheck size={17} />
              Gate Security
            </div>

            <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              Check-Out Records
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              View and monitor students who have exited through the main gate.
            </p>
          </div>

          <button
            onClick={exportCSV}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0D3062]"
          >
            <Download size={17} />
            Export CSV
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard
            title="Total Check-Outs"
            value={records.length}
            subtitle="All available records"
            icon={LogOut}
            iconStyle="bg-blue-50 text-blue-700"
          />

          <StatCard
            title="Today's Check-Outs"
            value={todayCount}
            subtitle="Recorded today"
            icon={CalendarDays}
            iconStyle="bg-violet-50 text-violet-700"
          />

          <StatCard
            title="Currently Outside"
            value={outsideCount}
            subtitle="Students not yet checked in"
            icon={MapPin}
            iconStyle="bg-amber-50 text-amber-700"
          />
        </div>

        {/* Quick Summary */}
        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
              <CheckCircle2 size={22} />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">
                Completed Check-Out Transactions
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Students who have a corresponding completed return record
              </p>
            </div>
          </div>

          <p className="text-2xl font-bold text-emerald-700">
            {completedCount}
          </p>
        </div>

        {/* Filters */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Filter size={18} className="text-blue-700" />
            <h2 className="font-bold text-slate-900">Filter Records</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {/* Search */}
            <div className="xl:col-span-2">
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                Search Student / Outpass ID
              </label>

              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, roll number, ID..."
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            {/* Status */}
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                Transaction Status
              </label>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">All Statuses</option>
                <option value="Outside">Currently Outside</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            {/* Hostel */}
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                Hostel
              </label>

              <select
                value={hostelFilter}
                onChange={(e) => setHostelFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">All Hostels</option>
                <option value="Boys Hostel - A">Boys Hostel - A</option>
                <option value="Boys Hostel - B">Boys Hostel - B</option>
                <option value="Boys Hostel - C">Boys Hostel - C</option>
              </select>
            </div>

            {/* Date */}
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                Check-Out Date
              </label>

              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            {/* Sort */}
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                Sort By
              </label>

              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={resetFilters}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                <RotateCcw size={16} />
                Reset Filters
              </button>
            </div>
          </div>
        </div>

        {/* Records Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-2 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-bold text-slate-900">
                Student Check-Out History
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Records of student exits at the main gate
              </p>
            </div>

            <span className="w-fit rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
              {filteredRecords.length} Records Found
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Student Details</th>
                  <th className="px-5 py-4 font-semibold">Outpass ID</th>
                  <th className="px-5 py-4 font-semibold">Destination</th>
                  <th className="px-5 py-4 font-semibold">Date & Time</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-center font-semibold">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredRecords.map((record) => (
                  <tr
                    key={record.id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">
                          {record.name
                            .split(" ")
                            .map((part) => part[0])
                            .join("")
                            .slice(0, 2)}
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-slate-800">
                            {record.name}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {record.roll}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {record.hostel}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span className="text-sm font-semibold text-blue-700">
                        {record.id}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <p className="flex items-center gap-1.5 text-sm font-medium text-slate-700">
                        <MapPin size={14} className="text-slate-400" />
                        {record.destination}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {record.reason}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm text-slate-700">
                        {new Date(`${record.date}T00:00:00`).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                      <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                        <Clock size={13} />
                        {record.time}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                          statusStyles[record.status]
                        }`}
                      >
                        {record.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-center">
                      <button
                        onClick={() => setSelectedRecord(record)}
                        title="View details"
                        className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                      >
                        <Eye size={17} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredRecords.length === 0 && (
              <div className="px-5 py-14 text-center">
                <Search
                  size={30}
                  className="mx-auto text-slate-300"
                />
                <h3 className="mt-3 font-semibold text-slate-800">
                  No records found
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Try changing your search or filter options.
                </p>
              </div>
            )}
          </div>

          <div className="border-t border-slate-100 px-5 py-4">
            <p className="text-xs text-slate-400">
              Showing {filteredRecords.length} of {records.length} demo records
            </p>
          </div>
        </div>

        {/* Details Modal */}
        {selectedRecord && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
            onClick={() => setSelectedRecord(null)}
          >
            <div
              className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-100 p-5">
                <div>
                  <h2 className="font-bold text-slate-900">
                    Check-Out Details
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    {selectedRecord.id}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedRecord(null)}
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                >
                  <XCircle size={21} />
                </button>
              </div>

              <div className="space-y-4 p-5">
                <div className="flex items-center gap-3 rounded-xl bg-blue-50 p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-blue-700">
                    <User size={23} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">
                      {selectedRecord.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {selectedRecord.roll}
                    </p>
                  </div>
                </div>

                <DetailRow label="Hostel" value={selectedRecord.hostel} />
                <DetailRow label="Destination" value={selectedRecord.destination} />
                <DetailRow label="Reason" value={selectedRecord.reason} />
                <DetailRow label="Date" value={selectedRecord.date} />
                <DetailRow label="Check-Out Time" value={selectedRecord.time} />
                <DetailRow label="Security Staff" value={selectedRecord.security} />

                <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-sm text-slate-500">
                    Transaction Status
                  </span>
                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                      statusStyles[selectedRecord.status]
                    }`}
                  >
                    {selectedRecord.status}
                  </span>
                </div>
              </div>

              <div className="border-t border-slate-100 p-5">
                <button
                  onClick={() => setSelectedRecord(null)}
                  className="w-full rounded-xl bg-[#123C78] py-3 text-sm font-semibold text-white hover:bg-[#0D3062]"
                >
                  Close Details
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Note */}
        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <ShieldCheck size={19} className="mt-0.5 shrink-0 text-blue-700" />
          <p className="text-xs leading-5 text-blue-800">
            Check-out records are generated when security verifies an approved
            outpass and records the student's exit. This page currently uses
            sample data; live gate records will be loaded from the backend later.
          </p>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, subtitle, icon: Icon, iconStyle }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className={`rounded-xl p-3 ${iconStyle}`}>
          <Icon size={22} />
        </div>
        <ArrowUpDown size={16} className="text-slate-300" />
      </div>

      <p className="mt-4 text-sm font-medium text-slate-500">{title}</p>
      <h3 className="mt-1 text-3xl font-bold text-slate-900">{value}</h3>
      <p className="mt-2 text-xs text-slate-400">{subtitle}</p>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3">
      <span className="text-xs text-slate-500">{label}</span>
      <span className="text-right text-sm font-semibold text-slate-800">
        {value}
      </span>
    </div>
  );
}
