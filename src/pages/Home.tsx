import { Search, ArrowRight, MapPin, Home as HomeIcon } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import React, { useState } from 'react';
import { mockProperties } from '../data/mockData';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/properties?q=${encodeURIComponent(searchQuery)}`);
  };

  const featuredProperties = mockProperties.slice(0, 3);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/luxuryhome/1920/1080" 
            alt="Luxury Home" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white font-light tracking-tight mb-6 leading-tight">
            Find Your <br />
            <span className="italic">Exceptional</span> Home
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-12 max-w-2xl mx-auto font-light">
            Discover the most exclusive properties in the world's most desirable locations.
          </p>

          <form onSubmit={handleSearch} className="max-w-3xl mx-auto relative">
            <div className="glass-panel rounded-full flex items-center p-2 pl-6">
              <Search className="w-6 h-6 text-white/70" />
              <input
                type="text"
                placeholder="Search by city, neighborhood, or zip code..."
                className="w-full bg-transparent border-none text-white placeholder:text-white/70 focus:outline-none focus:ring-0 px-4 text-lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button 
                type="submit"
                className="bg-white text-ink px-8 py-4 rounded-full font-medium uppercase tracking-wider text-sm hover:bg-gray-100 transition-colors"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-serif mb-4">Featured Properties</h2>
              <p className="text-gray-600">Curated selection of our finest listings.</p>
            </div>
            <Link to="/properties" className="hidden md:flex items-center gap-2 text-sm uppercase tracking-widest font-medium hover:text-accent transition-colors">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <Link key={property.id} to={`/properties/${property.id}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg mb-4">
                  <img 
                    src={property.imageUrl} 
                    alt={property.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-medium uppercase tracking-wider rounded">
                    {property.status}
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-serif group-hover:text-accent transition-colors">{property.title}</h3>
                  <p className="text-2xl font-light">${property.price.toLocaleString()}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1"><HomeIcon className="w-4 h-4" /> {property.bedrooms} Beds</span>
                    <span>•</span>
                    <span>{property.bathrooms} Baths</span>
                    <span>•</span>
                    <span>{property.sqft.toLocaleString()} Sq.Ft.</span>
                  </div>
                  <p className="text-sm text-gray-500 flex items-center gap-1">
                    <MapPin className="w-4 h-4" /> {property.city}, {property.state}
                  </p>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
            <Link to="/properties" className="inline-flex items-center gap-2 text-sm uppercase tracking-widest font-medium hover:text-accent transition-colors">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Value Proposition / Sell CTA */}
      <section className="py-24 bg-ink text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">
              Sell Your Home for <span className="italic text-accent">10% More</span> in Half the Time
            </h2>
            <p className="text-gray-400 text-lg mb-8 font-light">
              Our proprietary marketing strategy and extensive network of high-net-worth buyers ensure your property gets the attention it deserves.
            </p>
            <ul className="space-y-4 mb-10">
              {['Professional 3D Virtual Tours', 'Targeted Digital Campaigns', 'Global Network Exposure', 'Expert Negotiation'].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                  <span className="text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
            <Link 
              to="/sell" 
              className="inline-block bg-accent text-white px-8 py-4 rounded-full font-medium uppercase tracking-wider text-sm hover:bg-accent/90 transition-colors"
            >
              Get My Home Value
            </Link>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-full overflow-hidden border-8 border-white/10">
              <img 
                src="https://picsum.photos/seed/agentmeeting/800/800" 
                alt="Agent Meeting" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-8 -left-8 bg-white text-ink p-6 rounded-2xl shadow-xl max-w-[200px]">
              <div className="text-4xl font-serif mb-2">14<span className="text-accent">Days</span></div>
              <p className="text-sm text-gray-600 font-medium leading-tight">Average time on market for our listings</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
