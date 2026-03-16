import React from 'react';
import { portfolioData } from '../portfolio-data';

const Skills = () => {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-20 px-6 bg-slate-800">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 gradient-text text-center">
          Technical Skills
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {Object.entries(skills).map(([category, skillList]) => (
            <div
              key={category}
              className="glass-effect p-8 rounded-xl hover-scale transition-all"
            >
              <h3 className="text-xl font-bold mb-4 text-blue-400 flex items-center gap-2">
                <span className="text-2xl">⚙️</span>
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skillList.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-slate-200 rounded-lg text-sm border border-blue-500/30 hover:border-blue-500 transition-colors duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Skill Highlights */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="glass-effect p-6 rounded-xl text-center">
            <div className="text-4xl mb-3">🤖</div>
            <h4 className="text-lg font-bold text-blue-400 mb-2">AI/ML Expertise</h4>
            <p className="text-slate-300 text-sm">LLMs, LangChain, Vertex AI, RAG systems, and advanced ML algorithms</p>
          </div>
          <div className="glass-effect p-6 rounded-xl text-center">
            <div className="text-4xl mb-3">🚀</div>
            <h4 className="text-lg font-bold text-blue-400 mb-2">Backend Development</h4>
            <p className="text-slate-300 text-sm">FastAPI, Django, microservices, REST APIs, and scalable architectures</p>
          </div>
          <div className="glass-effect p-6 rounded-xl text-center">
            <div className="text-4xl mb-3">☁️</div>
            <h4 className="text-lg font-bold text-blue-400 mb-2">Cloud & DevOps</h4>
            <p className="text-slate-300 text-sm">GCP, Docker, Cloud Run, CI/CD pipelines, and infrastructure automation</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
