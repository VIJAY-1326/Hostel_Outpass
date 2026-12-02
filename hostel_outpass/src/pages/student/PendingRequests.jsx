
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Filter,
  Clock3,
  CheckCircle2,
  XCircle,
  FileText,
  ShieldCheck,
  UserCheck,
  CalendarDays,
  MapPin,
  ArrowRight,
  Eye,
  X,
  AlertCircle,
  Ban,
  RefreshCw,
} from "lucide-react";

const initialRequests = [
  {
    id: "OP-2026-1042",
    destination: "Visakhapatnam",
    address: "MVP Colony, Visakhapatnam",
    reason: "Personal Work",
    date: "2026-12-02",
    departure: "10:00 AM",
    returnDate: "2026-12-02",
    returnTime: "06:00 PM",
    parentName: "Ramesh Kumar",
    parentPhone: "******4321",
    submitted: "02 Dec 2026, 08:30 AM",
    parentStatus: "Verified",
    adminStatus: "Pending",
    status: "Pending Admin Approval",
    notes: "Personal work in the city.",
  },
  {
    id: "OP-2026-1041",
    destination: "Srikakulam",
    address: "Srikakulam Town",
    reason: "Family Function",
    date: "2026-12-03",
    departure: "09:00 AM",
    returnDate: "2026-12-03",
    returnTime: "07:00 PM",
    parentName: "Ramesh Kumar",
    parentPhone: "******4321",
    submitted: "02 Dec 2026, 09:45 AM",
    parentStatus: "Pending",
    adminStatus: "Waiting",
    status: "Pending Parent Verification",
    notes: "Attending a family function.",
  },
  {
    id: "OP-2026-1039",
    destination: "Tekkali",
    address: "Tekkali Main Road",
    reason: "Medical Appointment",
    date: "2026-12-04",
    departure: "11:00 AM",
    returnDate: "2026-12-04",
    returnTime: "04:00 PM",
    parentName: "Ramesh Kumar",
    parentPhone: "******4321",
    submitted: "01 Dec 2026, 02:15 PM",
    parentStatus: "Verified",
    adminStatus: "Rejected",
    status: "Rejected",
    notes: "Medical consultation.",
    rejectionReason: "Please provide additional supporting information.",
  },
  {
    id: "OP-2026-1037",
    destination: "Palasa",
    address: "Palasa Railway Station",
    reason: "Home Visit",
    date: "2026-12-05",
    departure: "08:00 AM",
    returnDate: "2026-12-05",
    returnTime: "08:00 PM",
    parentName: "Ramesh Kumar",
    parentPhone: "******4321",
    submitted: "01 Dec 2026, 10:20 AM",
    parentStatus: "Verified",
    adminStatus: "Pending",
    status: "Pending Admin Approval",
    notes: "Visiting home.",
  },
];

const statusConfig = {
  "Pending Parent Verification": {
    color: "bg-amber-50 text-amber-700 border-amber-200",
    icon: Clock3,
  },
  "Pending Admin Approval": {
    color: "bg-blue-50 text-blue-700 border-blue-200",
    icon: UserCheck,
  },
  Rejected: {
    color: "bg-red-50 text-red-700 border-red-200",
    icon: XCircle,
  },
};

const steps = [
  { label: "Request Submitted", icon: FileText },
  { label: "Parent Verification", icon: ShieldCheck },
  { label: "Admin Approval", icon: UserCheck },
];

function StatusBadge({ status }) {
  const config = statusConfig[status] || statusConfig["Pending Admin Approval"];
  const Icon = config.icon;

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${config.color}`}>
      <Icon size={14} />
      {status}
    </span>
  );
}

function RequestProgress({ request }) {
  const currentStep =
    request.status === "Pending Parent Verification"
      ? 1
      : request.status === "Pending Admin Approval"
      ? 2
      : request.status === "Rejected"
      ? 2
      : 3;

  return (
    <div className="grid grid-cols-3 gap-2">
      {steps.map((step, index) => {
        const Icon = step.icon;
        const completed = index < currentStep;
        const active = index === currentStep - 1;
        const rejected = request.status === "Rejected" && index === 2;

        return (
          <div key={step.label}>
            <div
              className={`h-1.5 rounded-full ${
                rejected
                  ? "bg-red-400"
                  : completed
                  ? "bg-green-500"
                  : "bg-slate-100"
              }`}
            />
            <div className="mt-2 flex items-center gap-1.5">
              {rejected ? (
                <XCircle size={13} className="text-red-500" />
              ) : completed ? (
                <CheckCircle2 size={13} className="text-green-600" />
              ) : (
                <Icon size={13} className={active ? "text-[#123C78]" : "text-slate-300"} />
              )}
              <span
                className={`text-[10px] font-medium sm:text-xs ${
                  rejected
                    ? "text-red-600"
                    : completed || active
                    ? "text-slate-700"
                    : "text-slate-400"
                }`}
              >
                {step.label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function PendingRequests() {
  const [requests, setRequests] = useState(initialRequests);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [cancelTarget, setCancelTarget] = useState(null);
  const [notice, setNotice] = useState("");

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const query = search.toLowerCase();

      const matchesSearch =
        request.id.toLowerCase().includes(query) ||
        request.destination.toLowerCase().includes(query) ||
        request.reason.toLowerCase().includes(query);

      const matchesFilter =
        filter === "All" ||
        (filter === "Pending" &&
          request.status.startsWith("Pending")) ||
        request.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [requests, search, filter]);

  const pendingCount = requests.filter((r) =>
    r.status.startsWith("Pending")
  ).length;

  const parentPending = requests.filter(
    (r) => r.status === "Pending Parent Verification"
  ).length;

  const adminPending = requests.filter(
    (r) => r.status === "Pending Admin Approval"
  ).length;

  const rejectedCount = requests.filter(
    (r) => r.status === "Rejected"
  ).length;

  const cancelRequest = () => {
    if (!cancelTarget) return;

    setRequests((previous) =>
      previous.filter((request) => request.id !== cancelTarget.id)
    );

    setCancelTarget(null);
    setNotice("Demo request removed from this page.");
    setTimeout(() => setNotice(""), 3500);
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
              Pending Requests
            </span>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                My Outpass Requests
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Track your applications and monitor approval progress.
              </p>
            </div>

            <Link
              to="/student/apply-outpass"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-5 py-3 text-sm font-semibold text-white hover:bg-blue-900"
            >
              <FileText size={17} />
              New Outpass Request
            </Link>
          </div>
        </section>

        {/* Summary Cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "Awaiting Action",
              value: pendingCount,
              icon: Clock3,
              style: "bg-amber-50 text-amber-700",
              note: "Total pending requests",
            },
            {
              label: "Parent Verification",
              value: parentPending,
              icon: ShieldCheck,
              style: "bg-blue-50 text-blue-700",
              note: "Waiting for parent OTP",
            },
            {
              label: "Admin Approval",
              value: adminPending,
              icon: UserCheck,
              style: "bg-indigo-50 text-indigo-700",
              note: "Waiting for hostel admin",
            },
            {
              label: "Rejected",
              value: rejectedCount,
              icon: XCircle,
              style: "bg-red-50 text-red-700",
              note: "Rejected applications",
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

        {/* Info Banner */}
        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <AlertCircle size={19} className="mt-0.5 shrink-0 text-[#123C78]" />
          <div>
            <p className="text-sm font-semibold text-[#123C78]">
              Approval Process
            </p>
            <p className="mt-1 text-xs leading-5 text-blue-800">
              Your request first requires parent OTP verification. After
              successful verification, it moves to your assigned hostel
              admin for final approval. Only approved requests receive a QR code.
            </p>
          </div>
        </div>

        {/* Search and Filters */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-3 lg:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by outpass ID, destination or reason..."
                className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-[#123C78] focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter size={17} className="text-slate-400" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="min-w-40 rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-600 outline-none focus:border-[#123C78]"
              >
                <option value="All">All Requests</option>
                <option value="Pending">All Pending</option>
                <option value="Pending Parent Verification">
                  Parent Verification
                </option>
                <option value="Pending Admin Approval">
                  Admin Approval
                </option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>
        </section>

        {/* Request List */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-800">
                Request List
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {filteredRequests.length} request(s) found
              </p>
            </div>

            <button
              onClick={() => {
                setSearch("");
                setFilter("All");
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#123C78] hover:underline"
            >
              <RefreshCw size={13} />
              Reset Filters
            </button>
          </div>

          {filteredRequests.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white px-5 py-14 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <FileText size={25} />
              </div>
              <h3 className="mt-4 font-bold text-slate-800">
                No requests found
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Try changing your search or filter.
              </p>
            </div>
          ) : (
            filteredRequests.map((request) => (
              <article
                key={request.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6"
              >
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                  <div className="flex items-start gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
                      <FileText size={22} />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-slate-900">
                          {request.destination}
                        </h3>
                        <StatusBadge status={request.status} />
                      </div>
                      <p className="mt-1 text-xs text-slate-500">
                        {request.id} · {request.reason}
                      </p>
                      <p className="mt-2 text-xs text-slate-400">
                        Submitted: {request.submitted}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedRequest(request)}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      <Eye size={15} />
                      View Details
                    </button>

                    {request.status.startsWith("Pending") && (
                      <button
                        onClick={() => setCancelTarget(request)}
                        className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                      >
                        <Ban size={15} />
                        Cancel
                      </button>
                    )}
                  </div>
                </div>

                <div className="my-5 grid grid-cols-1 gap-4 border-y border-slate-100 py-4 sm:grid-cols-3">
                  <div className="flex items-center gap-3">
                    <CalendarDays size={17} className="text-slate-400" />
                    <div>
                      <p className="text-[11px] text-slate-400">Departure</p>
                      <p className="mt-1 text-sm font-semibold text-slate-700">
                        {request.date}
                      </p>
                      <p className="text-xs text-slate-500">
                        {request.departure}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Clock3 size={17} className="text-slate-400" />
                    <div>
                      <p className="text-[11px] text-slate-400">Expected Return</p>
                      <p className="mt-1 text-sm font-semibold text-slate-700">
                        {request.returnDate}
                      </p>
                      <p className="text-xs text-slate-500">
                        {request.returnTime}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <MapPin size={17} className="text-slate-400" />
                    <div className="min-w-0">
                      <p className="text-[11px] text-slate-400">Destination</p>
                      <p className="mt-1 truncate text-sm font-semibold text-slate-700">
                        {request.destination}
                      </p>
                      <p className="text-xs text-slate-500">
                        {request.reason}
                      </p>
                    </div>
                  </div>
                </div>

                {request.status === "Rejected" ? (
                  <div className="rounded-xl border border-red-100 bg-red-50 p-4">
                    <p className="text-xs font-bold text-red-700">
                      Rejection Reason
                    </p>
                    <p className="mt-1 text-sm text-red-600">
                      {request.rejectionReason}
                    </p>
                  </div>
                ) : (
                  <>
                    <p className="mb-3 text-xs font-bold text-slate-700">
                      Approval Progress
                    </p>
                    <RequestProgress request={request} />
                  </>
                )}
              </article>
            ))
          )}
        </section>

        {/* Footer */}
        <footer className="border-t border-slate-200 py-4 text-center text-xs text-slate-400">
          Hostel Outpass Management System · Student Portal
        </footer>
      </div>

      {/* Request Details Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Request Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {selectedRequest.id}
                </p>
              </div>
              <button
                onClick={() => setSelectedRequest(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-slate-800">
                  {selectedRequest.destination}
                </h3>
                <StatusBadge status={selectedRequest.status} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  ["Reason", selectedRequest.reason],
                  ["Departure", `${selectedRequest.date}, ${selectedRequest.departure}`],
                  ["Expected Return", `${selectedRequest.returnDate}, ${selectedRequest.returnTime}`],
                  ["Transport", "As selected in application"],
                  ["Parent Name", selectedRequest.parentName],
                  ["Parent Mobile", selectedRequest.parentPhone],
                  ["Parent OTP", selectedRequest.parentStatus],
                  ["Admin Approval", selectedRequest.adminStatus],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl bg-slate-50 p-3">
                    <p className="text-[11px] text-slate-400">{label}</p>
                    <p className="mt-1 break-words text-sm font-semibold text-slate-700">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <p className="text-xs font-bold text-slate-600">Full Address</p>
                <p className="mt-1 text-sm text-slate-500">
                  {selectedRequest.address}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold text-slate-600">Additional Notes</p>
                <p className="mt-1 text-sm text-slate-500">
                  {selectedRequest.notes || "No additional notes."}
                </p>
              </div>

              {selectedRequest.status === "Rejected" && (
                <div className="rounded-xl border border-red-100 bg-red-50 p-4">
                  <p className="text-xs font-bold text-red-700">
                    Rejection Reason
                  </p>
                  <p className="mt-1 text-sm text-red-600">
                    {selectedRequest.rejectionReason}
                  </p>
                </div>
              )}
            </div>

            <div className="border-t border-slate-100 p-5">
              <button
                onClick={() => setSelectedRequest(null)}
                className="w-full rounded-xl bg-[#123C78] px-4 py-3 text-sm font-semibold text-white hover:bg-blue-900"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Confirmation */}
      {cancelTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <AlertCircle size={23} />
            </div>

            <h2 className="mt-4 text-lg font-bold text-slate-900">
              Cancel Outpass Request?
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Are you sure you want to cancel request{" "}
              <strong className="text-slate-700">{cancelTarget.id}</strong>?
              This demo action removes it from the current list.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setCancelTarget(null)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Keep Request
              </button>
              <button
                onClick={cancelRequest}
                className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-700"
              >
                Cancel Request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Demo Notice */}
      {notice && (
        <div className="fixed bottom-5 right-5 z-[60] flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm text-white shadow-xl">
          <CheckCircle2 size={17} className="text-green-400" />
          {notice}
        </div>
      )}
    </div>
  );
}

export default PendingRequests;
