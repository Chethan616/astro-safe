import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  BarChart3, 
  CloudSun, 
  Rocket, 
  GraduationCap,
  Satellite,
  Menu,
  X 
} from 'lucide-react';
import { useState } from 'react';
import { useSidebar } from '../contexts/SidebarContext';

const Navbar = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isHidden, toggleVisibility } = useSidebar();

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/dashboard', label: 'Dashboard', icon: BarChart3 },
    { path: '/weather', label: 'Space Weather', icon: CloudSun },
    { path: '/missions', label: 'Missions', icon: Rocket },
    { path: '/education', label: 'Education', icon: GraduationCap },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="ios-nav ios-fade-in">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ios-flex ios-justify-between ios-items-center h-16">
            {/* Logo */}
            <Link to="/" className="ios-nav-brand">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl">
                <Satellite size={24} className="text-white" />
              </div>
              <div>
                <div className="ios-text-xl ios-font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  AstroSafe
                </div>
                <div className="ios-text-sm text-gray-400 -mt-1">Space Monitoring</div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`ios-nav-link ${isActive(item.path) ? 'active' : ''}`}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                    {isActive(item.path) && (
                      <div className="absolute -bottom-0.5 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-500 rounded-full" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden ios-btn ios-btn-secondary p-2"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            {/* Sidebar hamburger - visible on desktop and mobile */}
            <button
              onClick={toggleVisibility}
              className="ml-3 ios-btn ios-btn-ghost p-2 hidden md:inline-flex"
              title={isHidden ? 'Show sidebar' : 'Hide sidebar'}
            >
              {isHidden ? <Menu size={18} /> : <X size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-white/10">
            <div className="px-4 py-2 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`ios-nav-link ${isActive(item.path) ? 'active' : ''} ios-flex ios-items-center ios-gap-3 w-full`}
                  >
                    <Icon size={20} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </nav>

      {/* Status Bar */}
      <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 border-b border-green-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ios-flex ios-justify-between ios-items-center py-2">
            <div className="ios-flex ios-items-center ios-gap-6 ios-text-sm">
              <div className="ios-badge ios-badge-success">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                System Online
              </div>
              <div className="ios-badge ios-badge-info">
                <div className="w-2 h-2 bg-blue-400 rounded-full" />
                Tracking Active
              </div>
              <div className="hidden sm:flex ios-badge ios-badge-warning">
                <div className="w-2 h-2 bg-yellow-400 rounded-full" />
                27,000+ Objects
              </div>
            </div>
            <div className="ios-text-sm text-gray-400">
              Last Updated: {new Date().toLocaleTimeString()}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;