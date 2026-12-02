
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";

import {
  QrCode,
  ShieldCheck,
  CheckCircle2,
  Clock3,
  CalendarDays,
  MapPin,
  UserRound,
  Ticket,
  Download,
  Printer,
  AlertTriangle,
  ArrowLeft,
  Info,
  GraduationCap,
} from "lucide-react";

// Demo Approved Outpasses
const approvedOutpasses = [
  {
    id: "OP-2026-1042",
    destination: "Visakhapatnam",
    reason: "Personal Work",
    departureDate: "02 Dec 2026",
    departureTime: "09:00 AM",
    returnDate: "02 Dec 2026",
    returnTime: "05:00 PM",
    approvalDate: "01 Dec 2026",
    status: "Approved",
    gateStatus: "Not Checked Out",
    approvedBy: "Boys Hostel Admin",
  },
  {
    id: "OP-2026-1038",
    destination: "Srikakulam",
    reason: "Medical Appointment",
    departureDate: "03 Dec 2026",
    departureTime: "08:00 AM",
    returnDate: "03 Dec 2026",
    returnTime: "04:00 PM",
    approvalDate: "02 Dec 2026",
    status: "Approved",
    gateStatus: "Not Checked Out",
    approvedBy: "Boys Hostel Admin",
  },
];

// Demo Student Information
const student = {
  name: "Vijay Sai",
  rollNumber: "23A91A6201",
  department: "CSD - Data Science",
  year: "3rd Year",
  hostel: "Boys Hostel - Block A",
  room: "A-204",
};

// Reusable Detail Item
function DetailItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#123C78]">
        <Icon size={17} />
      </div>

      <div className="min-w-0">
        <p className="text-xs text-slate-400">{label}</p>
        <p className="mt-1 break-words text-sm font-semibold text-slate-700">
          {value}
        </p>
      </div>
    </div>
  );
}

// Status Badge
function StatusBadge({ status }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-green-200 bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
      <CheckCircle2 size={14} />
      {status}
    </span>
  );
}

function MyQRCode() {
  const [selectedPassId, setSelectedPassId] = useState(
    approvedOutpasses[0].id
  );

  const [feedback, setFeedback] = useState("");

  const selectedPass = approvedOutpasses.find(
    (pass) => pass.id === selectedPassId
  );

  // QR Code Payload
  const qrPayload = useMemo(() => {
    if (!selectedPass) return "";

    return JSON.stringify({
      type: "HOSTEL_OUTPASS",
      version: 1,
      outpassId: selectedPass.id,
      rollNumber: student.rollNumber,
      verification: "DEMO_ONLY",
    });
  }, [selectedPass]);

  // Download QR Code
  const downloadQRCode = () => {
    const svg = document.getElementById("student-outpass-qr");

    if (!svg) {
      setFeedback("QR Code not found. Please try again.");
      return;
    }

    const serializer = new XMLSerializer();
    let source = serializer.serializeToString(svg);

    if (!source.includes('xmlns="http://www.w3.org/2000/svg"')) {
      source = source.replace(
        "<svg",
        '<svg xmlns="http://www.w3.org/2000/svg"'
      );
    }

    const blob = new Blob([source], {
      type: "image/svg+xml;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = `${selectedPass.id}-QR.svg`;

    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    URL.revokeObjectURL(url);

    setFeedback("QR Code downloaded successfully.");
  };

  // Print QR Code
  const printQRCode = () => {
    const svg = document.getElementById("student-outpass-qr");

    if (!svg) {
      setFeedback("QR Code not found. Please try again.");
      return;
    }

    const svgMarkup = new XMLSerializer().serializeToString(svg);

    const printWindow = window.open(
      "",
      "_blank",
      "width=650,height=750"
    );

    if (!printWindow) {
      setFeedback("Please allow pop-ups to print the QR Code.");
      return;
    }

    printWindow.document.open();

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${selectedPass.id} - Outpass QR Code</title>

          <style>
            * {
              box-sizing: border-box;
            }

            body {
              margin: 0;
              padding: 35px 20px;
              font-family: Arial, sans-serif;
              text-align: center;
              color: #1e293b;
            }

            .card {
              max-width: 440px;
              margin: 0 auto;
              padding: 28px;
              border: 1px solid #dbe3ef;
              border-radius: 18px;
            }

            h2 {
              color: #123c78;
              margin: 0 0 8px;
            }

            .subtitle {
              color: #64748b;
              font-size: 13px;
              margin-bottom: 25px;
            }

            .qr {
              display: flex;
              justify-content: center;
              margin: 20px 0;
            }

            .qr svg {
              width: 240px;
              height: 240px;
            }

            .id {
              font-size: 18px;
              font-weight: bold;
              margin-top: 15px;
            }

            .details {
              margin-top: 22px;
              padding-top: 15px;
              border-top: 1px solid #e2e8f0;
              font-size: 13px;
              line-height: 1.9;
            }

            .warning {
              margin-top: 20px;
              color: #b45309;
              font-size: 11px;
            }

            @media print {
              body {
                padding: 0;
              }
            }
          </style>
        </head>

        <body>
          <div class="card">
            <h2>HOSTEL OUTPASS</h2>
            <p class="subtitle">Student QR Verification Pass</p>

            <div class="qr">
              ${svgMarkup}
            </div>

            <div class="id">${selectedPass.id}</div>

            <div class="details">
              <strong>Student:</strong> ${student.name}<br />
              <strong>Roll Number:</strong> ${student.rollNumber}<br />
              <strong>Destination:</strong> ${selectedPass.destination}<br />
              <strong>Departure:</strong> ${selectedPass.departureDate}, ${selectedPass.departureTime}<br />
              <strong>Return:</strong> ${selectedPass.returnDate}, ${selectedPass.returnTime}<br />
              <strong>Status:</strong> ${selectedPass.status}
            </div>

            <p class="warning">
              DEMO QR CODE — Not valid for actual gate authorization.
            </p>
          </div>

          <script>
            window.onload = function() {
              window.print();
            };
          <\/script>
        </body>
      </html>
    `);

    printWindow.document.close();
    setFeedback("Print window opened.");
  };

  // No Selected Pass
  if (!selectedPass) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#F5F7FB] p-5">
        <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <AlertTriangle
            size={38}
            className="mx-auto text-amber-500"
          />

          <h2 className="mt-4 text-xl font-bold text-slate-800">
            Outpass Not Found
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            The selected outpass is not available.
          </p>

          <Link
            to="/student/approved-outpasses"
            className="mt-5 inline-flex rounded-xl bg-[#123C78] px-5 py-3 text-sm font-semibold text-white"
          >
            View Approved Outpasses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F7FB] px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1200px] space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs text-slate-500">
              <Link
                to="/student/dashboard"
                className="hover:text-[#123C78]"
              >
                Student Portal
              </Link>

              <span>/</span>

              <span className="font-medium text-[#123C78]">
                My QR Code
              </span>
            </div>

            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              My Outpass QR Code
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Display your approved outpass QR code for gate verification.
            </p>
          </div>

          <Link
            to="/student/approved-outpasses"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            <ArrowLeft size={16} />
            Approved Outpasses
          </Link>
        </div>

        {/* Security Notice */}
        <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-4">
          <ShieldCheck
            size={21}
            className="mt-0.5 shrink-0 text-[#123C78]"
          />

          <div>
            <h3 className="text-sm font-bold text-[#123C78]">
              QR Code Verification
            </h3>

            <p className="mt-1 text-xs leading-5 text-blue-800">
              Show your selected outpass QR code to Main Gate Security during exit and entry. Actual authorization must be verified by the backend.
            </p>
          </div>
        </div>

        {/* Pass Selector */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
              <Ticket size={20} />
            </div>

            <div>
              <h2 className="text-base font-bold text-slate-900">
                Select Approved Outpass
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Choose the outpass for which you want to display the QR code.
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
            {approvedOutpasses.map((pass) => {
              const active = selectedPassId === pass.id;

              return (
                <button
                  key={pass.id}
                  type="button"
                  onClick={() => {
                    setSelectedPassId(pass.id);
                    setFeedback("");
                  }}
                  className={`rounded-xl border p-4 text-left transition ${
                    active
                      ? "border-[#123C78] bg-blue-50 ring-2 ring-blue-100"
                      : "border-slate-200 hover:border-blue-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-bold text-slate-800">
                      {pass.id}
                    </p>

                    <StatusBadge status={pass.status} />
                  </div>

                  <p className="mt-3 text-sm text-slate-600">
                    {pass.destination}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    {pass.departureDate} · {pass.departureTime}
                  </p>

                  {active && (
                    <p className="mt-3 text-xs font-bold text-[#123C78]">
                      Currently Selected
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Main QR Section */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">

          {/* QR Card */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 sm:p-7">
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
                <QrCode size={25} />
              </div>

              <h2 className="mt-4 text-lg font-bold text-slate-900">
                Your Outpass QR Code
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Present this QR code at the main gate.
              </p>
            </div>

            {/* QR Code */}
            <div className="mx-auto mt-6 flex w-fit items-center justify-center rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <QRCodeSVG
                id="student-outpass-qr"
                value={qrPayload}
                size={240}
                level="H"
                includeMargin={true}
                bgColor="#FFFFFF"
                fgColor="#123C78"
              />
            </div>

            <div className="mt-5 text-center">
              <p className="text-lg font-bold tracking-wide text-[#123C78]">
                {selectedPass.id}
              </p>

              <div className="mt-3 flex items-center justify-center gap-2">
                <StatusBadge status={selectedPass.status} />
              </div>
            </div>

            {/* Download and Print */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={downloadQRCode}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-3 py-3 text-sm font-semibold text-white transition hover:bg-blue-900"
              >
                <Download size={17} />
                Download
              </button>

              <button
                type="button"
                onClick={printQRCode}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <Printer size={17} />
                Print
              </button>
            </div>

            {feedback && (
              <p className="mt-4 text-center text-xs font-medium text-green-700">
                {feedback}
              </p>
            )}

            <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-3">
              <div className="flex items-start gap-2">
                <AlertTriangle
                  size={16}
                  className="mt-0.5 shrink-0 text-amber-600"
                />

                <p className="text-xs leading-5 text-amber-800">
                  Demo QR Code only. Actual gate authorization requires a secure backend-generated token and server-side validation.
                </p>
              </div>
            </div>
          </section>

          {/* Information */}
          <div className="space-y-6 lg:col-span-7">

            {/* Student Information */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Student Information
                  </h2>

                  <p className="mt-1 text-xs text-slate-400">
                    Registered student details
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
                  <UserRound size={20} />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <DetailItem
                  icon={UserRound}
                  label="Student Name"
                  value={student.name}
                />

                <DetailItem
                  icon={Ticket}
                  label="Roll Number"
                  value={student.rollNumber}
                />

                <DetailItem
                  icon={GraduationCap}
                  label="Department"
                  value={student.department}
                />

                <DetailItem
                  icon={CalendarDays}
                  label="Academic Year"
                  value={student.year}
                />

                <DetailItem
                  icon={MapPin}
                  label="Hostel"
                  value={student.hostel}
                />

                <DetailItem
                  icon={UserRound}
                  label="Room Number"
                  value={student.room}
                />
              </div>
            </section>

            {/* Outpass Information */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Outpass Information
                  </h2>

                  <p className="mt-1 text-xs text-slate-400">
                    Selected approved pass details
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-700">
                  <CheckCircle2 size={20} />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <DetailItem
                  icon={Ticket}
                  label="Outpass ID"
                  value={selectedPass.id}
                />

                <DetailItem
                  icon={MapPin}
                  label="Destination"
                  value={selectedPass.destination}
                />

                <DetailItem
                  icon={Info}
                  label="Reason"
                  value={selectedPass.reason}
                />

                <DetailItem
                  icon={ShieldCheck}
                  label="Approved By"
                  value={selectedPass.approvedBy}
                />

                <DetailItem
                  icon={CalendarDays}
                  label="Departure Date"
                  value={selectedPass.departureDate}
                />

                <DetailItem
                  icon={Clock3}
                  label="Departure Time"
                  value={selectedPass.departureTime}
                />

                <DetailItem
                  icon={CalendarDays}
                  label="Expected Return Date"
                  value={selectedPass.returnDate}
                />

                <DetailItem
                  icon={Clock3}
                  label="Expected Return Time"
                  value={selectedPass.returnTime}
                />
              </div>
            </section>

            {/* Gate Status */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-base font-bold text-slate-900">
                Gate Transaction Status
              </h2>

              <div className="mt-4 flex items-center gap-3 rounded-xl bg-slate-50 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
                  <Clock3 size={20} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-slate-700">
                    {selectedPass.gateStatus}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Gate status shown from demo data.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Instructions */}
        <section className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
          <div className="flex items-start gap-3">
            <ShieldCheck
              size={21}
              className="mt-0.5 shrink-0 text-[#123C78]"
            />

            <div>
              <h3 className="text-sm font-bold text-[#123C78]">
                Important QR Code Instructions
              </h3>

              <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-5 text-blue-800">
                <li>Show the QR code to authorized Main Gate Security staff.</li>
                <li>Keep your QR code clear and readable.</li>
                <li>Do not share your QR code with other students.</li>
                <li>Follow the approved departure and return schedule.</li>
                <li>Complete both gate exit and entry verification.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-slate-200 py-4 text-center text-xs text-slate-400">
          Hostel Outpass Management System · Student Portal
        </footer>
      </div>
    </div>
  );
}

export default MyQRCode;
