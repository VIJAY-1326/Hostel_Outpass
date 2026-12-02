
import React, { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Download,
  Activity,
  LogOut,
  LogIn,
  CalendarDays,
  Clock,
  User,
  MapPin,
  CheckCircle2,
  XCircle,
  Eye,
  RotateCcw,
  ShieldCheck,
  ArrowDownUp,
  FileText,
  ArrowUpRight,
} from "lucide-react";

const initialTransactions = [
  {
    id: "TXN-2026-1001",
    outpassId: "OP-2026-1042",
    name: "Rahul Kumar",
    roll: "23A91A0501",
    hostel: "Boys Hostel - A",
    destination: "Visakhapatnam",
    type: "Check-Out",
    date: "2026-12-02",
    time: "09:42 AM",
    status: "Success",
    security: "Gate Staff 01",
  },
  {
    id: "TXN-2026-1002",
    outpassId: "OP-2026-1041",
    name: "Priya Sharma",
    roll: "23A91A0502",
    hostel: "Girls Hostel - B",
    destination: "Srikakulam",
    type: "Check-In",
    date: "2026-12-02",
    time: "09:30 AM",
    status: "Success",
    security: "Gate Staff 01",
  },
  {
    id: "TXN-2026-1003",
    outpassId: "OP-2026-1045",
    name: "Kiran Kumar",
    roll: "23A91A0503",
    hostel: "Boys Hostel - A",
    destination: "Srikakulam",
    type: "Check-Out",
    date: "2026-12-02",
    time: "10:15 AM",
    status: "Success",
    security: "Gate Staff 02",
  },
  {
    id: "TXN-2026-1004",
    outpassId: "OP-2026-1038",
    name: "Suresh Kumar",
    roll: "23A91A0510",
    hostel: "Boys Hostel - A",
    destination: "Palasa",
    type: "Check-In",
    date: "2026-12-02",
    time: "01:15 PM",
    status: "Success",
    security: "Gate Staff 01",
  },
  {
    id: "TXN-2026-1005",
    outpassId: "OP-2026-1047",
    name: "Arjun Reddy",
    roll: "23A91A0507",
    hostel: "Boys Hostel - B",
    destination: "Tekkali",
    type: "Check-Out",
    date: "2026-12-02",
    time: "10:30 AM",
    status: "Success",
    security: "Gate Staff 02",
  },
  {
    id: "TXN-2026-1006",
    outpassId: "OP-2026-1032",
    name: "Vamsi Krishna",
    roll: "23A91A0515",
    hostel: "Boys Hostel - B",
    destination: "Srikakulam",
    type: "Check-Out",
    date: "2026-12-01",
    time: "03:30 PM",
    status: "Success",
    security: "Gate Staff 01",
  },
  {
    id: "TXN-2026-1007",
    outpassId: "OP-2026-1032",
    name: "Vamsi Krishna",
    roll: "23A91A0515",
    hostel: "Boys Hostel - B",
    destination: "Srikakulam",
    type: "Check-In",
    date: "2026-12-01",
    time: "06:45 PM",
    status: "Success",
    security: "Gate Staff 02",
  },
];

const typeStyles = {
  "Check-Out": "bg-blue-50 text-blue-700",
  "Check-In": "bg-emerald-50 text-emerald-700",
};

export default function RecentTransactions() {
  const [transactions] = useState(initialTransactions);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [hostelFilter, setHostelFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("newest");
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  const today = "2026-12-02";

  const todayTransactions = transactions.filter(
    (item) => item.date === today
  ).length;

  const checkOutCount = transactions.filter(
    (item) => item.type === "Check-Out"
  ).length;

  const checkInCount = transactions.filter(
    (item) => item.type === "Check-In"
  ).length;

  const filteredTransactions = useMemo(() => {
    const filtered = transactions.filter((item) => {
      const value = search.toLowerCase();

      const matchesSearch =
        item.name.toLowerCase().includes(value) ||
        item.roll.toLowerCase().includes(value) ||
        item.outpassId.toLowerCase().includes(value) ||
        item.id.toLowerCase().includes(value) ||
        item.destination.toLowerCase().includes(value);

      const matchesType =
        typeFilter === "All" || item.type === typeFilter;

      const matchesDate =
        !dateFilter || item.date === dateFilter;

      const matchesHostel =
        hostelFilter === "All" || item.hostel === hostelFilter;

      return (
        matchesSearch &&
        matchesType &&
        matchesDate &&
        matchesHostel
      );
    });

    filtered.sort((a, b) => {
      const comparison = `${a.date} ${a.time}`.localeCompare(
        `${b.date} ${b.time}`
      );

      return sortOrder === "newest" ? -comparison : comparison;
    });

    return filtered;
  }, [
    transactions,
    search,
    typeFilter,
    dateFilter,
    hostelFilter,
    sortOrder,
  ]);

  const resetFilters = () => {
    setSearch("");
    setTypeFilter("All");
    setDateFilter("");
    setHostelFilter("All");
    setSortOrder("newest");
  };

  const exportCSV = () => {
    const headers = [
      "Transaction ID",
      "Outpass ID",
      "Student Name",
      "Roll Number",
      "Hostel",
      "Destination",
      "Transaction Type",
      "Date",
      "Time",
      "Status",
      "Security Staff",
    ];

    const rows = filteredTransactions.map((item) => [
      item.id,
      item.outpassId,
      item.name,
      item.roll,
      item.hostel,
      item.destination,
      item.type,
      item.date,
      item.time,
      item.status,
      item.security,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "security-recent-transactions.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm font-medium text-blue-700">
              <ShieldCheck size={17} />
              Gate Security
            </div>

            <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              Recent Transactions
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              View all student gate entry and exit transactions.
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
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Transactions"
            value={transactions.length}
            subtitle="All gate activities"
            icon={Activity}
            color="blue"
          />

          <StatCard
            title="Today's Transactions"
            value={todayTransactions}
            subtitle="Transactions recorded today"
            icon={CalendarDays}
            color="violet"
          />

          <StatCard
            title="Total Check-Outs"
            value={checkOutCount}
            subtitle="Student exit records"
            icon={LogOut}
            color="amber"
          />

          <StatCard
            title="Total Check-Ins"
            value={checkInCount}
            subtitle="Student return records"
            icon={LogIn}
            color="emerald"
          />
        </div>

        {/* Transaction Summary */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex items-center justify-between rounded-2xl border border-blue-100 bg-blue-50 p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-white p-3 text-blue-700">
                <LogOut size={22} />
              </div>
              <div>
                <p className="text-sm font-semibold text-blue-900">
                  Student Check-Outs
                </p>
                <p className="mt-1 text-xs text-blue-700">
                  Gate exit transactions
                </p>
              </div>
            </div>
            <p className="text-2xl font-bold text-blue-800">
              {checkOutCount}
            </p>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-white p-3 text-emerald-700">
                <LogIn size={22} />
              </div>
              <div>
                <p className="text-sm font-semibold text-emerald-900">
                  Student Check-Ins
                </p>
                <p className="mt-1 text-xs text-emerald-700">
                  Gate return transactions
                </p>
              </div>
            </div>
            <p className="text-2xl font-bold text-emerald-800">
              {checkInCount}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Filter size={18} className="text-blue-700" />
            <h2 className="font-bold text-slate-900">
              Filter Transactions
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

            {/* Search */}
            <div className="xl:col-span-2">
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                Search Transaction / Student
              </label>

              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, roll number, transaction ID..."
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            {/* Type */}
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                Transaction Type
              </label>

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">All Transactions</option>
                <option value="Check-Out">Check-Out</option>
                <option value="Check-In">Check-In</option>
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
                <option value="Girls Hostel - B">Girls Hostel - B</option>
              </select>
            </div>

            {/* Date */}
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                Transaction Date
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
                Sort Transactions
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

            {/* Reset */}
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

        {/* Transactions Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="flex flex-col gap-2 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-bold text-slate-900">
                Gate Transaction History
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Complete history of student movement transactions
              </p>
            </div>

            <span className="w-fit rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
              {filteredTransactions.length} Records Found
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">
                    Student Details
                  </th>
                  <th className="px-5 py-4 font-semibold">
                    Transaction ID
                  </th>
                  <th className="px-5 py-4 font-semibold">
                    Outpass ID
                  </th>
                  <th className="px-5 py-4 font-semibold">
                    Type
                  </th>
                  <th className="px-5 py-4 font-semibold">
                    Date & Time
                  </th>
                  <th className="px-5 py-4 font-semibold">
                    Status
                  </th>
                  <th className="px-5 py-4 text-center font-semibold">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredTransactions.map((item) => (
                  <tr
                    key={item.id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">
                          {item.name
                            .split(" ")
                            .map((part) => part[0])
                            .join("")
                            .slice(0, 2)}
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-slate-800">
                            {item.name}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {item.roll}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {item.hostel}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm font-medium text-slate-600">
                      {item.id}
                    </td>

                    <td className="px-5 py-4 text-sm font-semibold text-blue-700">
                      {item.outpassId}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${typeStyles[item.type]}`}
                      >
                        {item.type === "Check-Out" ? (
                          <LogOut size={13} />
                        ) : (
                          <LogIn size={13} />
                        )}
                        {item.type}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm text-slate-700">
                        {new Date(`${item.date}T00:00:00`).toLocaleDateString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          }
                        )}
                      </p>
                      <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                        <Clock size={13} />
                        {item.time}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 size={13} />
                        {item.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-center">
                      <button
                        onClick={() => setSelectedTransaction(item)}
                        title="View transaction details"
                        className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                      >
                        <Eye size={17} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredTransactions.length === 0 && (
              <div className="px-5 py-14 text-center">
                <Search size={30} className="mx-auto text-slate-300" />

                <h3 className="mt-3 font-semibold text-slate-800">
                  No Transactions Found
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Try changing your search or filter options.
                </p>
              </div>
            )}
          </div>

          <div className="border-t border-slate-100 px-5 py-4">
            <p className="text-xs text-slate-400">
              Showing {filteredTransactions.length} of {transactions.length} demo transactions
            </p>
          </div>
        </div>

        {/* Transaction Details Modal */}
        {selectedTransaction && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
            onClick={() => setSelectedTransaction(null)}
          >
            <div
              className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-100 p-5">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
                    <FileText size={15} />
                    TRANSACTION DETAILS
                  </div>

                  <h2 className="mt-2 font-bold text-slate-900">
                    {selectedTransaction.id}
                  </h2>
                </div>

                <button
                  onClick={() => setSelectedTransaction(null)}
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
                      {selectedTransaction.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {selectedTransaction.roll}
                    </p>
                  </div>
                </div>

                <DetailRow
                  label="Transaction ID"
                  value={selectedTransaction.id}
                />

                <DetailRow
                  label="Outpass ID"
                  value={selectedTransaction.outpassId}
                />

                <DetailRow
                  label="Hostel"
                  value={selectedTransaction.hostel}
                />

                <DetailRow
                  label="Destination"
                  value={selectedTransaction.destination}
                />

                <DetailRow
                  label="Transaction Date"
                  value={selectedTransaction.date}
                />

                <DetailRow
                  label="Transaction Time"
                  value={selectedTransaction.time}
                />

                <DetailRow
                  label="Security Staff"
                  value={selectedTransaction.security}
                />

                <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-sm text-slate-500">
                    Transaction Type
                  </span>

                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${typeStyles[selectedTransaction.type]}`}
                  >
                    {selectedTransaction.type}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">
                    Transaction Status
                  </span>

                  <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 size={14} />
                    {selectedTransaction.status}
                  </span>
                </div>
              </div>

              <div className="border-t border-slate-100 p-5">
                <button
                  onClick={() => setSelectedTransaction(null)}
                  className="w-full rounded-xl bg-[#123C78] py-3 text-sm font-semibold text-white hover:bg-[#0D3062]"
                >
                  Close Details
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Information */}
        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <ShieldCheck size={19} className="mt-0.5 shrink-0 text-blue-700" />

          <p className="text-xs leading-5 text-blue-800">
            Every successful gate entry or exit should create a separate
            transaction record linked to the student's outpass. This page
            currently displays sample transactions. Live records and
            authorization checks will be connected through the backend.
          </p>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, subtitle, icon: Icon, color }) {
  const styles = {
    blue: "bg-blue-50 text-blue-700",
    violet: "bg-violet-50 text-violet-700",
    amber: "bg-amber-50 text-amber-700",
    emerald: "bg-emerald-50 text-emerald-700",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className={`rounded-xl p-3 ${styles[color]}`}>
          <Icon size={22} />
        </div>

        <ArrowDownUp size={17} className="text-slate-300" />
      </div>

      <p className="mt-4 text-sm font-medium text-slate-500">
        {title}
      </p>

      <h3 className="mt-1 text-3xl font-bold text-slate-900">
        {value}
      </h3>

      <p className="mt-2 text-xs text-slate-400">
        {subtitle}
      </p>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3">
      <span className="text-xs text-slate-500">{label}</span>

      <span className="max-w-[60%] break-words text-right text-sm font-semibold text-slate-800">
        {value}
      </span>
    </div>
  );
}
