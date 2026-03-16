import React from 'react';
import { portfolioData } from '../portfolio-data';

const Education = () => {
  const { education, certifications, achievements } = portfolioData;

  return (
    <section id="education" className="py-20 px-6 bg-slate-800">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 gradient-text text-center">
          Education & Achievements
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Education */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-6 text-blue-400">Academic Background</h3>
            <div className="space-y-4">
              {education.map((edu, idx) => (
                <div
                  key={idx}
                  className="glass-effect p-6 rounded-xl border-l-4 border-blue-500 hover-scale transition-all"
                >
                  <h4 className="text-xl font-bold text-slate-100 mb-2">{edu.degree}</h4>
                  <p className="text-blue-400 mb-1">{edu.institution}</p>
                  <div className="flex justify-between text-slate-400">
                    <span>{edu.year}</span>
                    <span>CGPA: {edu.cgpa}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <h3 className="text-2xl font-bold mt-10 mb-6 text-blue-400">Certifications</h3>
            <div className="space-y-3">
              {certifications.map((cert, idx) => (
                <div
                  key={idx}
                  className="glass-effect p-4 rounded-lg flex items-start gap-3"
                >
                  <span className="text-blue-400 mt-1">✓</span>
                  <span className="text-slate-300">{cert}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-blue-400">Achievements</h3>
            <div className="space-y-4">
              {achievements.map((achievement, idx) => (
                <div
                  key={idx}
                  className="glass-effect p-4 rounded-lg hover-scale transition-all"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">🏆</span>
                    <p className="text-slate-300 text-sm">{achievement}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
