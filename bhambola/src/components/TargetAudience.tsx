import { Users, Briefcase, Home, Gift, Building2 } from 'lucide-react';

interface TargetAudienceProps {
  onTileClick: (tile: string) => void;
}

const TargetAudience: React.FC<TargetAudienceProps> = ({ onTileClick }) => {
  const tiles = [
    {
      id: 'kitty',
      title: 'Kitty Parties',
      icon: Gift,
      caption: 'Fun-filled game nights with your close circle',
      color: 'from-pink-500 to-rose-500',
    },
    {
      id: 'gathering',
      title: 'Get-togethers',
      icon: Users,
      caption: 'Entertain guests with exciting group activities',
      color: 'from-purple-500 to-violet-500',
    },
    {
      id: 'gated',
      title: 'Gated Communities',
      icon: Building2,
      caption: 'Connect with neighbours and build community',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      id: 'office',
      title: 'Office Colleagues',
      icon: Briefcase,
      caption: 'Team building and office party games',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      id: 'family',
      title: 'Family Events',
      icon: Home,
      caption: 'Quality time with family across generations',
      color: 'from-amber-500 to-orange-500',
    },
  ];

  return (
    <section id="target-audience" className="py-20 bg-brand-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary-red font-semibold text-sm uppercase tracking-wider">
            Perfect For Every Occasion
          </span>
          <h2 className="section-title mt-2">
            Who <span className="gradient-text">BHAMBOLA</span> Is For
          </h2>
          <p className="section-subtitle">
            Whether it's a casual hangout or a grand celebration, BHAMBOLA brings people together!
          </p>
        </div>

        {/* Tiles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {tiles.map((tile, index) => (
            <button
              key={tile.id}
              onClick={() => onTileClick(tile.title)}
              className="group relative overflow-hidden rounded-2xl p-6 card text-left h-full"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon Background */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${tile.color} opacity-10 rounded-bl-full transition-transform duration-300 group-hover:scale-150`} />
              
              {/* Icon */}
              <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${tile.color} mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <tile.icon className="h-8 w-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary-red transition-colors">
                {tile.title}
              </h3>
              <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors">
                {tile.caption}
              </p>

              {/* Hover Arrow */}
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                <div className="w-8 h-8 rounded-full bg-primary-red flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-400 mb-4">Ready to bring your community together?</p>
          <button className="btn-primary">
            Start Playing Today
          </button>
        </div>
      </div>
    </section>
  );
};

export default TargetAudience;

