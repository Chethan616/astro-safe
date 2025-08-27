import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { Rocket, Shield, Activity, Zap, ArrowRight, Globe, Satellite, BookOpen, BarChart3 } from 'lucide-react';

const Landing = () => {
  const features = [
    {
      icon: Activity,
      title: "Real-time Monitoring",
      description: "Track 27,000+ space objects with live updates and precision analytics",
      link: "/dashboard",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Zap,
      title: "Space Weather",
      description: "Solar flares, CME tracking, and geomagnetic storm predictions",
      link: "/weather", 
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: Rocket,
      title: "Mission Control",
      description: "Launch tracking, orbital mechanics, and mission planning",
      link: "/missions",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: BookOpen,
      title: "Solar System Explorer",
      description: "Interactive 3D models and comprehensive planetary data",
      link: "/education",
      color: "from-green-500 to-emerald-500"
    }
  ];

  const stats = [
    { value: "27,543", label: "Tracked Objects", icon: Globe },
    { value: "1,234", label: "Active Satellites", icon: Satellite },
    { value: "99.2%", label: "System Uptime", icon: Activity },
    { value: "24/7", label: "Live Monitoring", icon: Shield }
  ];

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 overflow-y-auto">
        {/* Hero Section */}
        <div className="relative min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
          {/* Background Effects */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/10 to-purple-900/10"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(120,119,198,0.1),transparent_70%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(255,119,198,0.05),transparent_70%)]"></div>
          
          <div className="relative z-10 p-8 lg:p-16">
            <div className="max-w-7xl mx-auto">
              {/* Main Content */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-screen">
                {/* Left Content */}
                <div className="space-y-8">
                  <div className="space-y-6">
                    <div className="ios-badge ios-badge-info text-sm px-4 py-2 w-fit">
                      🛰️ Advanced Space Safety Platform
                    </div>
                    
                    <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                      <span className="bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
                        AstroSafe
                      </span>
                      <br />
                      <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                        Mission Control
                      </span>
                    </h1>
                    
                    <p className="text-xl text-gray-300 leading-relaxed max-w-2xl">
                      Advanced space situational awareness platform providing real-time orbital debris tracking, 
                      space weather monitoring, and comprehensive solar system exploration.
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 flex-wrap">
                    <Link 
                      to="/dashboard" 
                      className="ios-btn ios-btn-primary text-lg px-8 py-4 flex items-center gap-3"
                    >
                      <BarChart3 size={24} />
                      Launch Dashboard
                      <ArrowRight size={20} />
                    </Link>
                    <Link 
                      to="/education" 
                      className="ios-btn ios-btn-secondary text-lg px-8 py-4 flex items-center gap-3"
                    >
                      <BookOpen size={24} />
                      Explore Solar System
                    </Link>
                  </div>

                  {/* Live Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
                    {stats.map((stat, index) => {
                      const Icon = stat.icon;
                      return (
                        <div key={index} className="ios-metric-card">
                          <div className="flex items-center gap-2 mb-2">
                            <Icon size={16} className="text-blue-400" />
                          </div>
                          <div className="ios-metric-value text-2xl">{stat.value}</div>
                          <div className="ios-metric-label">{stat.label}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right Content - Features Grid */}
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold text-center mb-8">
                    Comprehensive Space Monitoring
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {features.map((feature, index) => {
                      const Icon = feature.icon;
                      return (
                        <Link
                          key={index}
                          to={feature.link}
                          className="ios-card p-6 hover:scale-105 transition-all duration-300 group cursor-pointer"
                        >
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                            <Icon size={24} className="text-white" />
                          </div>
                          
                          <h3 className="text-xl font-bold mb-3 group-hover:text-blue-300 transition-colors">
                            {feature.title}
                          </h3>
                          
                          <p className="text-gray-400 leading-relaxed mb-4">
                            {feature.description}
                          </p>
                          
                          <div className="flex items-center gap-2 text-blue-400 group-hover:gap-4 transition-all">
                            <span className="text-sm font-medium">Explore</span>
                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                          </div>
                        </Link>
                      );
                    })}
                  </div>

                  {/* Technology Highlights */}
                  <div className="ios-card p-6 mt-8 bg-gradient-to-br from-blue-900/20 to-purple-900/20 border-blue-500/20">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                        <Zap size={16} className="text-white" />
                      </div>
                      Powered by Advanced Technology
                    </h3>
                    <div className="space-y-3 text-sm text-gray-300">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                        <span>CesiumJS 3D Globe Visualization</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                        <span>NASA DONKI Space Weather Integration</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                        <span>Spline Interactive 3D Planetary Models</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                        <span>Real-time API Data Aggregation</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
