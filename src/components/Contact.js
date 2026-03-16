import React, { useState } from 'react';
import { portfolioData } from '../portfolio-data';
import { FiMail, FiPhone, FiLinkedin, FiMapPin } from 'react-icons/fi';

const Contact = () => {
  const { personal } = portfolioData;
  const [formStatus, setFormStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('success');
    setTimeout(() => setFormStatus('idle'), 3000);
  };

  return (
    <section id="contact" className="py-20 px-6 bg-slate-900">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 gradient-text text-center">
          Get In Touch
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact Information */}
          <div className="space-y-6">
            <div className="glass-effect p-6 rounded-xl flex items-center gap-4 hover-scale transition-all">
              <FiMail className="text-blue-400 text-2xl" />
              <div>
                <p className="text-slate-400 text-sm">Email</p>
                <a
                  href={`mailto:${personal.email}`}
                  className="text-slate-100 hover:text-blue-400 transition-colors"
                >
                  {personal.email}
                </a>
              </div>
            </div>

            <div className="glass-effect p-6 rounded-xl flex items-center gap-4 hover-scale transition-all">
              <FiPhone className="text-blue-400 text-2xl" />
              <div>
                <p className="text-slate-400 text-sm">Phone</p>
                <a
                  href={`tel:${personal.phone}`}
                  className="text-slate-100 hover:text-blue-400 transition-colors"
                >
                  {personal.phone}
                </a>
              </div>
            </div>

            <div className="glass-effect p-6 rounded-xl flex items-center gap-4 hover-scale transition-all">
              <FiMapPin className="text-blue-400 text-2xl" />
              <div>
                <p className="text-slate-400 text-sm">Location</p>
                <p className="text-slate-100">{personal.location}</p>
              </div>
            </div>

            <div className="glass-effect p-6 rounded-xl flex items-center gap-4 hover-scale transition-all">
              <FiLinkedin className="text-blue-400 text-2xl" />
              <div>
                <p className="text-slate-400 text-sm">LinkedIn</p>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-100 hover:text-blue-400 transition-colors"
                >
                  View Profile
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-effect p-8 rounded-xl">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-slate-300 font-medium mb-2">Name</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:border-blue-500 focus:outline-none text-slate-100 placeholder-slate-500"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-2">Email</label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:border-blue-500 focus:outline-none text-slate-100 placeholder-slate-500"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-2">Subject</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:border-blue-500 focus:outline-none text-slate-100 placeholder-slate-500"
                  placeholder="Message subject"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-2">Message</label>
                <textarea
                  required
                  rows="4"
                  className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:border-blue-500 focus:outline-none text-slate-100 placeholder-slate-500"
                  placeholder="Your message..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
              >
                {formStatus === 'success' ? '✓ Message Sent!' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
