
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  MapPin,
  Phone,
  ShieldCheck,
  User,
  Users,
  AlertCircle,
  Send,
  X,
} from "lucide-react";

const initialForm = {
  destination: "",
  address: "",
  reason: "",
  customReason: "",
  departureDate: "",
  departureTime: "",
  returnDate: "",
  returnTime: "",
  transport: "College Bus",
  parentName: "Ramesh Kumar",
  parentPhone: "",
  emergencyPhone: "",
  additionalNotes: "",
};

const reasons = [
  "Personal Work",
  "Medical Appointment",
  "Family Function",
  "Home Visit",
  "Shopping",
  "Other",
];

const inputClass =
  "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#123C78] focus:ring-2 focus:ring-blue-100";

function Field({ label, required, children, hint }) {
  return (
    <div>
      <label className="text-sm font-semibold text-slate-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {hint && <p className="mt-1.5 text-xs text-slate-400">{hint}</p>}
    </div>
  );
}

function SectionHeading({ icon: Icon, title, description }) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
        <Icon size={19} />
      </div>
      <div>
        <h2 className="text-base font-bold text-slate-800">{title}</h2>
        <p className="mt-1 text-xs text-slate-500">{description}</p>
      </div>
    </div>
  );
}

function ApplyForOutpass() {
  const [form, setForm] = useState(initialForm);
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [verified, setVerified] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const today = new Date().toLocaleDateString("en-CA");

  const updateField = (key, value) => {
    setForm((previous) => ({ ...previous, [key]: value }));
    setError("");
  };

  const sendOtp = () => {
    if (!/^[6-9]\d{9}$/.test(form.parentPhone)) {
      setError("Please enter a valid 10-digit parent mobile number.");
      return;
    }

    // Demo only: no real SMS is sent.
    setOtpSent(true);
    setVerified(false);
    setOtp("");
    setShowOtpModal(true);
    setError("");
  };

  const verifyOtp = () => {
    // Demo OTP: 123456
    if (otp === "123456") {
      setVerified(true);
      setShowOtpModal(false);
      setError("");
    } else {
      setError("Invalid OTP. For demo, use 123456.");
    }
  };

  const validateForm = () => {
    if (
      !form.destination.trim() ||
      !form.address.trim() ||
      !form.reason ||
      !form.departureDate ||
      !form.departureTime ||
      !form.returnDate ||
      !form.returnTime ||
      !form.parentPhone ||
      !form.emergencyPhone
    ) {
      return "Please fill all required fields.";
    }

    if (form.reason === "Other" && !form.customReason.trim()) {
      return "Please specify the reason for your outpass.";
    }

    if (form.departureDate < today || form.returnDate < today) {
      return "Please select a valid future date.";
    }

    const departure = new Date(
      `${form.departureDate}T${form.departureTime}`
    );
    const returnTime = new Date(
      `${form.returnDate}T${form.returnTime}`
    );

    if (returnTime <= departure) {
      return "Return date and time must be after departure.";
    }

    if (!verified) {
      return "Please complete parent OTP verification first.";
    }

    return "";
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);

    // Frontend demo only. Backend API integration will be added later.
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
    }, 700);
  };

  const resetForm = () => {
    setForm(initialForm);
    setVerified(false);
    setOtpSent(false);
    setOtp("");
    setError("");
    setSuccess(false);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-[#F5F7FB] px-4 py-10">
        <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
            <CheckCircle2 size={34} />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-slate-900">
            Request Submitted!
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Your demo outpass request has been submitted successfully.
            It is now awaiting hostel admin approval.
          </p>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-left">
            <p className="text-xs font-medium text-slate-500">
              Demo Outpass Reference
            </p>
            <p className="mt-1 text-lg font-bold text-[#123C78]">
              OP-DEMO-001
            </p>
            <div className="mt-3 flex items-center gap-2 text-sm text-amber-700">
              <Clock3 size={16} />
              Pending Admin Approval
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/student/pending-requests"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-5 py-3 text-sm font-semibold text-white hover:bg-blue-900"
            >
              View Pending Requests <ArrowRight size={16} />
            </Link>

            <button
              onClick={resetForm}
              className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Apply Another
            </button>
          </div>

          <p className="mt-5 text-xs text-slate-400">
            Demo only — this request has not been saved to a database.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F7FB] px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">

        {/* Page Header */}
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-slate-500">
            <Link to="/student/dashboard" className="hover:text-[#123C78]">
              Student Portal
            </Link>
            <span>/</span>
            <span className="font-medium text-[#123C78]">
              Apply for Outpass
            </span>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                Apply for Outpass
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Fill in the details below to submit your outpass request.
              </p>
            </div>

            <Link
              to="/student/dashboard"
              className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              <ArrowLeft size={16} />
              Back to Dashboard
            </Link>
          </div>
        </div>

        {/* Progress */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold text-slate-800">
                Request Process
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Complete the following steps
              </p>
            </div>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#123C78]">
              Step 1 of 3
            </span>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3">
            {[
              ["1", "Request Details"],
              ["2", "Parent Verification"],
              ["3", "Admin Approval"],
            ].map(([number, label], index) => (
              <div key={number}>
                <div className={`h-1.5 rounded-full ${index === 0 ? "bg-[#123C78]" : "bg-slate-100"}`} />
                <p className={`mt-2 text-xs font-semibold ${index === 0 ? "text-[#123C78]" : "text-slate-400"}`}>
                  {number}. {label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Destination Details */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <SectionHeading
              icon={MapPin}
              title="Destination Details"
              description="Provide information about where you are going."
            />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Field label="Destination / City" required>
                <input
                  className={inputClass}
                  placeholder="Enter destination"
                  value={form.destination}
                  onChange={(e) => updateField("destination", e.target.value)}
                />
              </Field>

              <Field label="Full Address" required>
                <input
                  className={inputClass}
                  placeholder="Enter complete destination address"
                  value={form.address}
                  onChange={(e) => updateField("address", e.target.value)}
                />
              </Field>

              <Field label="Reason for Outpass" required>
                <select
                  className={inputClass}
                  value={form.reason}
                  onChange={(e) => updateField("reason", e.target.value)}
                >
                  <option value="">Select reason</option>
                  {reasons.map((reason) => (
                    <option key={reason} value={reason}>
                      {reason}
                    </option>
                  ))}
                </select>
              </Field>

              {form.reason === "Other" && (
                <Field label="Specify Reason" required>
                  <input
                    className={inputClass}
                    placeholder="Enter your reason"
                    value={form.customReason}
                    onChange={(e) => updateField("customReason", e.target.value)}
                  />
                </Field>
              )}

              <Field label="Mode of Transport" required>
                <select
                  className={inputClass}
                  value={form.transport}
                  onChange={(e) => updateField("transport", e.target.value)}
                >
                  <option>College Bus</option>
                  <option>Public Bus</option>
                  <option>Train</option>
                  <option>Private Vehicle</option>
                  <option>Cab / Auto</option>
                  <option>Other</option>
                </select>
              </Field>

              <Field label="Additional Notes">
                <input
                  className={inputClass}
                  placeholder="Optional information"
                  value={form.additionalNotes}
                  onChange={(e) => updateField("additionalNotes", e.target.value)}
                />
              </Field>
            </div>
          </section>

          {/* Schedule */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <SectionHeading
              icon={CalendarDays}
              title="Departure & Return Schedule"
              description="Select your planned departure and expected return timings."
            />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4">
                <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-[#123C78]">
                  <ArrowRight size={17} />
                  Departure Details
                </h3>

                <Field label="Departure Date" required>
                  <input
                    type="date"
                    min={today}
                    className={inputClass}
                    value={form.departureDate}
                    onChange={(e) => updateField("departureDate", e.target.value)}
                  />
                </Field>

                <div className="mt-4">
                  <Field label="Departure Time" required>
                    <input
                      type="time"
                      className={inputClass}
                      value={form.departureTime}
                      onChange={(e) => updateField("departureTime", e.target.value)}
                    />
                  </Field>
                </div>
              </div>

              <div className="rounded-xl border border-green-100 bg-green-50/50 p-4">
                <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-green-700">
                  <Clock3 size={17} />
                  Expected Return Details
                </h3>

                <Field label="Return Date" required>
                  <input
                    type="date"
                    min={form.departureDate || today}
                    className={inputClass}
                    value={form.returnDate}
                    onChange={(e) => updateField("returnDate", e.target.value)}
                  />
                </Field>

                <div className="mt-4">
                  <Field label="Expected Return Time" required>
                    <input
                      type="time"
                      className={inputClass}
                      value={form.returnTime}
                      onChange={(e) => updateField("returnTime", e.target.value)}
                    />
                  </Field>
                </div>
              </div>
            </div>
          </section>

          {/* Parent Details */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <SectionHeading
              icon={Users}
              title="Parent / Guardian Details"
              description="Parent verification is required before the request moves to admin approval."
            />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Field label="Parent / Guardian Name" required>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
                  <input
                    className={`${inputClass} pl-10`}
                    value={form.parentName}
                    onChange={(e) => updateField("parentName", e.target.value)}
                    placeholder="Parent name"
                  />
                </div>
              </Field>

              <Field
                label="Parent Mobile Number"
                required
                hint="A verification OTP will be sent to this number when backend SMS is connected."
              >
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
                  <input
                    type="tel"
                    maxLength={10}
                    className={`${inputClass} pl-10`}
                    placeholder="10-digit mobile number"
                    value={form.parentPhone}
                    onChange={(e) =>
                      updateField("parentPhone", e.target.value.replace(/\D/g, ""))
                    }
                  />
                </div>
              </Field>

              <Field label="Emergency Contact Number" required>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
                  <input
                    type="tel"
                    maxLength={10}
                    className={`${inputClass} pl-10`}
                    placeholder="10-digit emergency number"
                    value={form.emergencyPhone}
                    onChange={(e) =>
                      updateField("emergencyPhone", e.target.value.replace(/\D/g, ""))
                    }
                  />
                </div>
              </Field>
            </div>

            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-[#123C78]">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-800">
                      Parent OTP Verification
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {verified
                        ? "Parent mobile number verified successfully."
                        : "Verify the parent's mobile number to continue."}
                    </p>
                  </div>
                </div>

                {verified ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-2 text-xs font-bold text-green-700">
                    <CheckCircle2 size={15} />
                    Verified
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={sendOtp}
                    className="rounded-lg bg-[#123C78] px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-900"
                  >
                    {otpSent ? "Resend OTP" : "Verify Parent"}
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* Terms */}
          <section className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 shrink-0 text-amber-600" size={20} />
              <div>
                <h3 className="text-sm font-bold text-amber-900">
                  Important Instructions
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-5 text-amber-800">
                  <li>Submit accurate destination and contact details.</li>
                  <li>Parent verification must be completed.</li>
                  <li>Wait for hostel admin approval before leaving campus.</li>
                  <li>Carry the approved QR code at the main gate.</li>
                  <li>Return before the approved return time.</li>
                </ul>
              </div>
            </div>
          </section>

          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              {error}
            </div>
          )}

          {/* Form Actions */}
          <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              <X size={16} />
              Clear Form
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123C78] px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send size={16} />
              {submitting ? "Submitting..." : "Submit Outpass Request"}
            </button>
          </div>
        </form>

        <footer className="border-t border-slate-200 py-4 text-center text-xs text-slate-400">
          Hostel Outpass Management System · Student Portal
        </footer>
      </div>

      {/* OTP Modal */}
      {showOtpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#123C78]">
                <ShieldCheck size={22} />
              </div>
              <button
                type="button"
                onClick={() => setShowOtpModal(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <h2 className="mt-5 text-xl font-bold text-slate-900">
              Verify Parent OTP
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Enter the verification code for the parent mobile number ending
              in {form.parentPhone.slice(-4)}.
            </p>

            <label className="mt-5 block text-sm font-semibold text-slate-700">
              Enter 6-digit OTP
            </label>
            <input
              type="text"
              maxLength={6}
              inputMode="numeric"
              autoFocus
              value={otp}
              onChange={(e) => {
                setOtp(e.target.value.replace(/\D/g, ""));
                setError("");
              }}
              placeholder="000000"
              className={`${inputClass} text-center text-xl font-bold tracking-[0.5em]`}
            />

            <div className="mt-3 rounded-lg bg-blue-50 p-3 text-xs text-blue-800">
              Demo OTP: <strong>123456</strong>. Real SMS verification will
              be connected through the backend later.
            </div>

            {error && (
              <p className="mt-3 text-xs text-red-600">{error}</p>
            )}

            <button
              type="button"
              onClick={verifyOtp}
              disabled={otp.length !== 6}
              className="mt-5 w-full rounded-xl bg-[#123C78] px-4 py-3 text-sm font-bold text-white hover:bg-blue-900 disabled:opacity-50"
            >
              Verify OTP
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ApplyForOutpass;
