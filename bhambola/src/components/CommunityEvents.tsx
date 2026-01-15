import { Calendar, MapPin, Users, ArrowRight } from 'lucide-react';

interface EventCardProps {
  title: string;
  date: string;
  time: string;
  location: string;
  participants: number;
  image: string;
  category: string;
}

const EventCard: React.FC<EventCardProps> = ({
  title,
  date,
  time,
  location,
  participants,
  image,
  category,
}) => (
  <div className="card overflow-hidden group cursor-pointer">
    {/* Image */}
    <div className="relative h-48 -mx-6 -mt-6 mb-4 overflow-hidden">
      <div
        className="absolute inset-0 bg-gradient-to-br from-primary-red/40 to-accent-gold/40"
        style={{
          backgroundImage: `url(${image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent" />
      
      {/* Category Badge */}
      <div className="absolute top-4 left-4">
        <span className="bg-primary-red text-white px-3 py-1 rounded-full text-xs font-semibold">
          {category}
        </span>
      </div>

      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-primary-red/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <div className="bg-white/90 text-brand-dark px-6 py-3 rounded-full font-bold transform scale-0 group-hover:scale-100 transition-transform duration-300">
          Join Event →
        </div>
      </div>
    </div>

    {/* Content */}
    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary-red transition-colors">
      {title}
    </h3>

    {/* Meta Info */}
    <div className="space-y-2 text-sm text-gray-400">
      <div className="flex items-center space-x-2">
        <Calendar className="h-4 w-4 text-primary-red" />
        <span>{date} • {time}</span>
      </div>
      <div className="flex items-center space-x-2">
        <MapPin className="h-4 w-4 text-accent-gold" />
        <span>{location}</span>
      </div>
      <div className="flex items-center space-x-2">
        <Users className="h-4 w-4 text-green-400" />
        <span>{participants} participants</span>
      </div>
    </div>
  </div>
);

const CommunityEvents: React.FC = () => {
  const events = [
    {
      title: 'Diwali BHAMBOLA Championship',
      date: 'October 28, 2024',
      time: '7:00 PM IST',
      location: 'Online - All Platforms',
      participants: 2340,
      category: 'Tournament',
      image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200"><rect fill="%23E53935" width="400" height="200"/><text x="200" y="100" font-size="60" text-anchor="middle" fill="white">🎆</text></svg>',
    },
    {
      title: 'Weekend Family Fun Night',
      date: 'Every Saturday',
      time: '8:00 PM IST',
      location: 'Online - All Platforms',
      participants: 856,
      category: 'Casual',
      image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200"><rect fill="%23FFD700" width="400" height="200"/><text x="200" y="100" font-size="60" text-anchor="middle" fill="white">👨‍👩‍👧‍👦</text></svg>',
    },
    {
      title: 'Office League - Season 3',
      date: 'November 5, 2024',
      time: '6:00 PM IST',
      location: 'Corporate Teams',
      participants: 124,
      category: 'Corporate',
      image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200"><rect fill="%234287D4" width="400" height="200"/><text x="200" y="100" font-size="60" text-anchor="middle" fill="white">💼</text></svg>',
    },
    {
      title: 'Kitty Party Championship',
      date: 'November 10, 2024',
      time: '4:00 PM IST',
      location: 'Women\'s Community',
      participants: 312,
      category: 'Social',
      image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200"><rect fill="%23EC407A" width="400" height="200"/><text x="200" y="100" font-size="60" text-anchor="middle" fill="white">🎀</text></svg>',
    },
  ];

  return (
    <section id="community-events" className="py-20 bg-brand-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-red/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-gold/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary-red/20 border border-primary-red/30 rounded-full px-6 py-2 mb-6">
            <span className="text-2xl">🎉</span>
            <span className="text-primary-red font-semibold">Join the Fun</span>
          </div>
          <h2 className="section-title">
            Upcoming <span className="gradient-text">Community Connect</span> Events
          </h2>
          <p className="section-subtitle">
            This Month
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {events.map((event, index) => (
            <EventCard key={index} {...event} />
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center">
          <button className="btn-secondary flex items-center space-x-2 mx-auto group">
            <span>View All Events</span>
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: '500+', label: 'Events Hosted' },
            { value: '50K+', label: 'Total Participants' },
            { value: '98%', label: 'Satisfaction Rate' },
            { value: '25+', label: 'Cities Covered' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                {stat.value}
              </div>
              <div className="text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommunityEvents;

