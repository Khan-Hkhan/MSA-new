export default function About() {
  return (
    <div className="pt-24 pb-16 min-h-screen bg-paper">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif mb-6">About Zoho Real Estate</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Redefining luxury real estate through exceptional service, innovative technology, and unparalleled market expertise.
          </p>
        </div>

        <div className="aspect-[21/9] w-full rounded-2xl overflow-hidden mb-16">
          <img 
            src="https://picsum.photos/seed/office1/1920/800" 
            alt="Our Office" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
          <div>
            <h2 className="text-3xl font-serif mb-6">Our Philosophy</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              At Zoho, we believe that buying or selling a home is more than just a transaction: it's a life-changing experience. That's why our team of highly-seasoned real estate professionals is dedicated to providing exceptional, personalized service for all of our clients.
            </p>
            <p className="text-gray-700 leading-relaxed">
              We take great pride in the relationships we build and always work relentlessly on the client's behalf to help them achieve their real estate goals.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-serif mb-6">Our Expertise</h2>
            <ul className="space-y-4">
              {[
                { title: 'Luxury Properties', desc: 'Specializing in high-end estates and exclusive neighborhoods.' },
                { title: 'Market Analysis', desc: 'Data-driven insights to ensure you get the best value.' },
                { title: 'Global Reach', desc: 'Connecting buyers and sellers from around the world.' },
                { title: 'White-Glove Service', desc: 'Concierge-level support throughout the entire process.' }
              ].map((item, i) => (
                <li key={i} className="border-l-2 border-accent pl-4">
                  <h3 className="font-medium text-lg mb-1">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-serif mb-12">Leadership Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[
              { name: 'Eleanor Vance', role: 'Founder & CEO', img: 'https://picsum.photos/seed/ceo/400/400' },
              { name: 'Marcus Sterling', role: 'Head of Sales', img: 'https://picsum.photos/seed/sales/400/400' },
              { name: 'Sophia Chen', role: 'Marketing Director', img: 'https://picsum.photos/seed/marketing/400/400' }
            ].map((person, i) => (
              <div key={i} className="group">
                <div className="aspect-square rounded-full overflow-hidden mb-4 mx-auto w-48 h-48">
                  <img 
                    src={person.img} 
                    alt={person.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-xl font-serif">{person.name}</h3>
                <p className="text-gray-500 text-sm uppercase tracking-widest mt-1">{person.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
