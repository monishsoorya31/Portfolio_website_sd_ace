import { experience } from "../data";

export default function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="font-mono text-cyan text-sm mb-3">// work history</div>
        <h2 className="text-3xl md:text-4xl font-bold text-snow mb-12">Experience</h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-cyan/40 via-violet/30 to-transparent" />

          <div className="space-y-12">
            {experience.map((exp, i) => (
              <div key={i} className="relative pl-12 md:pl-20">
                {/* Dot */}
                <div className="absolute left-2.5 md:left-6 top-1.5 w-4 h-4 rounded-full border-2 border-cyan bg-navy flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan" />
                </div>

                <div className="card-hover bg-navy-card border border-white/5 hover:border-cyan/20 rounded-xl p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-snow font-bold text-lg">{exp.company}</h3>
                      <p className="text-cyan font-mono text-sm mt-0.5">{exp.role}</p>
                    </div>
                    <span className={`text-xs font-mono px-3 py-1 rounded-full border ${
                      exp.type === "Full-time"
                        ? "text-green-400 border-green-400/30 bg-green-400/5"
                        : "text-violet-light border-violet/30 bg-violet/5"
                    }`}>
                      {exp.type}
                    </span>
                  </div>

                  {exp.project && (
                    <div className="mb-4 text-sm font-mono text-violet-light bg-violet/5 border border-violet/20 rounded-lg px-3 py-2">
                      ◎ Project: {exp.project}
                    </div>
                  )}

                  <ul className="space-y-2">
                    {exp.points.map((pt, j) => (
                      <li key={j} className="flex gap-3 text-slate-light text-sm">
                        <span className="text-cyan mt-0.5 shrink-0">→</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
