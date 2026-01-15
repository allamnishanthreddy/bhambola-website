import { Gamepad2, Facebook, Twitter, Instagram, Youtube, Smartphone, Download } from 'lucide-react';

interface FooterLinkProps {
  href: string;
  label: string;
}

const FooterLink: React.FC<FooterLinkProps> = ({ href, label }) => (
  <li>
    <a
      href={href}
      className="text-gray-400 hover:text-primary-red transition-colors duration-200 text-sm"
    >
      {label}
    </a>
  </li>
);

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-brand-black to-brand-dark pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Gamepad2 className="h-10 w-10 text-primary-red" />
              <span className="text-2xl font-display font-bold">
                <span className="text-primary-red">BHA</span>
                <span className="text-white">MBOLA</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm mb-6 max-w-sm">
              Bringing families, friends, and communities together through fun and engaging 
              gaming experiences. Join millions of players worldwide!
            </p>
            
            {/* App Download Buttons */}
            <div className="space-y-3">
              <button className="flex items-center space-x-3 bg-gray-800 hover:bg-gray-700 rounded-lg px-4 py-3 transition-colors w-full md:w-auto">
                <div className="flex items-center justify-center w-10 h-10 bg-white rounded-lg">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.807 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 9.49l-2.303 2.303-8.633-8.634a.996.996 0 00-.61-.92v-.04-.001a.99.99 0 00-.45.1z" />
                  </svg>
                </div>
                <div className="text-left">
                  <div className="text-xs text-gray-400">Download on the</div>
                  <div className="text-white font-semibold">App Store</div>
                </div>
              </button>
              <button className="flex items-center space-x-3 bg-gray-800 hover:bg-gray-700 rounded-lg px-4 py-3 transition-colors w-full md:w-auto">
                <div className="flex items-center justify-center w-10 h-10 bg-white rounded-lg">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.609 1.814L13.792 12l-10.183 10.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.807 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 9.49l-2.303 2.303-8.633-8.634a.996.996 0 00-.61-.92v-.04-.001a.99.99 0 00-.45.1z" />
                  </svg>
                </div>
                <div className="text-left">
                  <div className="text-xs text-gray-400">Get it on</div>
                  <div className="text-white font-semibold">Google Play</div>
                </div>
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-red transition-colors text-sm">
                  Game Rules
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-red transition-colors text-sm">
                  Community Events
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-red transition-colors text-sm">
                  Buy Merchandise
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-red transition-colors text-sm">
                  Online Forums
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-bold mb-4">Support</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-red transition-colors text-sm">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-red transition-colors text-sm">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-red transition-colors text-sm">
                  Report an Issue
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-red transition-colors text-sm">
                  Feedback
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-bold mb-4">Legal</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-red transition-colors text-sm">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-red transition-colors text-sm">
                  Legal Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-red transition-colors text-sm">
                  User Agreement
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-red transition-colors text-sm">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-red transition-colors text-sm">
                  About Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media & Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            {/* Social Links */}
            <div className="flex items-center space-x-4">
              <a
                href="#"
                className="p-2 rounded-full bg-gray-800 hover:bg-primary-red transition-colors group"
              >
                <Facebook className="h-5 w-5 text-gray-400 group-hover:text-white transition-colors" />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-gray-800 hover:bg-primary-red transition-colors group"
              >
                <Twitter className="h-5 w-5 text-gray-400 group-hover:text-white transition-colors" />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-gray-800 hover:bg-primary-red transition-colors group"
              >
                <Instagram className="h-5 w-5 text-gray-400 group-hover:text-white transition-colors" />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-gray-800 hover:bg-primary-red transition-colors group"
              >
                <Youtube className="h-5 w-5 text-gray-400 group-hover:text-white transition-colors" />
              </a>
            </div>

            {/* Copyright */}
            <p className="text-gray-500 text-sm text-center">
              © {currentYear} BHAMBOLA. All rights reserved.
            </p>
          </div>

          {/* Enterprise Caption */}
          <div className="mt-8 text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Gamepad2 className="h-6 w-6 text-primary-red" />
            </div>
            <p className="text-gray-500 text-sm">
              An Enterprise of <span className="text-accent-gold font-semibold">Einstein Brains Group</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

