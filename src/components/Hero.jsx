import { useState, useEffect } from "react";

const titles = [
  "Software Developer",
  "Cloud Engineer",
  "AI/ML Engineer",
  "DevOps Practitioner",
];

export default function Hero() {
  const [titleIdx, setTitleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = titles[titleIdx];
    let timeout;
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setTitleIdx((titleIdx + 1) % titles.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, titleIdx]);

  return (
    <section id="hero" className="min-h-screen flex items-center relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.65) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.65) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />
      {/* Radial glow */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(255,255,255,0.7), transparent)" }} />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full opacity-8 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(209,213,219,0.65), transparent)" }} />

      <div className="max-w-6xl mx-auto px-6 pt-24 pb-16 relative z-10">
        {/* Terminal prompt */}
        <div className="font-mono text-slate text-sm mb-6 flex items-center gap-2">
          <span className="text-cyan">▶</span>
          <span>~/portfolio</span>
          <span className="text-violet">$</span>
          <span className="text-snow/60">whoami</span>
        </div>

        <h1 className="font-sans font-bold text-5xl md:text-7xl text-snow leading-tight mb-4">
          Monish<br />
          <span className="text-transparent bg-clip-text"
            style={{ backgroundImage: "linear-gradient(135deg, #FFFFFF, #CBD5E1)" }}>
            Soorya
          </span>
        </h1>

        <div className="font-mono text-xl md:text-2xl text-cyan mb-8 h-9 flex items-center">
          <span className="text-slate mr-2">role:</span>
          <span className="glow-cyan">{displayed}</span>
          <span className="animate-blink ml-0.5 text-cyan">▌</span>
        </div>

        <p className="text-slate-light text-base md:text-lg max-w-2xl leading-relaxed mb-10">
          CS Engineer building scalable applications, cloud infrastructure,
          and AI-powered solutions. Currently engineering the future at{" "}
          <span className="text-cyan">Tivona Global Technologies</span>.
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href="#projects"
            className="px-6 py-3 rounded-lg font-semibold text-navy bg-cyan hover:bg-cyan/90 transition-all duration-200 hover:shadow-lg hover:shadow-cyan/25"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-lg font-semibold text-cyan border border-cyan/40 hover:border-cyan hover:bg-cyan/5 transition-all duration-200"
          >
            Get in Touch
          </a>
        </div>

        {/* Stats row */}
        <div className="mt-16 flex flex-wrap gap-10">
          {[
            { label: "Cloud Platforms", value: "3+" },
            { label: "Technologies", value: "40+" },
            { label: "Major Projects", value: "4" },
            { label: "Certifications", value: "4" },
          ].map(s => (
            <div key={s.label}>
              <div className="font-mono font-bold text-3xl text-cyan">{s.value}</div>
              <div className="text-slate text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
