import React from 'react';
import { Mail, Phone, MapPin, Instagram, Twitter, Linkedin, Zap } from 'lucide-react';

const Footer: React.FC = () => {
  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  return (
    <footer id="contact" className="bg-chinese-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-resolution-blue to-new-car rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold font-poppins bg-gradient-to-r from-resolution-blue to-new-car bg-clip-text text-transparent">
                Startathon
              </span>
            </div>
            <p className="text-lavender-gray">
              Where innovation meets execution. Join us for 36 hours of pure creative energy and build something extraordinary.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-lg flex items-center justify-center hover:bg-gradient-to-br hover:from-resolution-blue/20 hover:to-new-car/20 transition-all duration-300 hover:scale-110"
                  >
                    <Icon className="w-5 h-5 text-lavender-gray hover:text-white transition-colors duration-300" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white font-poppins mb-6">Get in Touch</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-resolution-blue/20 to-new-car/20 rounded-lg flex items-center justify-center">
                  <Mail className="w-4 h-4 text-resolution-blue" />
                </div>
                <span className="text-lavender-gray">startathon@college.edu</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-resolution-blue/20 to-new-car/20 rounded-lg flex items-center justify-center">
                  <Phone className="w-4 h-4 text-resolution-blue" />
                </div>
                <span className="text-lavender-gray">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-resolution-blue/20 to-new-car/20 rounded-lg flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-resolution-blue" />
                </div>
                <span className="text-lavender-gray">Innovation Center, Tech Campus</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white font-poppins mb-6">Quick Links</h3>
            <div className="space-y-2">
              {['Event Guidelines', 'Timeline', 'Sponsors', 'Registration', 'FAQ'].map((link, index) => (
                <a
                  key={index}
                  href="#"
                  className="block text-lavender-gray hover:text-white transition-colors duration-200 hover:translate-x-1 transform"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="text-center text-lavender-gray">
            <p>&copy; 2025 Startathon. All rights reserved. Built with passion for innovation.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;