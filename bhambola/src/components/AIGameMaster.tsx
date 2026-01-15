import { Bot, Shield, Clock, Eye, Zap, ChevronRight } from 'lucide-react';

const AIGameMaster: React.FC = () => {
  const features = [
    {
      icon: Shield,
      title: 'Fair Play Guarantee',
      description: 'AI ensures 100% fair gameplay with randomized card distribution and transparent rules enforcement.',
    },
    {
      icon: Clock,
      title: 'Auto-Play Feature',
      description: 'When a player is inactive, the AI seamlessly takes over to keep the game flowing smoothly.',
    },
    {
      icon: Eye,
      title: 'Transparent Actions',
      description: 'Every AI decision is logged and visible. No hidden moves or secret algorithms.',
    },
    {
      icon: Zap,
      title: 'Smart Assistance',
      description: 'AI suggests optimal moves while respecting player autonomy and game strategy.',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-brand-dark to-brand-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-red rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-gold rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-accent-gold/20 border border-accent-gold/30 rounded-full px-6 py-2 mb-6">
            <Bot className="h-5 w-5 text-accent-gold" />
            <span className="text-accent-gold font-semibold">Smart Gaming</span>
          </div>
          <h2 className="section-title">
            <span className="text-white">AI Bot</span>{' '}
            <span className="gradient-text">Game Master</span>
          </h2>
          <p className="section-subtitle">
            Experience intelligent gameplay with our advanced AI system designed to enhance your gaming experience.
          </p>
        </div>

        {/* Main Feature Card */}
        <div className="glass-card p-8 md:p-12 mb-16 relative overflow-hidden">
          {/* Animated border */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary-red via-accent-gold to-primary-red opacity-20 animate-pulse-slow" />
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - AI Bot Illustration */}
            <div className="relative">
              <div className="relative mx-auto w-64 h-64">
                {/* Outer glow */}
                <div className="absolute inset-0 bg-primary-red/20 rounded-full blur-2xl animate-pulse-slow" />
                
                {/* Bot icon circle */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full border-2 border-primary-red/50 flex items-center justify-center">
                  <Bot className="h-32 w-32 text-primary-red animate-bounce-slow" />
                </div>
                
                {/* Decorative rings */}
                <div className="absolute -inset-4 border-2 border-accent-gold/30 rounded-full animate-ping" style={{ animationDuration: '3s' }} />
                <div className="absolute -inset-8 border-2 border-primary-red/20 rounded-full animate-ping" style={{ animationDuration: '4s' }} />
              </div>
              
              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-accent-gold text-brand-black px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                🤖 AI Powered
              </div>
              <div className="absolute -bottom-4 -left-4 bg-primary-red text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                ⚡ Lightning Fast
              </div>
            </div>

            {/* Right - Content */}
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
                Your Intelligent Gaming Companion
              </h3>
              <p className="text-gray-400 text-lg mb-8">
                Our sophisticated AI system ensures every game is fair, fun, and engaging. 
                Whether you need a practice partner or automatic play assistance, BHAMBOLA's 
                AI Game Master has got you covered!
              </p>
              
              <button className="btn-primary flex items-center space-x-2 group">
                <span>Learn more about AI Game Support</span>
                <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex p-3 rounded-xl bg-primary-red/20 mb-4 group-hover:bg-primary-red/30 transition-colors">
                <feature.icon className="h-6 w-6 text-primary-red" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">{feature.title}</h4>
              <p className="text-gray-400 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AIGameMaster;

