import { skills } from "../data";

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="font-mono text-cyan text-sm mb-3">// technical skills</div>
        <h2 className="text-3xl md:text-4xl font-bold text-snow mb-12">
          The Stack
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Object.entries(skills).map(([category, { icon, items }]) => (
            <div
              key={category}
              className="card-hover bg-navy-card border border-white/5 hover:border-cyan/20 rounded-xl p-5"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-cyan text-lg w-7 text-center">{icon}</span>
                <h3 className="font-semibold text-snow text-sm tracking-wide">{category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map(item => (
                  <span
                    key={item}
                    className="text-xs font-mono px-2 py-1 rounded-md bg-navy text-slate-light border border-white/5 hover:border-cyan/30 hover:text-cyan transition-colors cursor-default"
                  >
                    {item}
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
