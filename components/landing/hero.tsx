import Link from 'next/link'

export default function Hero() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: headline + CTA */}
          <div>
            <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-6 tracking-wide uppercase">
              Now in public beta
            </span>
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Build AI agents{' '}
              <span className="text-blue-600">10× faster</span>
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed mb-8 max-w-lg">
              The fastest way to design, deploy, and scale intelligent agents. No boilerplate, no infrastructure headaches — just ship.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/signup"
                className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold text-center hover:bg-blue-700 transition shadow-sm"
              >
                Start for free
              </Link>
              <Link
                href="#features"
                className="border border-gray-200 text-gray-700 px-6 py-3 rounded-xl font-semibold text-center hover:bg-gray-50 transition"
              >
                See how it works →
              </Link>
            </div>
            <p className="text-sm text-gray-400 mt-4">No credit card required · Free plan available</p>
          </div>

          {/* Right: graphic */}
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-8 aspect-video flex items-center justify-center">
              <div className="w-full max-w-sm space-y-3">
                {[
                  { label: 'Agent initialized', color: 'bg-green-400' },
                  { label: 'Tools loaded (4)', color: 'bg-blue-400' },
                  { label: 'Memory connected', color: 'bg-purple-400' },
                  { label: 'Ready to deploy', color: 'bg-orange-400' },
                ].map((step, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white rounded-lg px-4 py-2.5 shadow-sm">
                    <div className={`w-2 h-2 rounded-full ${step.color}`} />
                    <span className="text-sm text-gray-700 font-medium">{step.label}</span>
                    <svg className="w-4 h-4 text-green-500 ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                ))}
              </div>
            </div>
            {/* Decorative blobs */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-200 rounded-full opacity-40 blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-indigo-200 rounded-full opacity-40 blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
