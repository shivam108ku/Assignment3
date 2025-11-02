export default function FeaturesSection() {
  const features = [
    {
      icon: '🔒',
      title: 'Advanced Security',
      description: 'State-of-the-art security protocols and encryption'
    },
    {
      icon: '⚡',
      title: 'Fast Response',
      description: '24/7 monitoring and rapid incident response'
    },
    {
      icon: '📊',
      title: 'Detailed Reports',
      description: 'Comprehensive security audit reports'
    },
    {
      icon: '👥',
      title: 'Expert Team',
      description: 'Industry-leading security professionals'
    }
  ];

  return (
    <section className="section bg-white">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
          Why Choose Us
        </h2>
        <div className="grid md:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
