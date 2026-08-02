"use client";

import React, { useState, useId } from "react";
import type { AriaAttributes } from "react";
import { 
  ShieldAlert, 
  Crosshair, 
  CheckCircle, 
  ChevronRight, 
  ArrowRight,
  Copy,
  Zap,
  Gauge
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

// ==========================================
// PROGRESS BAR COMPONENT
// ==========================================
const FILL = { type: "spring", stiffness: 210, damping: 34, mass: 0.9 } as const;
const CROSSFADE = { type: "spring", stiffness: 260, damping: 34, mass: 0.8 } as const;
const INSTANT = { duration: 0 } as const;

type ProgressBarProps = {
  value: number | null;
  max?: number;
  label?: string;
  pendingLabel?: string;
  completeLabel?: string;
  className?: string;
};

function ProgressBar({
  value,
  max = 100,
  label = "Progress",
  pendingLabel = "Working",
  completeLabel = "Complete",
  className = "",
}: ProgressBarProps) {
  const reduced = useReducedMotion();
  const labelId = useId();

  const indeterminate = value === null;
  const fraction = value === null || max <= 0 ? 0 : Math.min(1, Math.max(0, value / max));
  const percent = Math.round(fraction * 100);
  const complete = !indeterminate && fraction >= 1;

  const measured: AriaAttributes = indeterminate
    ? {}
    : {
        "aria-valuenow": Math.round(fraction * max * 100) / 100,
        "aria-valuetext": `${percent}%`,
      };

  return (
    <div className={`w-full ${className}`}>
      <div className="flex items-baseline justify-between gap-3">
        <span id={labelId} className="truncate text-[13px] font-medium text-[#949596]">
          {label}
        </span>
        <span aria-hidden className="grid shrink-0 justify-items-end text-[#949596]">
          <motion.span
            className="col-start-1 row-start-1 whitespace-nowrap text-[12px] font-medium leading-5"
            initial={false}
            animate={{ opacity: indeterminate ? 1 : 0 }}
            transition={reduced ? INSTANT : CROSSFADE}
          >
            {pendingLabel}
          </motion.span>
          <motion.span
            className="col-start-1 row-start-1 whitespace-nowrap font-mono text-[12px] font-medium leading-5 tabular-nums text-[#312E2E]"
            initial={false}
            animate={{ opacity: indeterminate ? 0 : 1 }}
            transition={reduced ? INSTANT : CROSSFADE}
          >
            {percent}%
          </motion.span>
        </span>
      </div>

      <div
        role="progressbar"
        aria-labelledby={labelId}
        aria-valuemin={0}
        aria-valuemax={max}
        {...measured}
        className="mt-2 rounded-full bg-[#FAF6F1] border border-gray-200 p-[2px]"
      >
        <div className="relative h-[8px] overflow-hidden rounded-full">
          <motion.span
            aria-hidden
            className="absolute inset-0 block origin-left rounded-full bg-[#FF3C00]"
            initial={false}
            animate={{ scaleX: indeterminate ? 0 : fraction }}
            transition={reduced ? INSTANT : FILL}
          />
          {indeterminate && !reduced ? (
            <motion.span
              aria-hidden
              className="absolute inset-y-0 left-0 block w-2/5 rounded-full bg-[#FF3C00]"
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: "250%", opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                x: { duration: 1.25, ease: "easeInOut", repeat: Infinity },
                opacity: { duration: 0.18 },
              }}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// MAIN LANDING PAGE COMPONENT
// ==========================================
export default function WitavoLandingPage() {
  return (
    <main className="min-h-screen bg-[#FAF6F1] text-[#312E2E] selection:bg-[#FF3C00] selection:text-white overflow-hidden font-sans">
      <Navbar />
      <HeroSection />
      <AgitationSection />
      <ComparisonSection />
      <SolutionSection />
      <FooterCTA />
    </main>
  );
}

const Navbar = () => (
  <nav className="w-full bg-[#FAF6F1] sticky top-0 z-50">
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <div className="flex flex-wrap w-5 h-5 gap-0.5">
            <div className="w-[9px] h-[9px] bg-[#FF3C00] rounded-tl-md"></div>
            <div className="w-[9px] h-[9px] bg-[#FF3C00] rounded-tr-md"></div>
            <div className="w-[9px] h-[9px] bg-[#FF3C00] rounded-bl-md"></div>
        </div>
        <span className="text-[#312E2E] font-semibold text-xl tracking-tight">Witavo</span>
      </div>
      <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
        <a href="#enemy" className="text-[#949596] hover:text-[#312E2E] transition-colors">The Problem</a>
        <a href="#intelligence" className="text-[#949596] hover:text-[#312E2E] transition-colors">Benchmark</a>
        <a href="#weapon" className="text-[#949596] hover:text-[#312E2E] transition-colors">The Weapon</a>
        <a href="#cta" className="text-[#FF3C00] border border-[#FF3C00] px-4 py-1.5 rounded-full hover:bg-[#FF3C00]/5 transition-colors">
          Request Access
        </a>
      </div>
    </div>
  </nav>
);

const HeroSection = () => {
  return (
    <section className="relative pt-24 pb-32 px-6 md:px-12 max-w-4xl mx-auto flex flex-col items-center text-center min-h-[75vh]">
      <h1 className="text-[#312E2E] tracking-tight mb-4">
        <span className="block font-medium text-[clamp(2.5rem,5vw,4.5rem)] leading-tight">
          The Job Market is Broken.
        </span>
      </h1>

      <p className="text-[clamp(1rem,1.5vw,1.125rem)] text-[#949596] leading-relaxed max-w-2xl mb-12">
        Witavo detects the 27% of fake "Ghost Jobs" in tech and auto-applies to the real ones using your master profile. Bypass Workday and Greenhouse in one click.
      </p>

      <div className="w-full max-w-2xl">
        <VelvetRopeForm />
      </div>
      
      <div className="flex items-center justify-center space-x-4 mt-12 w-full">
        <div className="flex -space-x-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-8 w-8 rounded-full border-2 border-[#FAF6F1] bg-gray-200 overflow-hidden">
              <img src={`https://images.unsplash.com/photo-${1500000000000 + i}?auto=format&fit=crop&w=100&q=80`} alt="User" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
        <p className="text-sm text-[#949596]">
          Join <span className="text-[#312E2E] font-medium">2,104</span> tech professionals waiting.
        </p>
      </div>
    </section>
  );
};

const VelvetRopeForm = () => {
  const [step, setStep] = useState(1);
  const [progressValue, setProgressValue] = useState<number | null>(null);
  const [formData, setFormData] = useState({ firstName: '', email: '', role: '', volume: '', willingToPay: '' });

  const handleNext = () => setStep(s => s + 1);

  const handleSubmit = () => {
    setStep(5);
    setProgressValue(0);
    setTimeout(() => setProgressValue(35), 800);
    setTimeout(() => setProgressValue(85), 1800);
    setTimeout(() => {
      setProgressValue(100);
      setTimeout(() => setStep(6), 600);
    }, 2800);
  };

  return (
    <div className="bg-white border border-gray-100 rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden min-h-[220px] flex flex-col justify-center text-left transition-all duration-300">
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div key="step1" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
            <h3 className="text-[#312E2E] font-medium text-lg flex items-center gap-2">
              Request Beta Access
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input type="text" placeholder="First Name" className="w-full bg-[#FAF6F1] border border-transparent px-5 py-4 rounded-xl text-sm focus:border-[#FF3C00] focus:bg-white outline-none text-[#312E2E] transition-all" value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} />
              <input type="email" placeholder="Work Email" className="w-full bg-[#FAF6F1] border border-transparent px-5 py-4 rounded-xl text-sm focus:border-[#FF3C00] focus:bg-white outline-none text-[#312E2E] transition-all" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
            </div>
            <button onClick={handleNext} disabled={!formData.firstName || !formData.email} className="w-full bg-[#FF3C00] text-white hover:bg-[#e63500] py-4 rounded-xl font-medium text-sm transition-all disabled:opacity-50 disabled:bg-gray-300 flex items-center justify-center gap-2 shadow-sm">
              Continue <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="step2" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
            <h3 className="text-[#312E2E] font-medium text-lg">What is your target role?</h3>
            <select className="w-full bg-[#FAF6F1] border border-transparent px-5 py-4 rounded-xl text-sm focus:border-[#FF3C00] focus:bg-white outline-none text-[#312E2E] appearance-none" value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})}>
              <option value="" disabled>Select your field...</option>
              <option value="Software Engineering">Software Engineering</option>
              <option value="Cybersecurity">Cybersecurity</option>
              <option value="Data Science">Data Science</option>
              <option value="Product Management">Product Management</option>
            </select>
            <button onClick={handleNext} disabled={!formData.role} className="w-full bg-[#FF3C00] text-white hover:bg-[#e63500] py-4 rounded-xl font-medium text-sm transition-all disabled:opacity-50 disabled:bg-gray-300 shadow-sm">
              Next Step
            </button>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div key="step3" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
            <h3 className="text-[#312E2E] font-medium text-lg leading-tight">Applications submitted weekly?</h3>
            <div className="grid grid-cols-3 gap-3">
              {['1-10', '11-30', '31+'].map((vol) => (
                <button key={vol} onClick={() => setFormData({...formData, volume: vol})} className={`py-4 rounded-xl text-sm border transition-all ${formData.volume === vol ? 'border-[#FF3C00] bg-[#FF3C00]/5 text-[#FF3C00] font-medium' : 'border-gray-200 bg-white text-[#949596] hover:border-gray-300'}`}>
                  {vol}
                </button>
              ))}
            </div>
            <button onClick={handleNext} disabled={!formData.volume} className="w-full bg-[#FF3C00] text-white hover:bg-[#e63500] py-4 rounded-xl font-medium text-sm transition-all disabled:opacity-50 disabled:bg-gray-300 shadow-sm">
              Next Step
            </button>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div key="step4" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
            <h3 className="text-[#312E2E] font-medium text-lg leading-tight">Witavo is a strict premium tool ($29/mo) built to save you ~10 hours a week.</h3>
            <p className="text-sm text-[#949596]">Are you willing to invest in your job hunt if accepted?</p>
            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => { setFormData({...formData, willingToPay: 'Yes'}); handleSubmit(); }} className="w-full bg-[#FF3C00] hover:bg-[#e63500] text-white py-4 rounded-xl font-medium text-sm transition-all shadow-sm">
                Yes, Request Access
              </button>
              <button onClick={() => setStep(1)} className="w-full bg-white border border-gray-200 text-[#949596] hover:text-[#312E2E] py-4 rounded-xl font-medium text-sm transition-all hover:bg-gray-50">
                No, I'll pass
              </button>
            </div>
          </motion.div>
        )}

        {step === 5 && (
          <motion.div key="step5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center space-y-6 py-4">
            <ProgressBar value={progressValue} label="Validating profile..." pendingLabel="Securing spot" completeLabel="Validated" />
          </motion.div>
        )}

        {step === 6 && (
          <motion.div key="step6" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="space-y-4 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-50 mb-2">
              <CheckCircle className="w-6 h-6 text-green-500" />
            </div>
            <h3 className="text-[#312E2E] font-medium text-xl">You're on the list.</h3>
            <p className="text-sm text-[#949596]">Current position: <span className="text-[#312E2E] font-bold text-base">#4,102</span></p>
            <div className="mt-6 p-5 bg-[#FAF6F1] rounded-xl text-left border border-gray-100">
              <p className="text-sm text-[#312E2E] mb-3"><span className="text-[#FF3C00] font-medium">Skip the line:</span> Refer 3 tech professionals to jump to the top 100 and get your first month free.</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-white border border-gray-200 rounded-lg p-3 text-sm text-[#949596] font-mono truncate">witavo.com/invite/x7y9A</div>
                <button className="p-3 bg-white border border-gray-200 rounded-lg text-[#312E2E] hover:bg-gray-50 transition-colors"><Copy className="w-4 h-4" /></button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const AgitationSection = () => (
  <section id="enemy" className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-gray-200/60">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
      <div className="order-2 md:order-1 relative">
        <div className="relative bg-white border border-gray-100 p-8 md:p-10 shadow-sm rounded-3xl">
          <div className="flex items-center gap-3 text-[#FF3C00] mb-6 text-sm font-medium border-b border-gray-100 pb-4">
            <ShieldAlert className="w-5 h-5" /> SYSTEM WARNING
          </div>
          <div className="space-y-4 opacity-30 select-none pointer-events-none">
            <div className="h-4 bg-[#949596] rounded w-3/4" />
            <div className="h-4 bg-[#949596] rounded w-1/2" />
            <div className="h-4 bg-[#949596] rounded w-5/6" />
            <div className="h-10 bg-[#949596] rounded w-full mt-6" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="bg-white text-[#FF3C00] px-6 py-2 border border-[#FF3C00] rounded-full font-semibold text-lg shadow-lg">
               Ghost Job Detected
             </div>
          </div>
        </div>
      </div>
      <div className="order-1 md:order-2 space-y-6">
        <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-[#312E2E]">
          The ATS is designed to protect HR, <br/>
          <span className="text-[#949596]">not hire you.</span>
        </h2>
        <p className="text-[#949596] text-lg leading-relaxed">
          You have 5+ years of experience. You shouldn't be spending 25 minutes manually typing your resume into 40 different text boxes just to get ghosted by a fake pipeline listing.
        </p>
      </div>
    </div>
  </section>
);

// ==========================================
// NEW: CLOUDFLARE-INSPIRED BENCHMARK SECTION
// ==========================================
const ComparisonSection = () => {
  const benchmarkData = [
    { name: "Witavo", accuracy: "77.6%", percentage: 97, isWitavo: true },
    { name: "Simplify", accuracy: "72.9%", percentage: 91, isWitavo: false },
    { name: "Jobright", accuracy: "64.3%", percentage: 80, isWitavo: false },
    { name: "Teal", accuracy: "54.8%", percentage: 68, isWitavo: false },
    { name: "LazyApply", accuracy: "53.7%", percentage: 67, isWitavo: false },
    { name: "JobCopilot", accuracy: "54.4%", percentage: 68, isWitavo: false },
    { name: "CareerFlow", accuracy: "51.7%", percentage: 65, isWitavo: false },
    { name: "Loopcv", accuracy: "33.4%", percentage: 42, isWitavo: false },
    { name: "AutoApplyJobs", accuracy: "24.8%", percentage: 31, isWitavo: false },
  ];

  return (
    <section id="intelligence" className="py-24 px-6 md:px-12 max-w-5xl mx-auto border-t border-gray-200/60">
      {/* Title Section */}
      <div className="text-center space-y-4 mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF3C00]/10 text-[#FF3C00] text-xs font-semibold uppercase tracking-wider">
          <Zap className="w-3.5 h-3.5" /> Speed & Accuracy Benchmark
        </div>
        <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-[#312E2E]">
          Intelligence. On <span className="text-[#FF3C00] font-semibold">your</span> browser.
        </h2>
        <p className="text-[#949596] text-lg max-w-2xl mx-auto leading-relaxed">
          Witavo is a browser autopilot that navigates job boards and fills out applications automatically.
        </p>
        <p className="text-[#312E2E] font-medium text-md">
          Witavo outperforms other tools in speed and accuracy.
        </p>
      </div>

      {/* Cloudflare-Inspired Chart Box */}
      <div className="relative rounded-[2.5rem] bg-gradient-to-br from-[#FF3C00] via-[#FF4500] to-[#E63500] text-white p-8 md:p-12 shadow-[0_20px_50px_rgba(255,60,0,0.25)] overflow-hidden">
        
        {/* Cloudflare-style Dot Pattern Background */}
        <div 
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle, #ffffff 1.2px, transparent 1.2px)`,
            backgroundSize: '20px 20px'
          }}
        />

        {/* Ambient Glow Effects */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-orange-900/30 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-8">
          
          {/* Chart Header */}
          <div className="text-center space-y-2 border-b border-white/20 pb-6">
            <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">
              Application Speed & Accuracy
            </h3>
            <p className="text-white/80 text-sm font-medium">
              Complex ATS forms auto-filled in under 3 seconds
            </p>
          </div>

          {/* Bar Chart Grid */}
          <div className="space-y-3.5 max-w-3xl mx-auto">
            {benchmarkData.map((item, index) => (
              <div key={item.name} className="flex items-center gap-4 text-xs md:text-sm">
                
                {/* Tool Name Label */}
                <div className={`w-28 text-right font-medium truncate ${item.isWitavo ? 'text-white font-bold text-base' : 'text-white/80'}`}>
                  {item.name}
                </div>

                {/* Progress Bar Track */}
                <div className="flex-1 bg-black/15 backdrop-blur-md rounded-full h-8 p-1 relative flex items-center border border-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: index * 0.08, ease: "easeOut" }}
                    className={`h-full rounded-full transition-all flex items-center justify-end pr-3 relative overflow-hidden ${
                      item.isWitavo 
                        ? 'bg-white text-[#FF3C00] font-bold shadow-lg' 
                        : 'bg-white/25 text-white'
                    }`}
                  >
                    {/* Witavo Pulsing Glow inside bar */}
                    {item.isWitavo && (
                      <motion.div 
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-100/50 to-transparent"
                        animate={{ x: ['-100%', '200%'] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                      />
                    )}
                    <span className="relative z-10 text-[11px] md:text-xs tracking-wide">
                      {item.accuracy}
                    </span>
                  </motion.div>
                </div>
              </div>
            ))}
          </div>

          {/* X-Axis Numbers */}
          <div className="max-w-3xl mx-auto pl-32 pr-2">
            <div className="flex justify-between text-xs text-white/60 font-mono border-t border-white/20 pt-3">
              <span>0</span>
              <span>20</span>
              <span>40</span>
              <span>60</span>
              <span>80</span>
            </div>
            <div className="text-center text-xs text-white/80 font-medium uppercase tracking-wider mt-3">
              Fully Automated Applications
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Supporting Note */}
      <div className="mt-8 text-center flex items-center justify-center gap-2 text-[#312E2E] font-medium text-sm md:text-base">
        <Gauge className="w-5 h-5 text-[#FF3C00]" />
        <span>Witavo is exceptionally fast! It can perform many tasks in superhuman time.</span>
      </div>
    </section>
  );
};

const SolutionSection = () => (
  <section id="weapon" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
    <div className="text-center mb-16 max-w-2xl mx-auto">
      <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-[#312E2E] mb-6">Your Unfair Advantage.</h2>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
      <div className="bg-white border border-gray-100 rounded-3xl p-10 hover:shadow-md transition-shadow">
        <Crosshair className="w-10 h-10 text-[#FF3C00] mb-6" />
        <h3 className="text-2xl font-medium text-[#312E2E] mb-4">Ghost Job Detection</h3>
        <p className="text-[#949596] leading-relaxed">
          Our 7-signal algorithm scans posting age, recycled text, and company hiring trends to flag fake pipeline listings before you apply. Never waste time on a dead end again.
        </p>
      </div>
      <div className="bg-white border border-gray-100 rounded-3xl p-10 hover:shadow-md transition-shadow">
        <ArrowRight className="w-10 h-10 text-[#FF3C00] mb-6" />
        <h3 className="text-2xl font-medium text-[#312E2E] mb-4">Universal ATS Bypass</h3>
        <p className="text-[#949596] leading-relaxed">
          One click. Fifty fields filled. Witavo injects your master JSON resume directly into Workday and Greenhouse portals instantly.
        </p>
      </div>
    </div>
  </section>
);

const FooterCTA = () => (
  <footer id="cta" className="py-32 border-t border-gray-200/60 bg-white text-center">
    <div className="max-w-3xl mx-auto px-6">
      <h2 className="text-4xl md:text-5xl font-medium text-[#312E2E] tracking-tight mb-6">
        We are limiting the Beta <br className="hidden md:block"/> to 500 users.
      </h2>
      <p className="text-[#949596] text-lg mb-10">
        Early access gets locked in at $19/mo <span className="line-through opacity-60 ml-2">(Standard $29/mo)</span>.
      </p>
      <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="bg-[#FF3C00] hover:bg-[#e63500] text-white px-8 py-4 rounded-full font-medium transition-all shadow-sm">
        Request Beta Access
      </button>
    </div>
  </footer>
);