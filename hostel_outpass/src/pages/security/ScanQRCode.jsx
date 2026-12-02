
import React, { useEffect, useRef, useState } from "react";
import {
  QrCode, Camera, CameraOff, ShieldCheck,
  Search, CheckCircle2, XCircle, AlertCircle,
  RefreshCw, User, Clock, MapPin
} from "lucide-react";

const demoOutpasses = {
  "OP-2026-1042": {
    id: "OP-2026-1042",
    student: "Rahul Kumar",
    roll: "23A91A0501",
    hostel: "Boys Hostel - Block A",
    destination: "Visakhapatnam",
    status: "APPROVED",
    departure: "10:00 AM",
    returnTime: "06:00 PM",
  },
  "OP-2026-1041": {
    id: "OP-2026-1041",
    student: "Priya Sharma",
    roll: "23A91A0502",
    hostel: "Girls Hostel - Block B",
    destination: "Srikakulam",
    status: "APPROVED",
    departure: "09:00 AM",
    returnTime: "05:00 PM",
  },
};

export default function ScanQRCode() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const [reference, setReference] = useState("");
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  const startCamera = async () => {
    setCameraError("");

    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError("Camera access is not supported by this browser.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });

      streamRef.current = stream;
      setCameraActive(true);

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
    } catch {
      setCameraError(
        "Unable to access camera. Please allow camera permission or use manual reference."
      );
    }
  };

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const verifyOutpass = (value = reference) => {
    const normalized = value.trim().toUpperCase();

    if (!normalized) {
      setMessage("Please enter an outpass reference ID.");
      setResult(null);
      return;
    }

    setLoading(true);
    setMessage("");

    setTimeout(() => {
      const record = demoOutpasses[normalized];

      if (record) {
        setResult(record);
        setMessage("");
      } else {
        setResult(null);
        setMessage("No matching outpass found in demo records.");
      }

      setLoading(false);
    }, 400);
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl space-y-6">

        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-blue-700">
            <ShieldCheck size={17} />
            Gate Security
          </div>
          <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
            Scan QR Code
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Scan a student's approved outpass before allowing gate movement.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">

          {/* Scanner */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-bold text-slate-900">QR Scanner</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Camera preview
                </p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                cameraActive
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-slate-100 text-slate-500"
              }`}>
                {cameraActive ? "Camera Active" : "Camera Inactive"}
              </span>
            </div>

            <div className="relative mt-5 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-slate-950">
              <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                className={`absolute inset-0 h-full w-full object-cover ${
                  cameraActive ? "block" : "hidden"
                }`}
              />

              {!cameraActive && (
                <div className="flex flex-col items-center text-center text-white">
                  <div className="rounded-2xl border border-white/20 bg-white/10 p-5">
                    <QrCode size={58} strokeWidth={1.2} />
                  </div>
                  <p className="mt-4 font-semibold">Scanner is ready</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Start camera to view the scanning area
                  </p>
                </div>
              )}

              {cameraActive && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="relative h-52 w-52 max-w-[70%]">
                    <span className="absolute left-0 top-0 h-9 w-9 border-l-4 border-t-4 border-blue-400" />
                    <span className="absolute right-0 top-0 h-9 w-9 border-r-4 border-t-4 border-blue-400" />
                    <span className="absolute bottom-0 left-0 h-9 w-9 border-b-4 border-l-4 border-blue-400" />
                    <span className="absolute bottom-0 right-0 h-9 w-9 border-b-4 border-r-4 border-blue-400" />
                    <div className="absolute left-2 right-2 top-1/2 h-0.5 bg-blue-400 shadow-[0_0_12px_#60A5FA]" />
                  </div>
                </div>
              )}
            </div>

            {cameraError && (
              <div className="mt-3 flex items-start gap-2 rounded-xl bg-red-50 p-3 text-xs text-red-700">
                <AlertCircle size={16} className="shrink-0" />
                {cameraError}
              </div>
            )}

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              {!cameraActive ? (
                <button
                  onClick={startCamera}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#123C78] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0D3062]"
                >
                  <Camera size={18} />
                  Start Camera
                </button>
              ) : (
                <button
                  onClick={stopCamera}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700"
                >
                  <CameraOff size={18} />
                  Stop Camera
                </button>
              )}

              <button
                onClick={() => {
                  setResult(null);
                  setReference("");
                  setMessage("");
                }}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                <RefreshCw size={17} />
                Reset
              </button>
            </div>

            <p className="mt-3 text-xs leading-5 text-slate-400">
              Camera preview is available here. Actual QR decoding will be
              connected in the QR integration stage.
            </p>
          </div>

          {/* Manual Reference */}
          <div className="space-y-5 lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="font-bold text-slate-900">Manual Verification</h2>
              <p className="mt-1 text-xs text-slate-500">
                Enter the outpass ID to verify a student.
              </p>

              <label className="mt-5 block text-xs font-semibold text-slate-700">
                Outpass Reference ID
              </label>
              <div className="relative mt-2">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") verifyOutpass();
                  }}
                  placeholder="Example: OP-2026-1042"
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <button
                onClick={() => verifyOutpass()}
                disabled={loading}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#123C78] py-3 text-sm font-semibold text-white hover:bg-[#0D3062] disabled:opacity-60"
              >
                <Search size={17} />
                {loading ? "Verifying..." : "Verify Outpass"}
              </button>

              <div className="mt-4 rounded-xl bg-blue-50 p-3">
                <p className="text-xs font-semibold text-blue-800">
                  Demo reference IDs
                </p>
                <p className="mt-1 text-xs text-blue-700">
                  OP-2026-1042
                </p>
                <p className="mt-1 text-xs text-blue-700">
                  OP-2026-1041
                </p>
              </div>
            </div>

            {message && (
              <div className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
                <XCircle size={18} className="shrink-0" />
                {message}
              </div>
            )}

            {result && (
              <div className="overflow-hidden rounded-2xl border border-emerald-200 bg-white shadow-sm">
                <div className="flex items-center gap-3 bg-emerald-50 p-4">
                  <CheckCircle2 className="text-emerald-600" size={23} />
                  <div>
                    <h3 className="font-bold text-emerald-800">
                      Outpass Verified
                    </h3>
                    <p className="text-xs text-emerald-700">
                      Demo record found
                    </p>
                  </div>
                </div>

                <div className="space-y-4 p-5">
                  <div>
                    <p className="text-xs text-slate-400">Student Name</p>
                    <p className="mt-1 font-semibold text-slate-900">
                      {result.student}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Roll Number</p>
                    <p className="mt-1 text-sm font-medium text-slate-700">
                      {result.roll}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Hostel</p>
                    <p className="mt-1 text-sm text-slate-700">
                      {result.hostel}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Destination</p>
                    <p className="mt-1 flex items-center gap-2 text-sm text-slate-700">
                      <MapPin size={15} />
                      {result.destination}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-slate-50 p-3">
                      <p className="text-xs text-slate-400">Departure</p>
                      <p className="mt-1 text-sm font-semibold text-slate-800">
                        {result.departure}
                      </p>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-3">
                      <p className="text-xs text-slate-400">Expected Return</p>
                      <p className="mt-1 text-sm font-semibold text-slate-800">
                        {result.returnTime}
                      </p>
                    </div>
                  </div>
                  <div className="rounded-xl bg-emerald-50 p-3 text-center text-xs font-bold text-emerald-700">
                    APPROVED OUTPASS
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <AlertCircle size={18} className="mt-0.5 shrink-0 text-amber-700" />
          <p className="text-xs leading-5 text-amber-800">
            This is a frontend demonstration. A successful demo lookup is not
            a real authorization to allow exit. Verify against the live
            approved outpass record after backend integration.
          </p>
        </div>
      </div>
    </div>
  );
}
