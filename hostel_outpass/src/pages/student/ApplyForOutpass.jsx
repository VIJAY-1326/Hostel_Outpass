
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  MapPin,
  Home,
  User,
  Phone,
  FileText,
  Send,
  CheckCircle,
} from "lucide-react";

const initialForm = {
  permissionType: "one_hour",
  destination: "",
  address: "",
  reason: "",
  customReason: "",
  departureDate: "",
  departureTime: "",
  returnDate: "",
  returnTime: "",
  transport: "Walking",
  parentName: "",
  parentPhone: "",
  emergencyPhone: "",
  notes: "",
};

export default function ApplyForOutpass() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const reasons = [
    "Personal Work",
    "Medical Appointment",
    "Family Function",
    "Home Visit",
    "Shopping",
    "Other",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const getDateTime = (date, time) => {
    return new Date(`${date}T${time}`);
  };

  const validateForm = () => {
    if (
      !form.destination.trim() ||
      !form.reason ||
      !form.departureDate ||
      !form.departureTime ||
      !form.returnDate ||
      !form.returnTime ||
      !form.parentName.trim() ||
      !form.parentPhone.trim()
    ) {
      return "Please fill all required fields.";
    }

    if (!/^[6-9]\d{9}$/.test(form.parentPhone)) {
      return "Enter a valid 10-digit parent mobile number.";
    }

    if (
      form.emergencyPhone &&
      !/^[6-9]\d{9}$/.test(form.emergencyPhone)
    ) {
      return "Enter a valid emergency contact number.";
    }

    const departure = getDateTime(
      form.departureDate,
      form.departureTime
    );

    const returning = getDateTime(
      form.returnDate,
      form.returnTime
    );

    if (
      Number.isNaN(departure.getTime()) ||
      Number.isNaN(returning.getTime()) ||
      returning <= departure
    ) {
      return "Return date and time must be after departure.";
    }

    if (form.permissionType === "one_hour") {
      const duration = (returning - departure) / 60000;

      if (form.returnDate !== form.departureDate) {
        return "One Hour Permission must be completed on the same day.";
      }

      if (duration > 60) {
        return "One Hour Permission cannot exceed 60 minutes.";
      }
    }

    if (
      form.reason === "Other" &&
      !form.customReason.trim()
    ) {
      return "Please enter your reason.";
    }

    if (
      form.permissionType === "house" &&
      !form.address.trim()
    ) {
      return "Please enter your home address.";
    }

    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);

    try {
      const payload = {
        ...form,
        reason:
          form.reason === "Other"
            ? form.customReason
            : form.reason,
        status: "PENDING_VERIFICATION",
        parentVerificationStatus: "PENDING",
      };

      // Backend integration:
      // Replace this URL with your Express API endpoint.
      const response = await fetch(
        "http://localhost:5000/api/outpasses",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to submit application.");
      }

      setSuccess(true);
      setForm(initialForm);
    } catch (err) {
      setError(
        err.message ||
          "Application submission failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

  const labelClass =
    "mb-2 block text-sm font-semibold text-gray-700";

  return (
    <div className="min-h-screen bg-[#F5F7FB] p-4 md:p-8">
      <div className="mx-auto max-w-4xl">

        <Link
          to="/student/dashboard"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[#123C78]"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#123C78] md:text-3xl">
            Apply for Outpass
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Submit your permission request for Admin/Caretaker verification.
          </p>
        </div>

        {success && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
            <CheckCircle className="mt-0.5 text-green-600" />
            <div>
              <h3 className="font-semibold text-green-800">
                Application Submitted
              </h3>
              <p className="mt-1 text-sm text-green-700">
                Your request is now Pending Verification.
                Admin/Caretaker will contact your parent for OTP verification.
              </p>
            </div>
          </div>
        )}

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:p-8"
        >
          {/* Permission Type */}
          <section>
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-800">
              <FileText className="text-[#123C78]" />
              Permission Type
            </h2>

            <div className="grid gap-4 md:grid-cols-2">
              <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    permissionType: "one_hour",
                    returnDate: prev.departureDate,
                  }))
                }
                className={`rounded-xl border p-5 text-left transition ${
                  form.permissionType === "one_hour"
                    ? "border-[#123C78] bg-blue-50 ring-2 ring-blue-100"
                    : "border-gray-200 hover:border-blue-300"
                }`}
              >
                <Clock className="mb-3 text-[#123C78]" size={24} />
                <h3 className="font-bold text-gray-800">
                  One Hour Permission
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Short outing. Maximum duration: 60 minutes.
                </p>
              </button>

              <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    permissionType: "house",
                  }))
                }
                className={`rounded-xl border p-5 text-left transition ${
                  form.permissionType === "house"
                    ? "border-[#123C78] bg-blue-50 ring-2 ring-blue-100"
                    : "border-gray-200 hover:border-blue-300"
                }`}
              >
                <Home className="mb-3 text-[#123C78]" size={24} />
                <h3 className="font-bold text-gray-800">
                  House Permission
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Visit home for multiple days.
                </p>
              </button>
            </div>
          </section>

          {/* Destination */}
          <section>
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-800">
              <MapPin className="text-[#123C78]" />
              Destination Details
            </h2>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className={labelClass}>
                  Destination *
                </label>
                <input
                  name="destination"
                  value={form.destination}
                  onChange={handleChange}
                  placeholder="Enter destination"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Reason *
                </label>
                <select
                  name="reason"
                  value={form.reason}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select reason</option>
                  {reasons.map((reason) => (
                    <option key={reason} value={reason}>
                      {reason}
                    </option>
                  ))}
                </select>
              </div>

              {form.reason === "Other" && (
                <div className="md:col-span-2">
                  <label className={labelClass}>
                    Specify Reason *
                  </label>
                  <input
                    name="customReason"
                    value={form.customReason}
                    onChange={handleChange}
                    placeholder="Enter your reason"
                    className={inputClass}
                  />
                </div>
              )}

              {form.permissionType === "house" && (
                <div className="md:col-span-2">
                  <label className={labelClass}>
                    Complete Home Address *
                  </label>
                  <textarea
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Enter your complete home address"
                    className={inputClass}
                  />
                </div>
              )}

              <div>
                <label className={labelClass}>
                  Transport
                </label>
                <select
                  name="transport"
                  value={form.transport}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option>Walking</option>
                  <option>Bus</option>
                  <option>Bike</option>
                  <option>Car</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
          </section>

          {/* Schedule */}
          <section>
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-800">
              <CalendarDays className="text-[#123C78]" />
              Permission Schedule
            </h2>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className={labelClass}>
                  Departure Date *
                </label>
                <input
                  type="date"
                  name="departureDate"
                  value={form.departureDate}
                  min={new Date().toLocaleDateString("en-CA")}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      departureDate: e.target.value,
                      returnDate:
                        prev.permissionType === "one_hour"
                          ? e.target.value
                          : prev.returnDate,
                    }))
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Departure Time *
                </label>
                <input
                  type="time"
                  name="departureTime"
                  value={form.departureTime}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Return Date *
                </label>
                <input
                  type="date"
                  name="returnDate"
                  min={
                    form.departureDate ||
                    new Date().toLocaleDateString("en-CA")
                  }
                  value={form.returnDate}
                  onChange={handleChange}
                  disabled={form.permissionType === "one_hour"}
                  className={`${inputClass} disabled:bg-gray-100`}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Return Time *
                </label>
                <input
                  type="time"
                  name="returnTime"
                  value={form.returnTime}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            {form.permissionType === "one_hour" && (
              <p className="mt-3 text-xs text-blue-700">
                One Hour Permission: return must be within 60 minutes
                of departure on the same day.
              </p>
            )}
          </section>

          {/* Parent Details */}
          <section>
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-800">
              <User className="text-[#123C78]" />
              Parent / Guardian Details
            </h2>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className={labelClass}>
                  Parent / Guardian Name *
                </label>
                <input
                  name="parentName"
                  value={form.parentName}
                  onChange={handleChange}
                  placeholder="Enter parent name"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Parent Mobile Number *
                </label>
                <input
                  name="parentPhone"
                  value={form.parentPhone}
                  onChange={handleChange}
                  maxLength="10"
                  placeholder="10-digit mobile number"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Emergency Contact Number
                </label>
                <input
                  name="emergencyPhone"
                  value={form.emergencyPhone}
                  onChange={handleChange}
                  maxLength="10"
                  placeholder="Optional"
                  className={inputClass}
                />
              </div>
            </div>

           
          </section>

          {/* Additional Notes */}
          <section>
            <label className={labelClass}>
              Additional Notes
            </label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              rows="3"
              placeholder="Any additional information..."
              className={inputClass}
            />
          </section>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#123C78] px-6 py-3.5 font-semibold text-white transition hover:bg-[#0D2D5C] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Send size={18} />
            {loading ? "Submitting..." : "Submit Outpass Application"}
          </button>
        </form>
      </div>
    </div>
  );
}
