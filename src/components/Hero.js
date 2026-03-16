import React from 'react';
import { portfolioData } from '../portfolio-data';
import { FiMail, FiPhone, FiLinkedin, FiDownload, FiArrowDown } from 'react-icons/fi';

const Hero = () => {
  const { personal } = portfolioData;

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/Akanksha_Musande_Resume.pdf';
    link.download = 'Akanksha_Musande_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center pt-32 px-6 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 grid md:grid-cols-2 gap-16 items-center min-h-[600px]">
          {/* Left: Text Content */}
          <div className="flex flex-col justify-center">
            <div className="mb-6">
              <p className="text-blue-400 font-semibold text-lg mb-3 flex items-center gap-2">
                <span className="w-8 h-1 bg-gradient-to-r from-blue-400 to-transparent"></span>
                AI/ML Engineer
              </p>
              <h1 className="text-6xl md:text-7xl font-black mb-4 leading-tight">
                <span className="gradient-text">{personal.name}</span>
              </h1>
              <p className="text-2xl md:text-3xl text-slate-300 font-semibold mb-6">
                {personal.title}
              </p>
            </div>

            <p className="text-lg text-slate-400 mb-10 leading-relaxed max-w-xl">
              {personal.bio}
            </p>

            {/* Contact Links */}
            <div className="flex flex-wrap gap-3 mb-10">
              <a
                href={`mailto:${personal.email}`}
                className="group flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl transition-all duration-300 font-medium hover:shadow-xl hover:shadow-blue-500/30 active:scale-95"
              >
                <FiMail size={20} /> Email
              </a>
              <a
                href={`tel:${personal.phone}`}
                className="group flex items-center gap-2 px-6 py-3 border-2 border-blue-500 text-blue-400 hover:bg-blue-500/10 rounded-xl transition-all duration-300 font-medium"
              >
                <FiPhone size={20} /> Call
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 px-6 py-3 border-2 border-slate-600 text-slate-300 hover:border-blue-500 hover:text-blue-400 rounded-xl transition-all duration-300 font-medium"
              >
                <FiLinkedin size={20} /> LinkedIn
              </a>
              <button
                onClick={handleDownloadResume}
                className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-xl transition-all duration-300 font-medium hover:shadow-xl hover:shadow-purple-500/30 active:scale-95"
              >
                <FiDownload size={20} /> Resume
              </button>
            </div>

            {/* Location */}
            <p className="text-slate-500 text-base font-medium">📍 {personal.location}</p>
          </div>

          {/* Right: Profile Image - Professional Styling */}
          <div className="flex justify-center items-center h-full">
            <div className="relative w-full max-w-sm aspect-square">
              {/* Main Image Container */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden">
                {/* Glowing Border Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/50 via-purple-500/30 to-transparent rounded-3xl"></div>
                
                {/* Professional Frame */}
                <div className="relative w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 border-4 border-slate-700/50 rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="/profile.jpg"
                    alt="Akanksha Musande - AI/ML Engineer"
                    className="w-full h-full object-cover object-center"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.innerHTML = `
                        <div class="w-full h-full bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center relative">
                          <div class="text-center z-10">
                            <div style="font-size: 5rem; margin-bottom: 1rem;">👩‍💻</div>
                            <p class="text-white font-bold text-xl">Akanksha Musande</p>
                            <p class="text-blue-100 text-sm mt-2">AI/ML Engineer</p>
                          </div>
                          <div style="position: absolute; inset: 0; background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(168, 85, 247, 0.1));"></div>
                        </div>
                      `;
                    }}
                  />
                  
                  {/* Overlay Gradient for Professional Look */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent"></div>
                  
                  {/* Corner Accent */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-500/20 to-transparent rounded-bl-full"></div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl"></div>
                <div className="absolute -top-8 -left-8 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="relative z-10 mt-20 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-2xl">
          <div className="group glass-effect backdrop-blur-sm p-6 rounded-2xl border border-blue-500/20 hover:border-blue-500/50 transition-all hover:bg-blue-500/5 cursor-default">
            <p className="text-4xl font-black text-blue-400 mb-2">3+</p>
            <p className="text-slate-400 text-sm font-medium">Years Experience</p>
          </div>
          <div className="group glass-effect backdrop-blur-sm p-6 rounded-2xl border border-purple-500/20 hover:border-purple-500/50 transition-all hover:bg-purple-500/5 cursor-default">
            <p className="text-4xl font-black text-purple-400 mb-2">100%</p>
            <p className="text-slate-400 text-sm font-medium">Dedicated</p>
          </div>
          <div className="md:col-span-1 col-span-2 group glass-effect backdrop-blur-sm p-6 rounded-2xl border border-cyan-500/20 hover:border-cyan-500/50 transition-all hover:bg-cyan-500/5 cursor-default">
            <p className="text-4xl font-black text-cyan-400 mb-2">8+</p>
            <p className="text-slate-400 text-sm font-medium">Tech Stack</p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 animate-bounce">
          <p className="text-sm font-medium">Scroll to explore</p>
          <FiArrowDown size={20} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
