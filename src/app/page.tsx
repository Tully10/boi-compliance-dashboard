export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="w-full max-w-4xl">
        {/* Hero */}
        <div className="text-center mb-12">
          <span className="inline-block bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full mb-4">
            FinCEN BOI Compliance
          </span>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Never Miss a BOI Filing Deadline
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Track Beneficial Ownership Information filings for all your
            entities in one place. Built for real estate investors and business
            owners managing multiple LLCs.
          </p>
          <div className="mt-8 flex gap-4 justify-center">
            <a
              href="#waitlist"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Join the Waitlist
            </a>
            <a
              href="#how-it-works"
              className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              How It Works
            </a>
          </div>
        </div>

        {/* Pain Point Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            {
              stat: "$500+",
              label: "Average penalty for missed BOI filing",
            },
            {
              stat: "32M+",
              label: "US businesses required to file",
            },
            {
              stat: "90 days",
              label: "To file for new entities formed in 2024+",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-white rounded-xl border border-gray-200 p-6 text-center shadow-sm"
            >
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {item.stat}
              </div>
              <div className="text-gray-600 text-sm">{item.label}</div>
            </div>
          ))}
        </div>

        {/* How It Works */}
        <div id="how-it-works" className="bg-white rounded-xl border border-gray-200 p-8 mb-12 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Add Your Entities",
                description:
                  "Import all your LLCs, corporations, and partnerships. We handle the deadline math automatically.",
              },
              {
                step: "2",
                title: "Track Deadlines",
                description:
                  "See at a glance which filings are due, overdue, or completed across every entity you manage.",
              },
              {
                step: "3",
                title: "Get Reminders",
                description:
                  "Receive email alerts before deadlines so you never face a FinCEN penalty again.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Waitlist CTA */}
        <div
          id="waitlist"
          className="bg-blue-600 rounded-xl p-8 text-center text-white"
        >
          <h2 className="text-2xl font-bold mb-2">Get Early Access</h2>
          <p className="text-blue-100 mb-6">
            Be the first to know when we launch. Early members get 3 months free.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            <button
              type="submit"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors whitespace-nowrap"
            >
              Notify Me
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
