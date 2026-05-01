import React from "react";
import { Link } from "react-router-dom";
import { MessageCircle, Mail, Instagram, Star } from "lucide-react";

const Footer = () => {
  const logoSrc = `${import.meta.env.BASE_URL}logo.png`;

  return (
    <footer className="relative bg-space-black border-t border-space-cyan/20 overflow-hidden">
      {/* Animated starfield background */}
      <div className="absolute inset-0 starfield opacity-30"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <img
                src={logoSrc}
                alt="ALU Astronomy Club logo"
                className="h-9 w-9 object-contain"
              />
              <span className="text-xl font-orbitron font-bold text-white">
                ALU Astronomy Club
              </span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Exploring beyond the horizon, inspiring the next generation of
              space explorers and astronomers at African Leadership University.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://wa.me/254705176741"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-space-cyan/10 hover:bg-space-cyan/20 text-space-cyan transition-all duration-300 hover:scale-110"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href="mailto:a.wambugu@alustudent.com"
                className="p-2 rounded-full bg-space-cyan/10 hover:bg-space-cyan/20 text-space-cyan transition-all duration-300 hover:scale-110"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com/astronomyclubalu"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-space-cyan/10 hover:bg-space-cyan/20 text-space-cyan transition-all duration-300 hover:scale-110"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-orbitron font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-gray-300 hover:text-space-cyan transition-colors duration-300"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/projects"
                  className="text-gray-300 hover:text-space-cyan transition-colors duration-300"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  to="/leadership"
                  className="text-gray-300 hover:text-space-cyan transition-colors duration-300"
                >
                  Leadership
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-orbitron font-semibold text-white mb-4">
              Contact
            </h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <MessageCircle className="h-4 w-4 text-space-cyan" />
                <a
                  href="https://wa.me/254705176741"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-space-cyan transition-colors duration-300"
                >
                  WhatsApp Chat
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-space-cyan" />
                <a
                  href="mailto:a.wambugu@alustudent.com"
                  className="text-gray-300 hover:text-space-cyan transition-colors duration-300"
                >
                  a.wambugu@alustudent.com
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Instagram className="h-4 w-4 text-space-cyan" />
                <a
                  href="https://instagram.com/astronomyclubalu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-space-cyan transition-colors duration-300"
                >
                  @astronomyclubalu
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-space-cyan/20">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2026 ALU Astronomy Club. All Rights Reserved.
            </p>
            <div className="flex items-center space-x-1 mt-4 md:mt-0">
              <span className="text-gray-400 text-sm">Made with</span>
              <Star className="h-4 w-4 text-space-cyan animate-pulse" />
              <span className="text-gray-400 text-sm">for the stars</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
