const features = [
  {
    icon: '⚡',
    title: 'Lightning Fast Setup',
    description: 'Go from zero to a working agent in minutes. Our CLI scaffolds everything you need automatically.',
  },
  {
    icon: '🧠',
    title: 'Built-in Memory',
    description: 'Agents remember context across sessions with short-term, long-term, and episodic memory layers.',
  },
  {
    icon: '🔧',
    title: 'Extensible Tools',
    description: 'Connect any API, database, or service as a tool. Browser, code execution, and file I/O included.',
  },
  {
    icon: '🔒',
    title: 'Enterprise Security',
    description: 'SOC 2 Type II compliant. End-to-end encryption, RBAC, and full audit logs out of the box.',
  },
  {
    icon: '📈',
    title: 'Auto-scaling',
    description: 'Serverless by default. Scale to zero or to millions of concurrent agents without configuration.',
  },
  {
    icon: '🌐',
    title: 'Multi-model Support',
    description: 'Switch between Claude, GPT-4, Gemini, or your own fine-tuned model with a single line change.',
  },
]

export default function Features() {
  return (
    <section id="features" className="bg-gray-50 py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Everything you need to ship agents
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            A complete platform for building, deploying, and monitoring AI agents at any scale.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-blue-100 hover:shadow-md transition"
            >
              <div className="text-3xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
