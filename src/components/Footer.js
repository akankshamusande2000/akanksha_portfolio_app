import React from 'react';
import { FiLinkedin, FiMail } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-700/30 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold gradient-text mb-3">Akanksha Musande</h3>
            <p className="text-slate-400">
              AI/ML Engineer | Full Stack Developer | Problem Solver
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-slate-200 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#hero" className="hover:text-blue-400 transition-colors">Home</a></li>
              <li><a href="#experience" className="hover:text-blue-400 transition-colors">Experience</a></li>
              <li><a href="#skills" className="hover:text-blue-400 transition-colors">Skills</a></li>
              <li><a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-lg font-semibold text-slate-200 mb-4">Connect</h4>
            <div className="flex gap-4">
              <a
                href="https://linkedin.com/in/akanksha-musande-2702811b6"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-800 hover:bg-blue-600 rounded-lg transition-colors duration-300"
              >
                <FiLinkedin className="text-xl" />
              </a>
              <a
                href="mailto:akankshamusande00@gmail.com"
                className="p-2 bg-slate-800 hover:bg-blue-600 rounded-lg transition-colors duration-300"
              >
                <FiMail className="text-xl" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700/30 pt-8">
          <p className="text-center text-slate-500">
            Made with ❤️ by Akanksha Musande
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
