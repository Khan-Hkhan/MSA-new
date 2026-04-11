import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { mockProperties } from '../data/mockData';
import { MapPin, Home as HomeIcon, SlidersHorizontal, Heart } from 'lucide-react';

export default function Listings() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  const query = searchParams.get('q') || '';
  const typeFilter = searchParams.get('type') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';

  const filteredProperties = useMemo(() => {
    return mockProperties.filter(p => {
      const matchesQuery = query === '' || 
        p.city.toLowerCase().includes(query.toLowerCase()) ||
        p.zip.includes(query) ||
        p.address.toLowerCase().includes(query.toLowerCase());
      
      const matchesType = typeFilter === '' || p.type === typeFilter;
      const matchesMinPrice = minPrice === '' || p.price >= parseInt(minPrice);
      const matchesMaxPrice = maxPrice === '' || p.price <= parseInt(maxPrice);

      return matchesQuery && matchesType && matchesMinPrice && matchesMaxPrice;
    });
  }, [query, typeFilter, minPrice, maxPrice]);

  const updateFilter = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  return (
    <div className="pt-24 pb-16 min-h-screen bg-paper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Search */}
        <div className="mb-8">
          <div className="flex justify-between items-end mb-6">
            <h1 className="text-4xl font-serif">Property Listings</h1>
            <button className="hidden md:flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-accent hover:text-ink transition-colors">
              <Heart className="w-4 h-4" /> Save Search
            </button>
          </div>
          
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-grow relative">
              <input 
                type="text" 
                placeholder="Search by city, zip, or address..."
                className="w-full border border-gray-300 rounded-full px-6 py-3 focus:outline-none focus:border-ink focus:ring-1 focus:ring-ink"
                value={query}
                onChange={(e) => updateFilter('q', e.target.value)}
              />
            </div>
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors"
            >
              <SlidersHorizontal className="w-5 h-5" />
              Filters
            </button>
          </div>

          {/* Expandable Filters */}
          {showFilters && (
            <div className="mt-4 p-6 bg-white border border-gray-200 rounded-2xl grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
                <select 
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-ink"
                  value={typeFilter}
                  onChange={(e) => updateFilter('type', e.target.value)}
                >
                  <option value="">All Types</option>
                  <option value="House">House</option>
                  <option value="Condo">Condo</option>
                  <option value="Townhouse">Townhouse</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Min Price</label>
                <select 
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-ink"
                  value={minPrice}
                  onChange={(e) => updateFilter('minPrice', e.target.value)}
                >
                  <option value="">Any</option>
                  <option value="500000">$500,000</option>
                  <option value="1000000">$1,000,000</option>
                  <option value="2000000">$2,000,000</option>
                  <option value="5000000">$5,000,000</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Max Price</label>
                <select 
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-ink"
                  value={maxPrice}
                  onChange={(e) => updateFilter('maxPrice', e.target.value)}
                >
                  <option value="">Any</option>
                  <option value="1000000">$1,000,000</option>
                  <option value="2000000">$2,000,000</option>
                  <option value="5000000">$5,000,000</option>
                  <option value="10000000">$10,000,000</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        <div className="mb-6 text-gray-600">
          Showing {filteredProperties.length} results
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property) => (
            <Link key={property.id} to={`/properties/${property.id}`} className="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <div className="relative aspect-[4/3] overflow-hidden">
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
              <div className="p-6 space-y-3">
                <h3 className="text-xl font-serif group-hover:text-accent transition-colors line-clamp-1">{property.title}</h3>
                <p className="text-2xl font-light">${property.price.toLocaleString()}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500 border-t border-b border-gray-100 py-3 my-3">
                  <span className="flex items-center gap-1"><HomeIcon className="w-4 h-4" /> {property.bedrooms} Beds</span>
                  <span>•</span>
                  <span>{property.bathrooms} Baths</span>
                  <span>•</span>
                  <span>{property.sqft.toLocaleString()} Sq.Ft.</span>
                </div>
                <p className="text-sm text-gray-500 flex items-center gap-1">
                  <MapPin className="w-4 h-4" /> {property.address}, {property.city}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {filteredProperties.length === 0 && (
          <div className="text-center py-24">
            <h3 className="text-2xl font-serif mb-2">No properties found</h3>
            <p className="text-gray-500">Try adjusting your search criteria.</p>
            <button 
              onClick={() => setSearchParams(new URLSearchParams())}
              className="mt-6 text-accent hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
