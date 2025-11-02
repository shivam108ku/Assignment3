import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-slate-100 to-blue-100 min-h-screen flex items-center py-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
          
          {/* Left Content */}
          <div className="space-y-8">
            {/* Heading */}
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="text-gray-900">Securing</span>
                <br />
                <span className="text-gray-900">Businesses.</span>
                <br />
                <span className="bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent">
                  Empowering Teams.
                </span>
              </h1>
            </div>

            {/* Description */}
            <p className="text-gray-700 text-lg leading-relaxed max-w-lg">
              At Security Council, we specialize in safeguarding your digital assets. Schedule a free consultation today to discover how our tailored services can protect your organization.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <Link 
                to="/contact" 
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2 shadow-lg"
              >
                Book a Free Consultation
                <ArrowRight size={18} />
              </Link>
              <Link 
                to="/blogs" 
                className="px-8 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-blue-600 hover:text-blue-600 transition-all duration-300"
              >
                Learn more
              </Link>
            </div>

            {/* Subtext */}
            <p className="text-gray-600 text-sm font-medium">
              Used by the world's leading companies
            </p>
          </div>

          {/* Right - 3D Illustration */}
          <div className="flex justify-center items-center">
            <div className="relative w-full max-w-md">
              {/* 3D Security Illustration */}
              <div className="relative">
                {/* Background Blur Circle */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-300 to-blue-200 rounded-3xl blur-2xl opacity-50 transform scale-110"></div>
                
                {/* Main Illustration Container */}
                <div className="relative bg-gradient-to-br from-blue-200 via-blue-100 to-cyan-100 rounded-3xl p-12 aspect-square flex items-center justify-center shadow-2xl transform hover:scale-105 transition-transform duration-300">
                  
                  {/* Lock Icon Illustration */}
                  <div className="relative">
                    {/* Decorative elements */}
                    <div className="absolute top-8 left-8 text-6xl opacity-30 animate-pulse">🔑</div>
                    <div className="absolute bottom-12 right-12 text-5xl opacity-40 animate-bounce">☁️</div>
                    <div className="absolute top-1/2 right-8 text-4xl opacity-35">📋</div>
                    
                    {/* Central Lock */}
                    <div className="flex flex-col items-center justify-center">
                      <div className="text-9xl mb-4 drop-shadow-lg animate-bounce" style={{animationDelay: '0.2s'}}>
                        🔒
                      </div>
                      <div className="text-6xl opacity-60">🛡️</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Companies Section */}
        <div className="mt-16 pt-12 border-t border-gray-300">
          <div className="flex flex-wrap gap-8 items-center justify-center opacity-60">
            {['Webflow', 'Relume', 'Webflow', 'Relume', 'Webflow', 'Relume', 'Webflow'].map((company, i) => (
              <div key={i} className="text-gray-700 font-semibold text-lg hover:opacity-100 transition-opacity cursor-pointer">
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
