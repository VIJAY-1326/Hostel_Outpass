import { useEffect, useMemo, useState } from "react";
import {
  KeyRound,
  Search,
  Download,
  CheckCircle2,
  Clock,
  AlertTriangle,
  XCircle,
  Eye,
  X,
  RefreshCw,
  RotateCcw,
} from "lucide-react";

const API = "http://localhost:5000/api";

async function api(path) {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API}${path}`, {
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || "Unable to load OTP records.");
  }

  return data;
}

const fmt = (v) =>
  v
    ? new Date(v).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";

const configs = {
  Verified: ["bg-emerald-50 text-emerald-700", CheckCircle2],
  Pending: ["bg-amber-50 text-amber-700", Clock],
  Expired: ["bg-red-50 text-red-700", AlertTriangle],
  Failed: ["bg-rose-50 text-rose-700", XCircle],
};

function Badge({ status }) {
  const [style, Icon] = configs[status] || configs.Pending;

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold ${style}`}
    >
      <Icon size={12} />
      {status || "Pending"}
    </span>
  );
}

function Modal({ title, close, children }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-3">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b p-5">
          <h2 className="font-bold text-[#123C78]">{title}</h2>

          <button onClick={close}>
            <X size={19} />
          </button>
        </div>

        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

function exportCSV(rows) {
  const head = [
    "Outpass ID",
    "Student",
    "Roll Number",
    "Parent Name",
    "Parent Phone",
    "Generated At",
    "Expires At",
    "Status",
  ];

  const data = rows.map((r) => [
    r.requestId || r.outpassId || r.id,
    r.student || r.studentName,
    r.rollNo,
    r.parentName,
    r.parentPhone,
    r.generatedAt,
    r.expiresAt,
    r.status,
  ]);

  const csv = [head, ...data]
    .map((row) =>
      row
        .map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`)
        .join(",")
    )
    .join("\n");

  const url = URL.createObjectURL(
    new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8",
    })
  );

  const a = document.createElement("a");
  a.href = url;
  a.download = "caretaker-otp-records.csv";
  a.click();

  URL.revokeObjectURL(url);
}

export default function CaretakerOTPVerification() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");

    try {
      const d = await api("/outpasses/otp-records");
      setRecords(d.records || d.data || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(
    () =>
      records.filter(
        (r) =>
          [
            r.student,
            r.studentName,
            r.rollNo,
            r.id,
            r.requestId,
            r.parentName,
          ].some((v) =>
            String(v || "")
              .toLowerCase()
              .includes(search.toLowerCase())
          ) && (filter === "All" || r.status === filter)
      ),
    [records, search, filter]
  );

  const stats = [
    [
      "Total OTP Records",
      records.length,
      KeyRound,
      "bg-blue-50 text-blue-600",
    ],
    [
      "Verified",
      records.filter((r) => r.status === "Verified").length,
      CheckCircle2,
      "bg-emerald-50 text-emerald-600",
    ],
    [
      "Pending",
      records.filter((r) => r.status === "Pending").length,
      Clock,
      "bg-amber-50 text-amber-600",
    ],
    [
      "Expired / Failed",
      records.filter((r) =>
        ["Expired", "Failed"].includes(r.status)
      ).length,
      AlertTriangle,
      "bg-red-50 text-red-600",
    ],
  ];

  return (
    <div className="min-h-screen space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#123C78]">
            <KeyRound size={22} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-[#123C78]">
              OTP Verification
            </h1>

            <p className="mt-1 text-xs text-slate-500">
              Monitor parent OTP verification for assigned hostel outpasses.
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={load}
            className="flex items-center gap-2 rounded-xl border px-4 py-3 text-xs"
          >
            <RefreshCw size={14} />
            Refresh
          </button>

          <button
            onClick={() => exportCSV(filtered)}
            className="flex items-center gap-2 rounded-xl bg-[#123C78] px-4 py-3 text-xs font-semibold text-white"
          >
            <Download size={14} />
            Export Records
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-100 bg-red-50 p-3 text-xs text-red-700">
          {error}
        </div>
      )}

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label, value, Icon, color]) => (
          <div
            key={label}
            className="rounded-2xl border bg-white p-4 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500">{label}</p>
                <p className="mt-2 text-2xl font-bold">{value}</p>
              </div>

              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}
              >
                <Icon size={20} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Workflow */}
      <div className="rounded-2xl border bg-white p-5">
        <h2 className="text-sm font-bold text-slate-800">
          Parent OTP Process
        </h2>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            [
              "01",
              "Send OTP",
              "Caretaker requests OTP delivery to the parent's mobile.",
            ],
            [
              "02",
              "Parent shares OTP",
              "Parent tells the received OTP to the Caretaker.",
            ],
            [
              "03",
              "Caretaker verifies",
              "Caretaker enters OTP; successful verification enables approval.",
            ],
          ].map(([n, title, description]) => (
            <div key={n} className="rounded-xl bg-slate-50 p-4">
              <p className="text-[10px] font-bold text-[#416FB5]">
                STEP {n}
              </p>

              <p className="mt-1 text-xs font-bold">{title}</p>

              <p className="mt-1 text-[11px] leading-5 text-slate-500">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Records */}
      <div className="overflow-hidden rounded-2xl border bg-white">
        <div className="border-b p-4">
          <div className="flex flex-col justify-between gap-3 sm:flex-row">
            <div>
              <h2 className="font-bold">OTP Verification Records</h2>

              <p className="mt-1 text-xs text-slate-500">
                {filtered.length} record(s) found
              </p>
            </div>

            <div className="relative">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search student or request..."
                className="rounded-xl border bg-slate-50 py-2.5 pl-9 pr-3 text-xs"
              />
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {["All", "Pending", "Verified", "Expired", "Failed"].map(
              (s) => (
                <button
                  key={s}
                  onClick={() => setFilter(s)}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold ${
                    filter === s
                      ? "bg-[#123C78] text-white"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {s}
                </button>
              )
            )}

            <button
              onClick={() => {
                setFilter("All");
                setSearch("");
              }}
              className="ml-auto flex items-center gap-1 rounded-lg border px-3 py-2 text-xs"
            >
              <RotateCcw size={13} />
              Reset
            </button>
          </div>
        </div>

        {loading ? (
          <p className="p-12 text-center text-sm text-slate-500">
            Loading OTP records...
          </p>
        ) : !filtered.length ? (
          <p className="p-12 text-center text-sm text-slate-500">
            No OTP records found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-left">
              <thead className="bg-slate-50">
                <tr>
                  {[
                    "Student",
                    "Outpass ID",
                    "Parent Details",
                    "Generated / Expiry",
                    "Status",
                    "Action",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-5 py-4 text-[10px] font-bold uppercase text-slate-500"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y">
                {filtered.map((r) => (
                  <tr
                    key={r.id || r.requestId}
                    className="hover:bg-slate-50"
                  >
                    <td className="px-5 py-4 text-xs font-semibold">
                      {r.student || r.studentName || "—"}

                      <p className="mt-1 text-[10px] font-normal text-slate-500">
                        {r.rollNo}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-xs">
                      {r.requestId || r.outpassId || r.id}
                    </td>

                    <td className="px-5 py-4 text-xs">
                      {r.parentName}

                      <p className="mt-1 text-[10px] text-slate-500">
                        {r.parentPhone}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-[10px]">
                      {fmt(r.generatedAt)}

                      <p className="mt-1 text-slate-400">
                        Expires: {fmt(r.expiresAt)}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <Badge status={r.status} />
                    </td>

                    <td className="px-5 py-4">
                      <button
                        onClick={() => setSelected(r)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-700"
                      >
                        <Eye size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Details Modal */}
      {selected && (
        <Modal
          title="OTP Record Details"
          close={() => setSelected(null)}
        >
          <div className="space-y-4">
            <div className="rounded-xl bg-blue-50 p-4 text-xs">
              <b>
                {selected.student || selected.studentName || "Student"}
              </b>

              <p className="mt-1">
                {selected.requestId || selected.outpassId || selected.id}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <p className="text-slate-400">Parent</p>
                <b>{selected.parentName || "—"}</b>
              </div>

              <div>
                <p className="text-slate-400">Parent Phone</p>
                <b>{selected.parentPhone || "—"}</b>
              </div>

              <div>
                <p className="text-slate-400">Generated</p>
                <b>{fmt(selected.generatedAt)}</b>
              </div>

              <div>
                <p className="text-slate-400">Expires</p>
                <b>{fmt(selected.expiresAt)}</b>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3 text-xs">
              <b>Verification Status</b>
              <Badge status={selected.status} />
            </div>

            <p className="text-[11px] leading-5 text-slate-500">
              For security, OTP values are never displayed or exported.
              This page shows verification metadata only.
            </p>
          </div>
        </Modal>
      )}
    </div>
  );
}