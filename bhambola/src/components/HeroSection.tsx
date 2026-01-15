import { ArrowRight, Download, Smartphone, Monitor, Users } from 'lucide-react';

const HeroSection: React.FC = () => {
  const scrollToTarget = () => {
    const targetElement = document.getElementById('target-audience');
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-dark via-brand-black to-brand-dark">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-red/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-gold/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        </div>
        
        {/* Animated grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(229,57,53,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(229,57,53,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      {/* Floating People Illustration */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:block animate-float" style={{ animationDelay: '1s' }}>
        <svg width="500" height="600" viewBox="0 0 500 600" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Group of friends illustration */}
          <circle cx="250" cy="100" r="40" fill="#E53935" opacity="0.8" />
          <circle cx="180" cy="150" r="35" fill="#FFD700" opacity="0.8" />
          <circle cx="320" cy="150" r="35" fill="#FF6F61" opacity="0.8" />
          <circle cx="120" cy="250" r="40" fill="#FFD700" opacity="0.7" />
          <circle cx="380" cy="250" r="40" fill="#E53935" opacity="0.7" />
          <circle cx="200" cy="350" r="45" fill="#FF6F61" opacity="0.8" />
          <circle cx="300" cy="350" r="45" fill="#E53935" opacity="0.8" />
          <circle cx="250" cy="480" r="50" fill="#FFD700" opacity="0.6" />
          
          {/* Connecting lines */}
          <line x1="250" y1="140" x2="180" y2="185" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
          <line x1="250" y1="140" x2="320" y2="185" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
          <line x1="180" y1="185" x2="120" y2="290" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
          <line x1="320" y1="185" x2="380" y2="290" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
          <line x1="120" y1="290" x2="200" y2="395" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
          <line x1="380" y1="290" x2="300" y2="395" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
          <line x1="200" y1="395" x2="250" y2="530" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
          <line x1="300" y1="395" x2="250" y2="530" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-primary-red/20 border border-primary-red/30 rounded-full px-6 py-2 mb-8 animate-fade-in-up">
            <span className="w-2 h-2 bg-accent-gold rounded-full animate-pulse" />
            <span className="text-primary-red font-medium">🎉 #1 Community Gaming App</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <span className="text-white">Play Together,</span>
            <br />
            <span className="gradient-text">Win Together! 🎊</span>
          </h1>

          {/* Sub-caption */}
          <p className="text-xl sm:text-2xl text-gray-400 mb-8 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            "It's Simple & Fun! Connect with your family, friends & neighbours"
          </p>

          {/* Platform Icons */}
          <div className="flex items-center justify-center space-x-8 mb-10 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center space-x-2 text-gray-400">
              <Smartphone className="h-6 w-6" />
              <span className="font-medium">Android</span>
            </div>
            <div className="w-px h-8 bg-gray-700" />
            <div className="flex items-center space-x-2 text-gray-400">
              <Monitor className="h-6 w-6" />
              <span className="font-medium">iOS</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-16 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <button 
              onClick={scrollToTarget}
              className="btn-primary flex items-center space-x-2 group"
            >
              <span>JOIN GAME</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="btn-secondary flex items-center space-x-2">
              <Download className="h-5 w-5" />
              <span>DOWNLOAD APP</span>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-red">1M+</div>
              <div className="text-gray-500 text-sm">Downloads</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent-gold">50K+</div>
              <div className="text-gray-500 text-sm">Active Players</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-red">4.9★</div>
              <div className="text-gray-500 text-sm">App Rating</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-dark to-transparent" />
    </section>
  );
};

export default HeroSection;

