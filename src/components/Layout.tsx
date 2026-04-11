import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Search, Building2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '../lib/utils';

export default function Layout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Properties', path: '/properties' },
    { name: 'Communities', path: '/communities' },
    { name: 'Sell', path: '/sell' },
    { name: 'About', path: '/about' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header
        className={cn(
          'fixed top-0 w-full z-50 transition-all duration-300',
          isScrolled || !isHome
            ? 'bg-white/90 backdrop-blur-md border-b border-gray-200 py-4'
            : 'bg-transparent py-6'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <Building2 className={cn("h-8 w-8 transition-colors", isScrolled || !isHome ? "text-ink" : "text-white group-hover:text-white/80")} />
            <span className={cn("text-2xl font-serif font-semibold tracking-tight transition-colors", isScrolled || !isHome ? "text-ink" : "text-white")}>
              ZOHO
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "text-sm font-medium uppercase tracking-widest transition-colors hover:opacity-70",
                  isScrolled || !isHome ? "text-ink" : "text-white"
                )}
              >
                {link.name}
              </Link>
            ))}
            <button className={cn(
              "p-2 rounded-full transition-colors",
              isScrolled || !isHome ? "hover:bg-gray-100 text-ink" : "hover:bg-white/20 text-white"
            )}>
              <Search className="w-5 h-5" />
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={cn("w-6 h-6", isScrolled || !isHome ? "text-ink" : "text-white")} />
            ) : (
              <Menu className={cn("w-6 h-6", isScrolled || !isHome ? "text-ink" : "text-white")} />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white pt-24 px-6">
          <nav className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-2xl font-serif text-ink"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      )}

      <main className="flex-grow">
        <Outlet />
      </main>

      <footer className="bg-ink text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Building2 className="h-6 w-6 text-accent" />
              <span className="text-xl font-serif font-semibold tracking-tight">ZOHO</span>
            </div>
            <p className="text-gray-400 text-sm">
              Elevating the real estate experience through exceptional service and unparalleled market knowledge.
            </p>
          </div>
          <div>
            <h4 className="font-serif text-lg mb-4">Properties</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/properties?type=House" className="hover:text-white transition-colors">Houses</Link></li>
              <li><Link to="/properties?type=Condo" className="hover:text-white transition-colors">Condos</Link></li>
              <li><Link to="/properties?status=Sold" className="hover:text-white transition-colors">Recently Sold</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif text-lg mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/communities" className="hover:text-white transition-colors">Communities</Link></li>
              <li><Link to="/sell" className="hover:text-white transition-colors">Sell Your Home</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif text-lg mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>123 Luxury Lane, Suite 100</li>
              <li>Beverly Hills, CA 90210</li>
              <li>(555) 123-4567</li>
              <li>contact@zoho.com</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-gray-800 text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} Zoho Real Estate. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
