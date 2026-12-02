
import React, { useState } from "react";
import {
  Search, QrCode, User, MapPin, CalendarDays,
  Clock, CheckCircle2, XCircle, ShieldCheck,
  FileText, RotateCcw
} from "lucide-react";

const demoRecords = [
  {
    id: "OP-2026-1042",
    student: "Rahul Kumar",
    roll: "23A91A0501",
    hostel: "Boys Hostel - Block A",
    destination: "Visakhapatnam",
    reason: "Personal Work",
    departureDate: "02 Dec 2026",
    departureTime: "10:00 AM",
    returnTime: "06:00 PM",
    status: "APPROVED",
    parentVerification: "Verified",
  },
  {
    id: "OP-2026-1041",
    student: "Priya Sharma",
    roll: "23A91A0502",
    hostel: "Girls Hostel - Block B",
    destination: "Srikakulam",
    reason: "Family Function",
    departureDate: "02 Dec 2026",
    departureTime: "09:00 AM",
    returnTime: "05:00 PM",
    status: "APPROVED",
    parentVerification: "Verified",
  },
  {
    id: "OP-2026-1043",
    student: "Arjun Kumar",
    roll: "23A91A0503",
    hostel: "Boys Hostel - Block A",
    destination: "Tekkali",
    reason: "Medical Appointment",
    departureDate: "02 Dec 2026",
    departureTime: "11:00 AM",
    returnTime: "04:00 PM",
    status: "PENDING",
    parentVerification: "Pending",
  },
];

export default function ManualQRReference() {
  const [search, setSearch] = useState("");
  const [record, setRecord] = useState(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();

    const value = search.trim().toLowerCase();

    if (!value) {
      setRecord(null);
      setSearched(false);
      return;
    }

    const found = demoRecords.find(
      (item) =>
        item.id.toLowerCase() === value ||
        item.roll.toLowerCase() === value
    );

    setRecord(found || null);
    setSearched(true);
  };

  const resetSearch = () => {
    setSearch("");
    setRecord(null);
    setSearched(false);
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl space-y-6">

        {/* Header */}
        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-blue-700">
            <ShieldCheck size={17} />
            Gate Security
          </div>
          <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
            Manual QR Reference
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Find and verify an outpass using its reference ID or student roll number.
          </p>
        </div>

        {/* Search Panel */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
              <QrCode size={25} />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">
                Search Outpass Record
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Enter the reference ID or roll number.
              </p>
            </div>
          </div>

          <form onSubmit={handleSearch} className="mt-6">
            <label className="mb-2 block text-xs font-semibold text-slate-700">
              Outpass ID / Student Roll Number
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
                  placeholder="Enter OP-2026-1042 or roll number"
                  className="w-full rounded-xl border border-slate-200 py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0D3062]"
              >
                <Search size={17} />
                Search Record
              </button>

              <button
                type="button"
                onClick={resetSearch}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                <RotateCcw size={16} />
                Reset
              </button>
            </div>
          </form>

          <div className="mt-4 rounded-xl bg-blue-50 p-3">
            <p className="text-xs font-semibold text-blue-800">
              Demo search records
            </p>
            <p className="mt-1 text-xs leading-5 text-blue-700">
              OP-2026-1042 · OP-2026-1041 · OP-2026-1043
            </p>
          </div>
        </div>

        {/* Search Result */}
        {searched && !record && (
          <div className="rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
              <XCircle size={28} />
            </div>
            <h3 className="mt-4 font-bold text-slate-900">
              No Record Found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              No matching outpass was found in the demo records.
              Check the reference ID or roll number.
            </p>
          </div>
        )}

        {record && (
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            {/* Result Header */}
            <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
                  <FileText size={15} />
                  OUTPASS RECORD
                </div>
                <h2 className="mt-2 text-xl font-bold text-slate-900">
                  {record.id}
                </h2>
              </div>

              <span className={`inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-xs font-bold ${
                record.status === "APPROVED"
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-amber-50 text-amber-700"
              }`}>
                {record.status === "APPROVED"
                  ? <CheckCircle2 size={15} />
                  : <Clock size={15} />
                }
                {record.status}
              </span>
            </div>

            {/* Student Details */}
            <div className="p-5 sm:p-6">
              <h3 className="mb-4 text-sm font-bold text-slate-900">
                Student Information
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <InfoItem
                  icon={User}
                  label="Student Name"
                  value={record.student}
                />
                <InfoItem
                  icon={FileText}
                  label="Roll Number"
                  value={record.roll}
                />
                <InfoItem
                  icon={MapPin}
                  label="Hostel"
                  value={record.hostel}
                />
                <InfoItem
                  icon={MapPin}
                  label="Destination"
                  value={record.destination}
                />
                <InfoItem
                  icon={FileText}
                  label="Reason"
                  value={record.reason}
                />
                <InfoItem
                  icon={CalendarDays}
                  label="Departure Date"
                  value={record.departureDate}
                />
                <InfoItem
                  icon={Clock}
                  label="Departure Time"
                  value={record.departureTime}
                />
                <InfoItem
                  icon={Clock}
                  label="Expected Return"
                  value={record.returnTime}
                />
              </div>

              {/* Verification */}
              <div className="mt-7 border-t border-slate-100 pt-6">
                <h3 className="mb-4 text-sm font-bold text-slate-900">
                  Verification Details
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4">
                    <div>
                      <p className="text-xs text-slate-500">
                        Parent OTP Verification
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-800">
                        {record.parentVerification}
                      </p>
                    </div>
                    <CheckCircle2
                      size={20}
                      className={
                        record.parentVerification === "Verified"
                          ? "text-emerald-600"
                          : "text-amber-500"
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4">
                    <div>
                      <p className="text-xs text-slate-500">
                        Outpass Authorization
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-800">
                        {record.status === "APPROVED"
                          ? "Approved by Admin"
                          : "Awaiting Approval"}
                      </p>
                    </div>
                    {record.status === "APPROVED" ? (
                      <CheckCircle2 size={20} className="text-emerald-600" />
                    ) : (
                      <Clock size={20} className="text-amber-500" />
                    )}
                  </div>
                </div>
              </div>

              {/* Security Note */}
              <div className={`mt-6 rounded-xl p-4 ${
                record.status === "APPROVED"
                  ? "border border-emerald-200 bg-emerald-50"
                  : "border border-amber-200 bg-amber-50"
              }`}>
                <div className="flex items-start gap-3">
                  {record.status === "APPROVED" ? (
                    <CheckCircle2
                      size={20}
                      className="mt-0.5 shrink-0 text-emerald-700"
                    />
                  ) : (
                    <XCircle
                      size={20}
                      className="mt-0.5 shrink-0 text-amber-700"
                    />
                  )}
                  <div>
                    <p className={`text-sm font-bold ${
                      record.status === "APPROVED"
                        ? "text-emerald-800"
                        : "text-amber-800"
                    }`}>
                      {record.status === "APPROVED"
                        ? "Approved Demo Record"
                        : "Approval Pending"}
                    </p>
                    <p className={`mt-1 text-xs leading-5 ${
                      record.status === "APPROVED"
                        ? "text-emerald-700"
                        : "text-amber-700"
                    }`}>
                      {record.status === "APPROVED"
                        ? "This sample record is marked as approved. Confirm its current validity and transaction state with the live system before allowing movement."
                        : "This sample record is not approved. Do not allow student movement based on this record."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Information */}
        <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
          <div className="flex items-start gap-3">
            <ShieldCheck size={19} className="mt-0.5 shrink-0 text-blue-700" />
            <p className="text-xs leading-5 text-blue-800">
              Manual reference search is intended as a fallback when QR
              scanning is unavailable. This page currently searches local
              demonstration records. Live authorization and gate transactions
              require backend verification.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoItem({ icon: Icon, label, value }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
      <div className="flex items-center gap-2 text-slate-400">
        <Icon size={15} />
        <span className="text-xs">{label}</span>
      </div>
      <p className="mt-2 break-words text-sm font-semibold text-slate-800">
        {value}
      </p>
    </div>
  );
}
