export default function Sell() {
  return (
    <div className="pt-24 pb-16 min-h-screen bg-paper">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif mb-4">Sell Your Home</h1>
          <p className="text-lg text-gray-600">
            Get an automated valuation and connect with our expert agents to maximize your property's value.
          </p>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-200">
          <h2 className="text-2xl font-serif mb-6 text-center">Get Your Free Home Valuation</h2>
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Property Address</label>
              <input 
                type="text" 
                placeholder="123 Main St, City, State, ZIP" 
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-ink focus:ring-1 focus:ring-ink"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                <input 
                  type="text" 
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-ink focus:ring-1 focus:ring-ink"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                <input 
                  type="text" 
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-ink focus:ring-1 focus:ring-ink"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input 
                type="email" 
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-ink focus:ring-1 focus:ring-ink"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
              <input 
                type="tel" 
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-ink focus:ring-1 focus:ring-ink"
              />
            </div>
            <button 
              type="button" 
              className="w-full bg-accent text-white py-4 rounded-lg font-medium uppercase tracking-wider text-sm hover:bg-accent/90 transition-colors mt-4"
            >
              Get My Home Value
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
