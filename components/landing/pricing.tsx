import Link from 'next/link'

const tiers = [
  {
    name: 'Free',
    price: '$0',
    period: '/month',
    description: 'Perfect for side projects and exploration.',
    cta: 'Get started',
    href: '/signup',
    highlighted: false,
    features: [
      '1 active agent',
      '1,000 runs/month',
      '10MB memory per agent',
      'Community support',
      'Public deployments',
    ],
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/month',
    description: 'For teams building production-grade agents.',
    cta: 'Start free trial',
    href: '/signup',
    highlighted: true,
    features: [
      'Unlimited agents',
      '100,000 runs/month',
      '1GB memory per agent',
      'Priority support',
      'Private deployments',
      'Custom tools & integrations',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'Dedicated infrastructure for large-scale deployments.',
    cta: 'Contact sales',
    href: '#',
    highlighted: false,
    features: [
      'Everything in Pro',
      'Unlimited runs',
      'Unlimited memory',
      'Dedicated SLA',
      'SSO & SAML',
      'On-premise option',
    ],
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Simple, transparent pricing</h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            Start for free. Scale as you grow. No hidden fees.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-2xl p-8 border ${
                tier.highlighted
                  ? 'bg-blue-600 border-blue-600 text-white shadow-2xl scale-105'
                  : 'bg-white border-gray-200'
              }`}
            >
              <h3 className={`text-lg font-semibold mb-1 ${tier.highlighted ? 'text-white' : 'text-gray-900'}`}>
                {tier.name}
              </h3>
              <p className={`text-sm mb-6 ${tier.highlighted ? 'text-blue-100' : 'text-gray-500'}`}>
                {tier.description}
              </p>
              <div className="flex items-end gap-1 mb-8">
                <span className={`text-4xl font-bold ${tier.highlighted ? 'text-white' : 'text-gray-900'}`}>
                  {tier.price}
                </span>
                <span className={`text-sm pb-1 ${tier.highlighted ? 'text-blue-200' : 'text-gray-400'}`}>
                  {tier.period}
                </span>
              </div>

              <ul className="space-y-3 mb-8">
                {tier.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2 text-sm">
                    <svg
                      className={`w-4 h-4 flex-shrink-0 ${tier.highlighted ? 'text-blue-200' : 'text-blue-500'}`}
                      fill="none" viewBox="0 0 24 24" stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className={tier.highlighted ? 'text-blue-50' : 'text-gray-600'}>{feat}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={tier.href}
                className={`block text-center py-3 rounded-xl font-semibold text-sm transition ${
                  tier.highlighted
                    ? 'bg-white text-blue-600 hover:bg-blue-50'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {tier.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
