import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Communities() {
  const communities = [
    {
      id: 'beverly-hills',
      name: 'Beverly Hills',
      image: 'https://picsum.photos/seed/beverlyhills/800/600',
      description: 'World-renowned luxury living, iconic shopping on Rodeo Drive, and sprawling estates.',
      propertiesCount: 42
    },
    {
      id: 'malibu',
      name: 'Malibu',
      image: 'https://picsum.photos/seed/malibu/800/600',
      description: 'Exclusive beachfront properties, stunning ocean views, and a relaxed coastal lifestyle.',
      propertiesCount: 28
    },
    {
      id: 'aspen',
      name: 'Aspen',
      image: 'https://picsum.photos/seed/aspen/800/600',
      description: 'Premier mountain resort town offering world-class skiing and luxury alpine estates.',
      propertiesCount: 15
    },
    {
      id: 'downtown-la',
      name: 'Downtown LA',
      image: 'https://picsum.photos/seed/dtla/800/600',
      description: 'Vibrant urban living, historic lofts, and modern high-rise luxury condominiums.',
      propertiesCount: 56
    }
  ];

  return (
    <div className="pt-24 pb-16 min-h-screen bg-paper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif mb-6">Explore Communities</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover the unique character, lifestyle, and real estate opportunities in our featured neighborhoods.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {communities.map((community) => (
            <Link key={community.id} to={`/properties?q=${community.name}`} className="group relative h-[400px] overflow-hidden rounded-2xl block">
              <img 
                src={community.image} 
                alt={community.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                <h2 className="text-3xl font-serif text-white mb-2">{community.name}</h2>
                <p className="text-white/80 mb-4 line-clamp-2">{community.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-white text-sm uppercase tracking-widest font-medium">
                    {community.propertiesCount} Active Listings
                  </span>
                  <span className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white group-hover:bg-accent transition-colors">
                    <ArrowRight className="w-5 h-5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
