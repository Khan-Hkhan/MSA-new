import { useParams, Link } from 'react-router-dom';
import { mockProperties } from '../data/mockData';
import { MapPin, Home as HomeIcon, Check, ArrowLeft, Heart, Share } from 'lucide-react';
import { useEffect } from 'react';

export default function PropertyDetail() {
  const { id } = useParams();
  const property = mockProperties.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!property) {
    return (
      <div className="pt-32 pb-16 text-center min-h-screen">
        <h1 className="text-3xl font-serif mb-4">Property Not Found</h1>
        <Link to="/properties" className="text-accent hover:underline">Return to Listings</Link>
      </div>
    );
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    "name": property.title,
    "description": property.description,
    "url": window.location.href,
    "image": property.images,
    "offers": {
      "@type": "Offer",
      "price": property.price,
      "priceCurrency": "USD"
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": property.address,
      "addressLocality": property.city,
      "addressRegion": property.state,
      "postalCode": property.zip,
      "addressCountry": "US"
    },
    "floorSize": {
      "@type": "QuantitativeValue",
      "value": property.sqft,
      "unitCode": "FTK"
    },
    "numberOfRooms": property.bedrooms + property.bathrooms,
    "numberOfBedrooms": property.bedrooms,
    "numberOfBathroomsTotal": property.bathrooms
  };

  return (
    <div className="bg-paper min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* Hero Image Gallery */}
      <div className="pt-20 h-[60vh] min-h-[400px] flex gap-2 overflow-hidden bg-black">
        <div className="w-2/3 h-full relative">
          <img 
            src={property.images[0]} 
            alt={property.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="w-1/3 h-full flex flex-col gap-2">
          {property.images.slice(1, 3).map((img, idx) => (
            <div key={idx} className="h-1/2 relative">
              <img 
                src={img} 
                alt={`${property.title} - ${idx + 2}`} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
          {property.images.length < 3 && (
             <div className="h-1/2 relative bg-gray-800 flex items-center justify-center">
               <span className="text-white/50 text-sm uppercase tracking-widest">More images coming soon</span>
             </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/properties" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-ink mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Search
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="inline-block bg-ink text-white px-3 py-1 text-xs font-medium uppercase tracking-wider rounded mb-4">
                    {property.status}
                  </div>
                  <h1 className="text-4xl md:text-5xl font-serif mb-2">{property.title}</h1>
                  <p className="text-lg text-gray-600 flex items-center gap-2">
                    <MapPin className="w-5 h-5" /> {property.address}, {property.city}, {property.state} {property.zip}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-light mb-2">${property.price.toLocaleString()}</div>
                  <div className="flex gap-2 justify-end">
                    <button className="p-2 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors">
                      <Heart className="w-5 h-5" />
                    </button>
                    <button className="p-2 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors">
                      <Share className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-8 py-6 border-y border-gray-200 my-8">
                <div className="flex flex-col">
                  <span className="text-3xl font-light">{property.bedrooms}</span>
                  <span className="text-sm text-gray-500 uppercase tracking-widest">Bedrooms</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-3xl font-light">{property.bathrooms}</span>
                  <span className="text-sm text-gray-500 uppercase tracking-widest">Bathrooms</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-3xl font-light">{property.sqft.toLocaleString()}</span>
                  <span className="text-sm text-gray-500 uppercase tracking-widest">Square Feet</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-3xl font-light">{property.type}</span>
                  <span className="text-sm text-gray-500 uppercase tracking-widest">Property Type</span>
                </div>
              </div>
            </div>

            <section>
              <h2 className="text-2xl font-serif mb-4">About This Home</h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {property.description}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif mb-6">Features & Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {property.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-gray-700">
                    <Check className="w-5 h-5 text-accent" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-2xl border border-gray-200 sticky top-24 shadow-sm">
              <h3 className="text-xl font-serif mb-6">Contact Agent</h3>
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={property.agent.imageUrl} 
                  alt={property.agent.name} 
                  className="w-16 h-16 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="font-medium text-lg">{property.agent.name}</div>
                  <div className="text-sm text-gray-500">Listing Agent</div>
                </div>
              </div>
              
              <form className="space-y-4">
                <div>
                  <input type="text" placeholder="Your Name" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-ink focus:ring-1 focus:ring-ink" />
                </div>
                <div>
                  <input type="email" placeholder="Your Email" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-ink focus:ring-1 focus:ring-ink" />
                </div>
                <div>
                  <input type="tel" placeholder="Your Phone" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-ink focus:ring-1 focus:ring-ink" />
                </div>
                <div>
                  <textarea placeholder="I am interested in this property..." rows={4} className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-ink focus:ring-1 focus:ring-ink"></textarea>
                </div>
                <button type="button" className="w-full bg-ink text-white py-4 rounded-lg font-medium uppercase tracking-wider text-sm hover:bg-ink/90 transition-colors">
                  Request Information
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
