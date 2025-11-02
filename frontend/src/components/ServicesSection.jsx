import { Link } from 'react-router-dom';

export default function ServicesSection() {
  const services = [
    {
      id: 1,
      slug: 'web-application-security',
      title: 'Web Application Security Audits',
      description: 'Identify and mitigate vulnerabilities in your web applications.',
      icon: '🛡️'
    },
    {
      id: 2,
      slug: 'cloud-security',
      title: 'Cloud Security Assessments',
      description: 'Ensure your cloud infrastructure is secure and compliant.',
      icon: '☁️'
    },
    {
      id: 3,
      slug: 'pci-dss-gap',
      title: 'PCI DSS Gap Assessments',
      description: 'Achieve PCI compliance with our expert guidance.',
      icon: '📋'
    },
    {
      id: 4,
      slug: 'awareness-training',
      title: 'Awareness Training',
      description: 'Train your team to detect phishing, breaches, and social engineering.',
      icon: '📚'
    }
  ];

  return (
    <section className="bg-white py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gray-600 text-sm font-semibold uppercase tracking-wide mb-4">
            Services
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-blue-600 mb-8 max-w-3xl mx-auto">
            Comprehensive Cybersecurity Solutions for Your Business
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto">
            At Security Council, we provide a suite of cybersecurity services tailored to protect your enterprise. Our expert team conducts thorough assessments and audits to identify vulnerabilities and ensure compliance. Trust us to safeguard your digital assets with our cutting-edge solutions.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white p-8 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 group cursor-pointer"
            >
              {/* Icon */}
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Learn More Link - CLICKABLE */}
              <Link
                to={`/service/${service.slug}`}
                className="inline-block text-blue-600 font-semibold text-sm border border-blue-300 px-4 py-2 rounded hover:bg-blue-50 transition-colors duration-300"
              >
                Learn More
              </Link>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-12 text-center border border-blue-200">
          <p className="text-gray-700 text-lg mb-6">
            Ready to strengthen your security posture?
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors duration-300"
          >
            Book a Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
