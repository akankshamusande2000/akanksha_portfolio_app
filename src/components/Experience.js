import React, { useState } from 'react';
import { portfolioData } from '../portfolio-data';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';

const Experience = () => {
  const { experience } = portfolioData;
  const [expandedProject, setExpandedProject] = useState(0);

  return (
    <section id="experience" className="py-20 px-6 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 gradient-text text-center">
          Professional Experience
        </h2>

        <div className="space-y-8">
          {experience.map((job, jobIdx) => (
            <div key={jobIdx} className="glass-effect rounded-xl overflow-hidden">
              {/* Job Header */}
              <div className="p-8 border-b border-slate-700/30">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-2xl font-bold text-blue-400">{job.position}</h3>
                    <p className="text-slate-400">{job.company}</p>
                  </div>
                  <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm border border-green-500/30">
                    {job.current ? 'Current' : 'Past'}
                  </span>
                </div>
                <p className="text-slate-300">
                  {job.duration} • {job.location}
                </p>
              </div>

              {/* Projects */}
              <div className="divide-y divide-slate-700/30">
                {job.projects.map((project, projIdx) => (
                  <div key={projIdx} className="p-8">
                    <button
                      onClick={() =>
                        setExpandedProject(expandedProject === `${jobIdx}-${projIdx}` ? null : `${jobIdx}-${projIdx}`)
                      }
                      className="w-full flex justify-between items-center mb-4"
                    >
                      <div className="text-left">
                        <h4 className="text-xl font-bold text-slate-100">{project.name}</h4>
                        <p className="text-slate-400 text-sm">{project.duration}</p>
                      </div>
                      <div className="text-blue-400">
                        {expandedProject === `${jobIdx}-${projIdx}` ? <FiChevronUp size={24} /> : <FiChevronDown size={24} />}
                      </div>
                    </button>

                    {/* Project Description */}
                    <p className="text-slate-300 mb-4">{project.description}</p>

                    {/* Expanded Content */}
                    {expandedProject === `${jobIdx}-${projIdx}` && (
                      <div className="mt-6 pt-6 border-t border-slate-700/30 space-y-4">
                        <div>
                          <h5 className="font-bold text-slate-200 mb-3">Key Achievements:</h5>
                          <ul className="space-y-2">
                            {project.achievements.map((achievement, achIdx) => (
                              <li
                                key={achIdx}
                                className="text-slate-300 flex items-start gap-3"
                              >
                                <span className="text-blue-400 mt-1">✓</span>
                                <span>{achievement}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Tech Stack */}
                        <div>
                          <h5 className="font-bold text-slate-200 mb-3">Technologies Used:</h5>
                          <div className="flex flex-wrap gap-2">
                            {project.tech.map((tech, techIdx) => (
                              <span
                                key={techIdx}
                                className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm border border-purple-500/30"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Timeline Indicator */}
        <div className="mt-12 text-center">
          <p className="text-slate-400">
            3+ years of hands-on experience in AI/ML engineering and full-stack development
          </p>
        </div>
      </div>
    </section>
  );
};

export default Experience;
