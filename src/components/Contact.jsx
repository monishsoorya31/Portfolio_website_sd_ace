export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="section-divider mb-16" />
        <div className="max-w-2xl mx-auto text-center">
          <div className="font-mono text-cyan text-sm mb-3">// let's connect</div>
          <h2 className="text-3xl md:text-4xl font-bold text-snow mb-5">
            Open to Opportunities
          </h2>
          <p className="text-slate-light leading-relaxed mb-10">
            Whether you're building something exciting, need cloud expertise, or want to
            collaborate on an AI project — I'd love to talk.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:sooryamonis@gmail.com"
              className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-navy bg-cyan hover:bg-cyan/90 transition-all duration-200 hover:shadow-lg hover:shadow-cyan/25"
            >
              <span>✉</span> Email Me
            </a>
            <a
              href="https://www.linkedin.com/in/monish-soorya-e-241200223/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-cyan border border-cyan/40 hover:border-cyan hover:bg-cyan/5 transition-all duration-200"
            >
              <span>in</span> LinkedIn
            </a>
            <a
              href="https://github.com/monishsoorya31"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-slate-light border border-white/10 hover:border-white/30 hover:text-snow transition-all duration-200"
            >
              <span>⌥</span> GitHub
            </a>
          </div>
        </div>

        <div className="mt-20 text-center text-slate text-sm font-mono">
          <span>© 2025 Monish Soorya — Built with React & Tailwind CSS</span>
        </div>
      </div>
    </section>
  );
}
