
import { useEffect, useRef, useState } from "react";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  UserRound,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

const AITAM_LOGO =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgqtxvkykqfc3CJMfQ9sUBkAET4p-E5-j-KRgOqpkk_w&s";

const COLLEGE_LOGO =
  "https://adityatekkali.edu.in/partials/silver512l-removebg-preview.png";

function BackgroundCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationId;
    let width = 0;
    let height = 0;
    let particles = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(
        55,
        Math.floor((width * height) / 20000)
      );

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        radius: Math.random() * 1.4 + 0.5,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(18,60,120,0.22)";
        ctx.fill();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 110) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(18,60,120,${
              0.09 * (1 - distance / 110)
            })`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    resize();
    draw();

    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      alert("Please enter your Email ID / Roll Number and Password.");
      return;
    }

    // Demo only. Connect backend authentication later.
    alert("Login UI is ready. Backend authentication will be integrated later.");
  };

  const handleForgotPassword = () => {
    alert("Forgot password functionality will be integrated later.");
  };

  return (
    <main className="relative flex h-[100svh] w-full items-center justify-center overflow-hidden bg-white px-3 py-3 sm:px-5">

      {/* Canvas Background */}
      <BackgroundCanvas />

      {/* Subtle background decoration */}
      <div className="pointer-events-none fixed -left-32 -top-32 h-72 w-72 rounded-full bg-blue-50/70 blur-[100px]" />
      <div className="pointer-events-none fixed -bottom-32 -right-32 h-72 w-72 rounded-full bg-slate-100 blur-[100px]" />

      {/* Centered Login Card */}
      <section className="relative z-10 flex max-h-full w-full max-w-[410px] flex-col">

        <div className="overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-[0_12px_45px_rgba(15,40,80,0.10)]">

          {/* Top Accent */}
          <div className="h-1 w-full bg-[#123C78]" />

          {/* College Header */}
          <div className="border-b border-slate-100 px-5 pb-4 pt-4 text-center sm:px-8">

            <div className="flex items-center justify-center gap-5">
              <img
                src={AITAM_LOGO}
                alt="AITAM Logo"
                className="h-[62px] w-[62px] object-contain"
              />

              <div className="h-10 w-px bg-slate-200" />

              <img
                src={COLLEGE_LOGO}
                alt="College Emblem"
                className="h-[62px] w-[62px] object-contain"
              />
            </div>

            <h1 className="mt-2 text-xl font-extrabold tracking-wide text-[#123C78]">
              AITAM
            </h1>

            <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.09em] text-slate-500">
              Aditya Institute of Technology and Management
            </p>
          </div>

          {/* Login Content */}
          <div className="px-6 py-5 sm:px-8">

            {/* Heading */}
            <div className="mb-5">
              <div className="mb-1.5 flex items-center justify-between">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#B38B3F]">
                  Hostel Outpass Portal
                </p>
                <ShieldCheck size={17} className="text-emerald-600" />
              </div>

              <h2 className="text-[23px] font-bold leading-tight text-slate-800">
                Welcome Back
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Sign in to access your account.
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Email ID / Roll Number
                </label>

                <div className="flex h-11 items-center rounded-lg border border-slate-200 bg-[#FAFBFD] transition focus-within:border-[#123C78] focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100">
                  <div className="flex h-full w-10 shrink-0 items-center justify-center text-slate-400">
                    <UserRound size={17} />
                  </div>

                  <input
                    id="email"
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter Email ID or Roll Number"
                    autoComplete="username"
                    className="h-full min-w-0 flex-1 bg-transparent pr-3 text-xs text-slate-800 outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Password
                </label>

                <div className="flex h-11 items-center rounded-lg border border-slate-200 bg-[#FAFBFD] transition focus-within:border-[#123C78] focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100">
                  <div className="flex h-full w-10 shrink-0 items-center justify-center text-slate-400">
                    <LockKeyhole size={17} />
                  </div>

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="h-full min-w-0 flex-1 bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="flex h-full w-10 shrink-0 items-center justify-center text-slate-400 hover:text-[#123C78]"
                  >
                    {showPassword ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember / Forgot */}
              <div className="flex items-center justify-between gap-2 pt-0.5">
                <label className="flex cursor-pointer items-center gap-1.5 text-[11px] text-slate-600">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-3.5 w-3.5 accent-[#123C78]"
                  />
                  Remember me
                </label>

                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-[11px] font-semibold text-[#123C78] transition hover:text-[#B38B3F]"
                >
                  Forgot Password?
                </button>
              </div>

              {/* Sign In */}
              <button
                type="submit"
                className="group flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#123C78] text-xs font-bold text-white shadow-sm transition hover:bg-[#0D2F60] active:scale-[0.99]"
              >
                Sign In
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
            </form>

            {/* Security Note */}
            <div className="mt-4 flex items-center justify-center gap-1.5 border-t border-slate-100 pt-3">
              <ShieldCheck size={14} className="text-emerald-600" />
              <p className="text-[10px] text-slate-500">
                Secure access for authorized college users only
              </p>
            </div>
          </div>

          {/* Footer */}
         
        </div>

       
      </section>
    </main>
  );
}
