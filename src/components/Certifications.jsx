import { certifications } from "../data";

export default function Certifications() {
  return (
    <section id="certifications" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="font-mono text-cyan text-sm mb-3">// credentials</div>
        <h2 className="text-3xl md:text-4xl font-bold text-snow mb-12">Certifications</h2>

        <div className="grid sm:grid-cols-2 gap-4">
          {certifications.map((cert, i) => (
            <div
              key={i}
              className="card-hover flex items-center gap-4 bg-navy-card border border-white/5 hover:border-cyan/20 rounded-xl p-5"
            >
              <div className="w-10 h-10 rounded-lg bg-cyan/10 border border-cyan/20 flex items-center justify-center text-cyan font-mono font-bold text-sm shrink-0">
                {String(i + 1).padStart(2, "0")}
              </div>
              <span className="text-slate-light text-sm font-medium">{cert}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
