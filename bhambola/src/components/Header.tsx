import { useState, useEffect } from 'react';
import { Menu, X, User, HelpCircle, Gamepad2 } from 'lucide-react';

interface HeaderProps {
  onRulesClick: () => void;
  onEventsClick: () => void;
  onMerchClick: () => void;
  onForumsClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onRulesClick, onEventsClick, onMerchClick, onForumsClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Game Rules', action: onRulesClick },
    { label: 'Community Events', action: onEventsClick },
    { label: 'Buy Merchandise', action: onMerchClick },
    { label: 'Online Forums', action: onForumsClick },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-dark/95 backdrop-blur-lg shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer group">
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Gamepad2 className="h-10 w-10 text-primary-red animate-pulse-slow" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent-gold rounded-full animate-pulse" />
              </div>
              <span className="text-2xl font-display font-bold">
                <span className="text-primary-red group-hover:text-accent-gold transition-colors duration-300">BHA</span>
                <span className="text-white group-hover:text-primary-red transition-colors duration-300">MBOLA</span>
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <button
                key={index}
                onClick={item.action}
                className="text-gray-300 hover:text-primary-red font-medium transition-colors duration-200 relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-red transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Right Icons */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="p-2 rounded-full hover:bg-white/10 transition-colors duration-200 group">
              <HelpCircle className="h-6 w-6 text-gray-300 group-hover:text-accent-gold transition-colors" />
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-200 group">
              <User className="h-5 w-5 text-gray-300 group-hover:text-primary-red transition-colors" />
              <span className="text-gray-300 group-hover:text-white font-medium">Sign Up</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6 text-white" />
            ) : (
              <Menu className="h-6 w-6 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-brand-dark/98 backdrop-blur-lg border-t border-gray-800 transition-all duration-300 ${
          isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
        }`}
      >
        <div className="px-4 py-4 space-y-2">
          {navItems.map((item, index) => (
            <button
              key={index}
              onClick={() => {
                item.action();
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left py-3 px-4 rounded-lg text-gray-300 hover:text-primary-red hover:bg-white/10 transition-all duration-200 font-medium"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-4 border-t border-gray-800 space-y-2">
            <button className="w-full flex items-center justify-center space-x-2 py-3 rounded-lg bg-white/10 hover:bg-white/20 transition-all">
              <HelpCircle className="h-5 w-5 text-gray-300" />
              <span className="text-gray-300">FAQs</span>
            </button>
            <button className="w-full flex items-center justify-center space-x-2 py-3 rounded-lg bg-primary-red hover:bg-primary-dark transition-all">
              <User className="h-5 w-5" />
              <span className="text-white font-medium">Sign Up / Login</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

