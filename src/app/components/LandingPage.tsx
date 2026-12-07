import React from "react";
import { ArrowRight, BarChart3, ClipboardCheck, Landmark, MapPin } from "lucide-react";
import svIpbLogo from "../../imports/Aset_IPB_Logo.png";

interface LandingPageProps {
  onLoginClick: () => void;
}

function HeroIllustration() {
  return (
    <div className="relative flex items-center justify-center w-full max-w-[440px] mx-auto select-none">
      {/* Subtle radial glow */}
      <div
        className="absolute inset-4 rounded-full pointer-events-none animate-[siaraPulse_7s_ease-in-out_infinite]"
        style={{
          background:
            "radial-gradient(circle, rgba(59,130,246,0.25) 0%, rgba(20,100,246,0.07) 50%, transparent 72%)",
        }}
      />

      <svg
        viewBox="0 0 420 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto relative z-10 drop-shadow-[0_24px_48px_rgba(3,10,28,0.45)] animate-[siaraFloat_6s_ease-in-out_infinite]"
        aria-hidden="true"
      >
        {/* Concentric orbit rings (slow subtle rotation) */}
        <g style={{ transformOrigin: "215px 170px" }} className="animate-[siaraSpinSlow_48s_linear_infinite]">
          <circle cx="215" cy="170" r="152" stroke="rgba(148,197,255,0.14)" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="96" cy="96" r="3" fill="#93C5FD" fillOpacity="0.7" />
          <circle cx="346" cy="242" r="3" fill="#60A5FA" fillOpacity="0.6" />
        </g>
        <g style={{ transformOrigin: "215px 170px" }} className="animate-[siaraSpinReverse_36s_linear_infinite]">
          <circle cx="215" cy="170" r="118" stroke="rgba(148,197,255,0.18)" strokeWidth="1" />
          <circle cx="348" cy="108" r="2.5" fill="#93C5FD" fillOpacity="0.5" />
          <circle cx="76" cy="236" r="2.5" fill="#93C5FD" fillOpacity="0.45" />
        </g>
        <circle cx="215" cy="170" r="84" stroke="rgba(148,197,255,0.14)" strokeWidth="1" />

        {/* Isometric base platform */}
        <path
          d="M66 232L218 164L362 222L210 294L66 232Z"
          fill="#DBEAFE"
        />
        <path
          d="M66 232L210 294V303L66 241V232Z"
          fill="#93C5FD"
        />
        <path
          d="M210 294L362 222V231L210 303V294Z"
          fill="#60A5FA"
        />

        {/* Subtle platform shadow under clipboard & boxes */}
        <ellipse cx="216" cy="222" rx="92" ry="26" fill="#93C5FD" fillOpacity="0.35" />

        {/* Stacked asset boxes on left */}
        {/* Bottom box */}
        <g>
          <path d="M98 188L142 169L184 187L140 206L98 188Z" fill="#60A5FA" />
          <path d="M98 188L140 206V242L98 224V188Z" fill="#2563EB" />
          <path d="M140 206L184 187V223L140 242V206Z" fill="#1E40AF" />
          {/* Box label */}
          <path d="M112 204L127 210V217L112 211V204Z" fill="#DBEAFE" />
          <path d="M155 206L169 200V207L155 213V206Z" fill="#93C5FD" />
        </g>

        {/* Top box */}
        <g>
          <path d="M104 146L146 128L186 145L144 163L104 146Z" fill="#93C5FD" />
          <path d="M104 146L144 163V197L104 180V146Z" fill="#3B82F6" />
          <path d="M144 163L186 145V179L144 197V163Z" fill="#1D4ED8" />
          {/* Box label */}
          <path d="M117 161L131 167V174L117 168V161Z" fill="#EFF6FF" />
          <path d="M158 163L171 157V164L158 170V163Z" fill="#BFDBFE" />
        </g>

        {/* Isometric Clipboard */}
        <g>
          {/* Clipboard backing */}
          <path
            d="M174 74L286 44C291 42.5 296 46 296 51.5V205C296 210 292.5 214.5 287.5 216L175.5 247C170 248.5 165 244.5 165 239V86C165 80 168.5 75.5 174 74Z"
            fill="#2563EB"
          />
          {/* Paper sheet */}
          <path
            d="M180 84L282 56C285 55.2 288 57.5 288 60.5V199C288 202 285.8 204.8 282.8 205.6L180.8 234C177.8 234.8 175 232.5 175 229.5V90C175 87 177.2 84.8 180 84Z"
            fill="#F8FAFC"
          />
          {/* Top clip */}
          <path
            d="M214 55L250 45C253 44.2 256 46.5 256 49.5V60C256 63 253.8 65.5 250.8 66.3L214.8 76.3C211.8 77.1 209 74.8 209 71.8V61.3C209 58.3 211.2 55.8 214 55Z"
            fill="#60A5FA"
          />
          <circle cx="232.5" cy="54" r="5" fill="#1E40AF" />

          {/* Checklist rows */}
          {/* Row 1 */}
          <path d="M190 112L195 116L204 103" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M216 105L272 90" stroke="#94A3B8" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M216 115L254 105" stroke="#CBD5E1" strokeWidth="3.5" strokeLinecap="round" />

          {/* Row 2 */}
          <path d="M190 146L195 150L204 137" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M216 139L272 124" stroke="#94A3B8" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M216 149L258 138" stroke="#CBD5E1" strokeWidth="3.5" strokeLinecap="round" />

          {/* Row 3 */}
          <path d="M190 180L195 184L204 171" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M216 173L272 158" stroke="#94A3B8" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M216 183L250 174" stroke="#CBD5E1" strokeWidth="3.5" strokeLinecap="round" />
        </g>

        {/* Location Pin on bottom-right of platform */}
        <g transform="translate(278, 178)">
          <ellipse cx="22" cy="56" rx="14" ry="5" fill="#60A5FA" fillOpacity="0.4" />
          <path
            d="M22 4C11.5 4 3 12.5 3 23C3 37.2 22 55 22 55C22 55 41 37.2 41 23C41 12.5 32.5 4 22 4Z"
            fill="#F8FAFC"
            stroke="#93C5FD"
            strokeWidth="2"
          />
          <circle cx="22" cy="22" r="8" fill="#1D4ED8" />
        </g>
      </svg>
    </div>
  );
}

const FEATURES = [
  {
    icon: BarChart3,
    title: "Overview",
  },
  {
    icon: MapPin,
    title: "Lokasi & Ruangan",
  },
  {
    icon: ClipboardCheck,
    title: "Stock Opname",
  },
];

export function LandingPage({ onLoginClick }: LandingPageProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-white text-slate-900 overflow-y-auto"
      style={{ fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif" }}
    >
      <style>{`
        @keyframes siaraDriftOne {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(32px, -22px, 0) scale(1.08); }
        }
        @keyframes siaraDriftTwo {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-28px, 20px, 0) scale(1.06); }
        }
        @keyframes siaraFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        @keyframes siaraPulse {
          0%, 100% { opacity: 0.75; transform: scale(0.98); }
          50% { opacity: 1; transform: scale(1.04); }
        }
        @keyframes siaraSpinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes siaraSpinReverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
      `}</style>
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left Brand */}
          <a
            href="#beranda"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("beranda");
            }}
            className="flex items-center gap-3 shrink-0"
          >
            <img
              src={svIpbLogo}
              alt="Logo IPB"
              className="w-10 h-10 object-contain"
            />
            <div>
              <div className="text-[15px] font-bold text-[#022B5F] leading-tight tracking-tight">
                SIARA SV
              </div>
              <div className="text-[11px] font-normal text-slate-500 leading-tight">
                Sekolah Vokasi IPB University
              </div>
            </div>
          </a>

          {/* Center Nav */}
          <nav className="hidden sm:flex items-center gap-7 text-sm font-medium">
            <button
              type="button"
              onClick={() => scrollToSection("beranda")}
              className="text-[#1464F6] font-semibold cursor-pointer hover:opacity-80 transition-opacity"
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("tentang")}
              className="text-slate-600 hover:text-[#022B5F] cursor-pointer transition-colors"
            >
              Tentang
            </button>
          </nav>

          {/* Right CTA */}
          <button
            type="button"
            onClick={onLoginClick}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1464F6] hover:bg-[#0E51CE] text-white text-xs sm:text-sm font-semibold shadow-xs transition-all cursor-pointer active:scale-[0.99]"
          >
            <span>Masuk Sistem</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="beranda"
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #06183A 0%, #0B2454 55%, #07193C 100%)",
        }}
      >
        {/* Animated Ambient Navy Background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          {/* Soft subtle grid */}
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(148,197,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,197,255,0.6) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
            }}
          />
          {/* Drifting ambient glow orbs */}
          <div
            className="absolute -top-24 -left-20 w-[420px] h-[420px] rounded-full blur-3xl opacity-35 animate-[siaraDriftOne_14s_ease-in-out_infinite]"
            style={{
              background: "radial-gradient(circle, rgba(37,99,235,0.55) 0%, rgba(15,39,84,0) 70%)",
            }}
          />
          <div
            className="absolute -bottom-28 right-[12%] w-[460px] h-[460px] rounded-full blur-3xl opacity-30 animate-[siaraDriftTwo_18s_ease-in-out_infinite]"
            style={{
              background: "radial-gradient(circle, rgba(56,189,248,0.4) 0%, rgba(11,36,84,0) 70%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
          {/* Left Content */}
          <div className="lg:col-span-6 space-y-5 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/10 border border-white/15 text-blue-200 text-[11px] font-semibold tracking-wider uppercase">
              <Landmark size={13} className="text-blue-300 shrink-0" />
              <span>SEKOLAH VOKASI IPB UNIVERSITY</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-white tracking-tight leading-none">
              SIARA SV
            </h1>

            <p className="text-base sm:text-lg text-slate-200/90 leading-relaxed max-w-lg font-normal">
              Sistem Informasi Administrasi dan Rekonsiliasi Aset Sekolah Vokasi IPB University
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={onLoginClick}
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-[#1464F6] hover:bg-[#0E51CE] text-white text-sm font-semibold shadow-lg shadow-blue-950/40 transition-all cursor-pointer active:scale-[0.99]"
              >
                <span>Masuk Sistem</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="lg:col-span-6">
            <HeroIllustration />
          </div>
        </div>
      </section>

      {/* Fitur Sistem Section */}
      <section id="tentang" className="bg-white py-8 sm:py-10 flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-10">
            <h2 className="text-lg font-bold text-slate-900 shrink-0">Fitur Sistem</h2>

            <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {FEATURES.map(({ icon: Icon, title }) => (
                <div
                  key={title}
                  className="bg-white border border-slate-200/80 rounded-xl px-4 py-3.5 hover:border-blue-200 hover:shadow-sm transition-all flex items-center gap-3.5"
                >
                  <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#1464F6] flex items-center justify-center shrink-0">
                    <Icon size={18} />
                  </div>
                  <h3 className="text-sm font-bold text-slate-800">{title}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Subtle Footer */}
      <footer className="border-t border-slate-100 bg-slate-50/50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <span>SIARA SV — Sekolah Vokasi IPB University</span>
          <span>Masuk dengan akun terdaftar untuk mengakses sistem.</span>
        </div>
      </footer>
    </div>
  );
}
