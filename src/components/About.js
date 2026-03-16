import React from 'react';
import { portfolioData } from '../portfolio-data';
import { FiAward, FiCode, FiTarget } from 'react-icons/fi';

const About = () => {
  const { personal, softSkills, languages, hobbies } = portfolioData;

  return (
    <section id="about" className="py-20 px-6 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 gradient-text text-center">
          About Me
        </h2>

        {/* Main About Section with Text */}
        <div className="grid md:grid-cols-1 gap-12 mb-12">
          {/* About Text */}
          <div className="space-y-6">
            <div className="glass-effect p-8 rounded-xl border border-blue-500/20">
              <h3 className="text-2xl font-bold mb-4 text-blue-400">Professional Journey</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                {personal.bio}
              </p>
              <p className="text-slate-300 leading-relaxed">
                With extensive experience in AI/ML engineering and full-stack development, I specialize
                in creating scalable, enterprise-grade solutions that leverage cutting-edge technologies
                like LLMs, Generative AI, and cloud platforms. My passion lies in solving complex problems
                through innovative approaches and continuous learning.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="glass-effect p-4 rounded-lg border border-blue-500/20 flex items-center gap-3">
                <FiAward className="text-blue-400 text-2xl" />
                <div>
                  <p className="text-xs text-slate-400">Experience</p>
                  <p className="text-lg font-bold text-slate-100">3+ Years</p>
                </div>
              </div>
              <div className="glass-effect p-4 rounded-lg border border-blue-500/20 flex items-center gap-3">
                <FiCode className="text-pink-400 text-2xl" />
                <div>
                  <p className="text-xs text-slate-400">Languages</p>
                  <p className="text-lg font-bold text-slate-100">8+ Techs</p>
                </div>
              </div>
              <div className="glass-effect p-4 rounded-lg border border-blue-500/20 flex items-center gap-3">
                <FiTarget className="text-green-400 text-2xl" />
                <div>
                  <p className="text-xs text-slate-400">Focus</p>
                  <p className="text-lg font-bold text-slate-100">AI/LLM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {/* Soft Skills */}
          <div className="glass-effect p-8 rounded-xl border border-blue-500/20">
            <h3 className="text-xl font-bold mb-4 text-blue-400 flex items-center gap-2">
              <span>⚡</span> Soft Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {softSkills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-3 py-2 bg-blue-500/20 text-blue-300 rounded-lg text-sm border border-blue-500/30 hover:bg-blue-500/30 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="glass-effect p-8 rounded-xl border border-purple-500/20">
            <h3 className="text-xl font-bold mb-4 text-purple-400 flex items-center gap-2">
              <span>🌍</span> Languages
            </h3>
            <div className="space-y-3">
              {languages.map((lang, idx) => (
                <div key={idx} className="flex items-center">
                  <span className="w-2 h-2 bg-purple-400 rounded-full mr-3"></span>
                  <p className="text-slate-300">{lang}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div className="glass-effect p-8 rounded-xl border border-pink-500/20">
            <h3 className="text-xl font-bold mb-4 text-pink-400 flex items-center gap-2">
              <span>🎯</span> Interests
            </h3>
            <div className="flex flex-wrap gap-2">
              {hobbies.map((hobby, idx) => (
                <span key={idx} className="px-3 py-2 bg-pink-500/20 text-pink-300 rounded-lg text-sm border border-pink-500/30">
                  {hobby}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
