const STEPS = [
  {
    step: '01',
    title: '15-Min Free Discovery & Audit',
    description:
      'We listen to your family goals, review existing LIC, endowment, term, or health policies, and spot hidden gaps or overlaps.',
  },
  {
    step: '02',
    title: 'Clear, Jargon-Free Action Plan',
    description:
      'You receive a simple written summary: how much cover you actually need, which old policies to keep or pause, and an income-aligned SIP split.',
  },
  {
    step: '03',
    title: 'Paperless Setup & Ongoing Support',
    description:
      'Quick digital KYC onboarding from home, followed by proactive annual checkups, market-dip handholding, and family claim assistance.',
  },
];

export function ProcessSection() {
  return (
    <section id="how-it-works" className="py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#D97706]">Simple 3-Step Process</p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#18181B] tracking-tight">
            How working with us{' '}
            <em className="italic font-medium text-[#2D246B]">actually works</em>
          </h2>
          <p className="mt-3 text-base text-[#52525B] leading-relaxed">
            No marathon sales pitches or confusing product brochures—just three calm, structured
            conversations.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-white border border-[#E6E0D4] rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-[0_2px_10px_rgba(24,24,27,0.03)]"
            >
              <div>
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#FAF7F0] border border-[#E6E0D4] font-serif text-lg font-bold text-[#2D246B] tabular-nums">
                  {item.step}
                </span>
                <h3 className="mt-5 font-serif text-xl sm:text-2xl font-semibold text-[#18181B]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#52525B] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
