export default function Page() {
  const faqs = [
    {
      q: "How does the keyword competition score work?",
      a: "We analyze Etsy search results for each keyword, scoring competition based on listing count, average reviews, and top-seller dominance. Lower scores mean easier ranking opportunities."
    },
    {
      q: "Can I export my keyword research results?",
      a: "Yes. Every analysis can be exported as a CSV file, ready to plug into your Etsy listing optimization workflow or share with your team."
    },
    {
      q: "Is this tool safe to use with my Etsy shop?",
      a: "Absolutely. The analyzer reads public Etsy search data — no shop credentials required, no risk to your account."
    }
  ];

  return (
    <main className="max-w-3xl mx-auto px-4 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Etsy SEO Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Find Low-Competition Etsy Keywords That Actually Convert
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Stop guessing. Analyze Etsy search data to uncover profitable keywords your competitors are missing — with competition scores, search volume estimates, and conversion potential.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg px-8 py-4 rounded-xl transition-colors duration-200"
        >
          Start Finding Keywords — $17/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No Etsy credentials needed.</p>
      </section>

      {/* Feature highlights */}
      <section className="grid sm:grid-cols-3 gap-6 mb-20">
        {[
          { icon: "🔍", title: "Competition Scoring", desc: "Instant scores for any keyword based on real Etsy listing data." },
          { icon: "📈", title: "Profitability Metrics", desc: "See estimated search volume and conversion potential side by side." },
          { icon: "📤", title: "CSV Export", desc: "Download your ranked keyword lists and plug them into your workflow." }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-center">
            <div className="text-3xl mb-3">{f.icon}</div>
            <h3 className="text-white font-semibold mb-2">{f.title}</h3>
            <p className="text-sm text-[#8b949e]">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro Plan</p>
          <p className="text-5xl font-extrabold text-white mb-1">$17</p>
          <p className="text-[#8b949e] mb-6">/month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited keyword analyses",
              "Competition scores & search volume",
              "Conversion potential ratings",
              "CSV export",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-xl transition-colors duration-200"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{faq.q}</h3>
              <p className="text-sm text-[#8b949e]">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
