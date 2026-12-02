
import React, { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Download,
  User,
  ShieldCheck,
  CalendarDays,
  Clock,
  MapPin,
  LogIn,
  LogOut,
  CheckCircle2,
  XCircle,
  Eye,
  RotateCcw,
  FileSearch,
  Activity,
  ArrowRight,
  History,
} from "lucide-react";

const demoTransactions = [
  {
    transactionId: "TXN-2026-1001",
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
    transactionId: "TXN-2026-1008",
    outpassId: "OP-2026-1042",
    name: "Rahul Kumar",
    roll: "23A91A0501",
    hostel: "Boys Hostel - A",
    destination: "Visakhapatnam",
    type: "Check-In",
    date: "2026-12-02",
    time: "05:35 PM",
    status: "Success",
    security: "Gate Staff 02",
  },
  {
    transactionId: "TXN-2026-1003",
    outpassId: "OP-2026-1045",
    name: "Kiran Kumar",
    roll: "23A91A0503",
    hostel: "Boys Hostel - A",
    destination: "Srikakulam",
    type: "Check-Out",
    date: "2026-12-02",
    time: "10:15 AM",
    status: "Success",
    security: "Gate Staff 01",
  },
  {
    transactionId: "TXN-2026-1004",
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
    transactionId: "TXN-2026-1005",
    outpassId: "OP-2026-1038",
    name: "Suresh Kumar",
    roll: "23A91A0510",
    hostel: "Boys Hostel - A",
    destination: "Palasa",
    type: "Check-Out",
    date: "2026-12-02",
    time: "08:20 AM",
    status: "Success",
    security: "Gate Staff 01",
  },
  {
    transactionId: "TXN-2026-1006",
    outpassId: "OP-2026-1038",
    name: "Suresh Kumar",
    roll: "23A91A0510",
    hostel: "Boys Hostel - A",
    destination: "Palasa",
    type: "Check-In",
    date: "2026-12-02",
    time: "01:15 PM",
    status: "Success",
    security: "Gate Staff 02",
  },
];

const typeStyles = {
  "Check-Out": "bg-blue-50 text-blue-700",
  "Check-In": "bg-emerald-50 text-emerald-700",
};

export default function TransactionSearch() {
  const [transactions] = useState(demoTransactions);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [hostelFilter, setHostelFilter] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [searched, setSearched] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((item) => {
        const value = search.trim().toLowerCase();

        const matchesSearch =
          !value ||
          item.name.toLowerCase().includes(value) ||
          item.roll.toLowerCase().includes(value) ||
          item.outpassId.toLowerCase().includes(value) ||
          item.transactionId.toLowerCase().includes(value);

        const matchesType =
          typeFilter === "All" || item.type === typeFilter;

        const matchesHostel =
          hostelFilter === "All" || item.hostel === hostelFilter;

        const matchesFromDate =
          !fromDate || item.date >= fromDate;

        const matchesToDate =
          !toDate || item.date <= toDate;

        return (
          matchesSearch &&
          matchesType &&
          matchesHostel &&
          matchesFromDate &&
          matchesToDate
        );
      })
      .sort((a, b) =>
        `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)
      );
  }, [
    transactions,
    search,
    typeFilter,
    hostelFilter,
    fromDate,
    toDate,
  ]);

  const uniqueStudents = new Set(
    filteredTransactions.map((item) => item.roll)
  ).size;

  const checkOutCount = filteredTransactions.filter(
    (item) => item.type === "Check-Out"
  ).length;

  const checkInCount = filteredTransactions.filter(
    (item) => item.type === "Check-In"
  ).length;

  const handleSearch = (e) => {
    e.preventDefault();
    setSearched(true);
  };

  const resetSearch = () => {
    setSearch("");
    setTypeFilter("All");
    setHostelFilter("All");
    setFromDate("");
    setToDate("");
    setSearched(false);
    setSelectedTransaction(null);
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
      item.transactionId,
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
    link.download = "security-transaction-search.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const formatDate = (date) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  return (
    <div className="min-h-screen bg-[#F5F7FB] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-blue-700">
            <ShieldCheck size={17} />
            Gate Security
          </div>

          <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
            Transaction Search
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Search and review student gate entry and exit history.
          </p>
        </div>

        {/* Search Panel */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
              <FileSearch size={24} />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">
                Find Student Transactions
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Search using student details or transaction reference.
              </p>
            </div>
          </div>

          <form onSubmit={handleSearch} className="mt-6">
            <label className="mb-2 block text-xs font-semibold text-slate-600">
              Student Name / Roll Number / Outpass ID / Transaction ID
            </label>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Enter student name, roll number or ID..."
                  className="w-full rounded-xl border border-slate-200 py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0D3062]"
              >
                <Search size={17} />
                Search
              </button>
            </div>
          </form>

          {/* Filters */}
          <div className="mt-6 border-t border-slate-100 pt-5">
            <div className="mb-4 flex items-center gap-2">
              <Filter size={17} className="text-blue-700" />
              <h3 className="text-sm font-bold text-slate-800">
                Advanced Filters
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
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

              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-600">
                  From Date
                </label>
                <input
                  type="date"
                  value={fromDate}
                  max={toDate || undefined}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-600">
                  To Date
                </label>
                <input
                  type="date"
                  value={toDate}
                  min={fromDate || undefined}
                  onChange={(e) => setToDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={resetSearch}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                <RotateCcw size={16} />
                Reset
              </button>

              <button
                type="button"
                onClick={() => setSearched(true)}
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-50 px-5 py-3 text-sm font-semibold text-blue-700 hover:bg-blue-100"
              >
                <Filter size={16} />
                Apply Filters
              </button>
            </div>
          </div>
        </div>

        {/* Search Results */}
        {searched && (
          <>
            {/* Result Stats */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <SummaryCard
                title="Matching Students"
                value={uniqueStudents}
                icon={User}
                color="blue"
              />
              <SummaryCard
                title="Check-Out Records"
                value={checkOutCount}
                icon={LogOut}
                color="amber"
              />
              <SummaryCard
                title="Check-In Records"
                value={checkInCount}
                icon={LogIn}
                color="emerald"
              />
            </div>

            {/* Results Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Search Results
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {filteredTransactions.length} matching transactions found
                </p>
              </div>

              <button
                onClick={exportCSV}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Download size={17} />
                Export Results
              </button>
            </div>

            {/* Results Table */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1000px] text-left">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-5 py-4 font-semibold">
                        Student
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
                      <tr key={item.transactionId} className="hover:bg-slate-50">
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
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4 text-sm text-slate-600">
                          {item.transactionId}
                        </td>

                        <td className="px-5 py-4 text-sm font-semibold text-blue-700">
                          {item.outpassId}
                        </td>

                        <td className="px-5 py-4">
                          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${typeStyles[item.type]}`}>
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
                            {formatDate(item.date)}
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
                            className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                            title="View details"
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
                    <FileSearch size={32} className="mx-auto text-slate-300" />
                    <h3 className="mt-3 font-semibold text-slate-800">
                      No Transactions Found
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Try a different search keyword or date range.
                    </p>
                  </div>
                )}
              </div>

              <div className="border-t border-slate-100 px-5 py-4">
                <p className="text-xs text-slate-400">
                  Showing {filteredTransactions.length} matching demo records
                </p>
              </div>
            </div>
          </>
        )}

        {/* Initial State */}
        {!searched && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-14 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
              <FileSearch size={30} />
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900">
              Search Student Transactions
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              Enter a student name, roll number, outpass ID or transaction ID
              to view matching gate movement records.
            </p>
          </div>
        )}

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
                  <h2 className="font-bold text-slate-900">
                    Transaction Details
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    {selectedTransaction.transactionId}
                  </p>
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

                <DetailRow label="Transaction ID" value={selectedTransaction.transactionId} />
                <DetailRow label="Outpass ID" value={selectedTransaction.outpassId} />
                <DetailRow label="Hostel" value={selectedTransaction.hostel} />
                <DetailRow label="Destination" value={selectedTransaction.destination} />
                <DetailRow label="Date" value={formatDate(selectedTransaction.date)} />
                <DetailRow label="Time" value={selectedTransaction.time} />
                <DetailRow label="Security Staff" value={selectedTransaction.security} />

                <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-sm text-slate-500">
                    Transaction Type
                  </span>
                  <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${typeStyles[selectedTransaction.type]}`}>
                    {selectedTransaction.type}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">
                    Status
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

        {/* Footer Note */}
        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <ShieldCheck size={19} className="mt-0.5 shrink-0 text-blue-700" />
          <p className="text-xs leading-5 text-blue-800">
            Transaction search is a read-only monitoring feature for Security
            Staff. It does not allow modification of historical entry or exit
            records. The current page uses sample data; live search will be
            connected to the backend later.
          </p>
        </div>
      </div>
    </div>
  );
}

function SummaryCard({ title, value, icon: Icon, color }) {
  const styles = {
    blue: "bg-blue-50 text-blue-700",
    amber: "bg-amber-50 text-amber-700",
    emerald: "bg-emerald-50 text-emerald-700",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className={`mb-4 w-fit rounded-xl p-3 ${styles[color]}`}>
        <Icon size={22} />
      </div>
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <h3 className="mt-1 text-3xl font-bold text-slate-900">{value}</h3>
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

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
