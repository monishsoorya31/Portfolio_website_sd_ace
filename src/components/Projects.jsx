import { projects } from "../data";

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="font-mono text-cyan text-sm mb-3">// featured work</div>
        <h2 className="text-3xl md:text-4xl font-bold text-snow mb-12">Projects</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((proj, i) => (
            <div
              key={i}
              className={`card-hover group bg-navy-card border border-white/5 rounded-xl p-6 relative overflow-hidden ${
                proj.accent === "cyan" ? "hover:border-cyan/25" : "hover:border-violet/25"
              }`}
            >
              {/* Accent corner */}
              <div className={`absolute top-0 right-0 w-24 h-24 rounded-bl-full opacity-5 ${
                proj.accent === "cyan" ? "bg-cyan" : "bg-violet"
              }`} />

              <div className="mb-3">
                <span className={`font-mono text-xs ${
                  proj.accent === "cyan" ? "text-cyan" : "text-violet-light"
                }`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="text-snow font-bold text-lg mb-3 leading-snug">{proj.title}</h3>
              <p className="text-slate text-sm leading-relaxed mb-5">{proj.description}</p>

              <div className="flex flex-wrap gap-2">
                {proj.stack.map(tech => (
                  <span
                    key={tech}
                    className={`text-xs font-mono px-2.5 py-1 rounded-md border ${
                      proj.accent === "cyan"
                        ? "text-cyan/80 border-cyan/20 bg-cyan/5"
                        : "text-violet-light/80 border-violet/20 bg-violet/5"
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
