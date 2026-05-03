export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Section 174 Compliance
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Maximize Software Dev<br />Tax Deductions Under{" "}
          <span className="text-[#58a6ff]">Section 174</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Automatically categorize R&amp;D expenses, track amortization schedules, and generate audit-ready tax reports — built for software company CFOs and tech-focused tax preparers.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
        >
          Start Free Trial — $199/mo
        </a>
        <p className="text-sm text-[#8b949e] mt-3">No credit card required for 14-day trial. Cancel anytime.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">
        {[
          { title: "Auto-Categorization", desc: "AI-powered engine maps expenses to qualifying R&D activities per IRS guidelines." },
          { title: "Amortization Tracker", desc: "Visualize 5-year domestic and 15-year foreign amortization schedules in real time." },
          { title: "Audit-Ready Reports", desc: "One-click PDF exports formatted for your CPA or IRS examination." }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">{f.title}</h3>
            <p className="text-[#8b949e] text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple, Transparent Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 max-w-md mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-sm mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$199</p>
          <p className="text-[#8b949e] mb-6">/month · billed monthly</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited expense imports",
              "Automated Section 174 categorization",
              "Domestic & foreign amortization schedules",
              "Audit-ready PDF & CSV exports",
              "Priority email support"
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5">✓</span>{item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: "What changed with Section 174?",
              a: "Starting in 2022, the Tax Cuts and Jobs Act eliminated immediate expensing of R&D costs. Software companies must now amortize domestic R&D over 5 years and foreign R&D over 15 years, significantly impacting cash flow and tax liability."
            },
            {
              q: "Which expenses qualify under Section 174?",
              a: "Qualifying expenses include employee wages for software development, contractor costs, cloud infrastructure directly tied to R&D, and certain overhead allocations. Our engine automatically flags and categorizes each transaction."
            },
            {
              q: "Is this a replacement for my CPA?",
              a: "No — Section 174 Tax Optimizer is a tool that organizes and documents your data so your CPA can work faster and more accurately. All reports are designed to integrate seamlessly into your existing tax workflow."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm border-t border-[#30363d] pt-8">
        &copy; {new Date().getFullYear()} Section 174 Tax Optimizer. All rights reserved.
      </footer>
    </main>
  );
}
