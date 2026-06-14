export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <div className="font-mono text-cyan text-sm mb-3">// about me</div>
            <h2 className="text-3xl md:text-4xl font-bold text-snow mb-6">
              Building at the intersection of<br />
              <span className="text-cyan">code</span>, <span className="text-violet-light">cloud</span>, and <span className="text-cyan">intelligence</span>
            </h2>
            <div className="space-y-4 text-slate-light leading-relaxed">
              <p>
                I'm a Computer Science Engineer from{" "}
                <span className="text-snow font-medium">Panimalar Institute of Technology</span>,
                Anna University — with a full-stack mindset and a cloud-first approach to engineering.
              </p>
              <p>
                At Tivona Global Technologies, I operate across multi-cloud environments,
                design containerized infrastructure, and automate workflows that scale.
                My work bridges traditional software development with modern cloud-native and AI paradigms.
              </p>
              <p>
                When I'm not deploying infrastructure, I'm training ML models, integrating LLMs,
                or building full-stack products from the ground up.
              </p>
            </div>
          </div>

          {/* Right: terminal card */}
          <div className="bg-navy-card rounded-xl border border-cyan/10 overflow-hidden animate-glow-pulse">
            {/* Terminal bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-navy border-b border-cyan/10">
              <span className="w-3 h-3 rounded-full bg-red-500/60" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <span className="w-3 h-3 rounded-full bg-green-500/60" />
              <span className="ml-2 font-mono text-xs text-slate">monish@portfolio ~ </span>
            </div>
            <div className="p-6 font-mono text-sm space-y-2">
              {[
                { key: "name", val: '"Monish Soorya"', color: "text-cyan" },
                { key: "role", val: '["Dev", "Cloud", "AI/ML"]', color: "text-violet-light" },
                { key: "location", val: '"Chennai, India"', color: "text-cyan" },
                { key: "company", val: '"Tivona Global Technologies"', color: "text-green-400" },
                { key: "education", val: '"Anna University"', color: "text-cyan" },
                { key: "clouds", val: '["AWS", "Azure", "GCP"]', color: "text-violet-light" },
                { key: "openToWork", val: 'true', color: "text-green-400" },
              ].map(({ key, val, color }) => (
                <div key={key} className="flex gap-2 flex-wrap">
                  <span className="text-slate">{key}:</span>
                  <span className={color}>{val},</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
