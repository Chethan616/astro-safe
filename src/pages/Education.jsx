import { useState } from 'react';
import { useSidebar } from '../contexts/SidebarContext';
import SplinePlanet from '../spline/SplinePlanet';
import { SOLAR_SYSTEM_DATA, DWARF_PLANETS } from '../data/solarSystemData';
import { 
  Sun, 
  Globe, 
  Telescope, 
  BookOpen, 
  Play,
  ChevronRight,
  Star,
  Orbit,
  Zap,
  Thermometer,
  Scale,
  Clock,
  GraduationCap,
  Brain,
  Rocket,
  Eye
} from 'lucide-react';

const Education = () => {
  const { isSidebarOpen, isCollapsed } = useSidebar();
  const [selectedBody, setSelectedBody] = useState('earth');
  const [activeSection, setActiveSection] = useState('overview');

  // Calculate main content area margin based on sidebar state
  const getMainContentClasses = () => {
    if (!isSidebarOpen) return "ml-0";
    if (isCollapsed) return "ml-20";
    return "ml-80";
  };

  const celestialBodies = [
    { key: 'sun', name: 'Sun', icon: Sun, color: 'text-yellow-400' },
    { key: 'mercury', name: 'Mercury', icon: Globe, color: 'text-gray-400' },
    { key: 'venus', name: 'Venus', icon: Globe, color: 'text-orange-300' },
    { key: 'earth', name: 'Earth', icon: Globe, color: 'text-blue-400' },
    { key: 'mars', name: 'Mars', icon: Globe, color: 'text-red-400' },
    { key: 'jupiter', name: 'Jupiter', icon: Globe, color: 'text-orange-400' },
    { key: 'saturn', name: 'Saturn', icon: Globe, color: 'text-yellow-300' },
    { key: 'uranus', name: 'Uranus', icon: Globe, color: 'text-cyan-400' },
    { key: 'neptune', name: 'Neptune', icon: Globe, color: 'text-blue-600' },
    { key: 'moon', name: 'Moon', icon: Globe, color: 'text-gray-300' }
  ];

  const sections = [
    { key: 'overview', name: 'Overview', icon: BookOpen },
    { key: 'facts', name: 'Key Facts', icon: Star },
    { key: 'physical', name: 'Physical Data', icon: Scale },
    { key: 'composition', name: 'Composition', icon: Zap },
    { key: 'amazing', name: 'Amazing Facts', icon: Telescope }
  ];

  const currentData = SOLAR_SYSTEM_DATA[selectedBody] || {
    name: 'Earth',
    description: 'Our home planet in the solar system.',
    overview: 'Earth is the third planet from the Sun and the only astronomical object known to harbor life.',
    keyFacts: [
      'Only known planet with life',
      'Liquid water covers 71% of surface',
      'Has one natural satellite (Moon)',
      'Protective magnetic field'
    ],
    physicalData: {
      diameter: '12,756 km',
      mass: '5.97 × 10²⁴ kg',
      gravity: '9.81 m/s²',
      dayLength: '24 hours',
      yearLength: '365.25 days'
    },
    composition: {
      atmosphere: ['78% Nitrogen', '21% Oxygen', '1% Other gases'],
      surface: ['71% Water', '29% Land'],
      core: ['Iron', 'Nickel', 'Light elements']
    },
    amazingFacts: [
      'Earth is the densest planet in our solar system',
      'The planet has a molten iron core that creates our magnetic field',
      'Earth is the only planet not named after a Roman or Greek deity',
      'A day on Earth is gradually getting longer due to tidal forces'
    ]
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div className="text-lg leading-relaxed text-gray-300">
              {currentData.overview}
            </div>
            
            {currentData.description && (
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <BookOpen size={20} className="text-blue-400" />
                  Description
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {currentData.description}
                </p>
              </div>
            )}
          </div>
        );

      case 'facts':
        return (
          <div className="grid gap-4">
            {currentData.keyFacts?.map((fact, index) => (
              <div key={index} className="bg-white/5 rounded-xl p-4 border border-white/10 flex items-center gap-3">
                <div className="p-2 bg-blue-500/20 rounded-lg">
                  <Star size={16} className="text-blue-400" />
                </div>
                <span className="text-gray-300">{fact}</span>
              </div>
            )) || (
              <div className="text-center py-12 text-gray-400">
                <Star size={48} className="mx-auto mb-4 opacity-50" />
                <p>Key facts not available for this celestial body.</p>
              </div>
            )}
          </div>
        );

      case 'physical':
        return (
          <div className="grid grid-cols-2 gap-4">
            {currentData.physicalData ? Object.entries(currentData.physicalData).map(([key, value]) => (
              <div key={key} className="bg-white/5 rounded-xl p-6 border border-white/10">
                <div className="text-sm text-gray-400 mb-2 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                <div className="text-xl font-bold text-white">{value}</div>
              </div>
            )) : (
              <div className="col-span-2 text-center py-12 text-gray-400">
                <Scale size={48} className="mx-auto mb-4 opacity-50" />
                <p>Physical data not available for this celestial body.</p>
              </div>
            )}
          </div>
        );

      case 'composition':
        return (
          <div className="space-y-6">
            {currentData.composition ? Object.entries(currentData.composition).map(([category, items]) => (
              <div key={category} className="bg-white/5 rounded-xl p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4 capitalize flex items-center gap-2">
                  <Zap size={20} className="text-yellow-400" />
                  {category}
                </h3>
                <div className="space-y-2">
                  {Array.isArray(items) ? items.map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                      <span className="text-gray-300">{item}</span>
                    </div>
                  )) : (
                    <div className="text-gray-300">{items}</div>
                  )}
                </div>
              </div>
            )) : (
              <div className="text-center py-12 text-gray-400">
                <Zap size={48} className="mx-auto mb-4 opacity-50" />
                <p>Composition data not available for this celestial body.</p>
              </div>
            )}
          </div>
        );

      case 'amazing':
        return (
          <div className="space-y-4">
            {currentData.amazingFacts?.map((fact, index) => (
              <div key={index} className="bg-gradient-to-r from-white/5 to-white/10 rounded-xl p-6 border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-purple-500/20 rounded-lg flex-shrink-0 mt-1">
                    <Telescope size={20} className="text-purple-400" />
                  </div>
                  <div className="text-gray-300 leading-relaxed">{fact}</div>
                </div>
              </div>
            )) || (
              <div className="text-center py-12 text-gray-400">
                <Telescope size={48} className="mx-auto mb-4 opacity-50" />
                <p>Amazing facts not available for this celestial body.</p>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900/20 to-black">
      <div className={`transition-all duration-300 ${getMainContentClasses()}`}>
        
        {/* Header Section */}
        <div className="px-8 py-6 border-b border-white/10 bg-black/20 backdrop-blur-sm">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">
                Space Education Hub
              </h1>
              <p className="text-gray-400 mt-2">Interactive learning about our solar system and beyond</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="px-4 py-2 bg-blue-600/20 border border-blue-500/30 rounded-xl text-blue-300">
                <GraduationCap size={16} className="inline mr-2" />
                Learning Mode
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="p-8">
          <div className="grid grid-cols-4 gap-8 h-[calc(100vh-200px)]">
            
            {/* Left Sidebar - Celestial Bodies */}
            <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Orbit size={20} className="text-blue-400" />
                Solar System
              </h2>
              
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {celestialBodies.map((body) => {
                  const Icon = body.icon;
                  return (
                    <button
                      key={body.key}
                      onClick={() => setSelectedBody(body.key)}
                      className={`
                        w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200
                        ${selectedBody === body.key 
                          ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30 shadow-lg' 
                          : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10'
                        }
                      `}
                    >
                      <Icon size={18} className={body.color} />
                      <span className="font-medium">{body.name}</span>
                      <ChevronRight size={14} className="ml-auto opacity-50" />
                    </button>
                  );
                })}
              </div>

              {/* Quick Stats */}
              <div className="mt-6 pt-6 border-t border-white/10">
                <h3 className="text-sm font-semibold text-gray-300 mb-3">Quick Stats</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Planets</span>
                    <span className="text-white">8</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Dwarf Planets</span>
                    <span className="text-white">5</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Major Moons</span>
                    <span className="text-white">200+</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Center - 3D Visualization */}
            <div className="col-span-2 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Eye size={20} className="text-purple-400" />
                  3D Visualization
                </h2>
                <div className="flex items-center gap-2 px-3 py-1 bg-green-500/20 rounded-full">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-sm text-green-400">Interactive</span>
                </div>
              </div>
              
              <div className="h-full bg-gradient-to-br from-blue-900/10 to-purple-900/10 rounded-xl overflow-hidden">
                <SplinePlanet />
              </div>
            </div>

            {/* Right Sidebar - Content Sections */}
            <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Brain size={20} className="text-green-400" />
                Learn More
              </h2>
              
              <div className="space-y-2 mb-6">
                {sections.map((section) => {
                  const Icon = section.icon;
                  return (
                    <button
                      key={section.key}
                      onClick={() => setActiveSection(section.key)}
                      className={`
                        w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200
                        ${activeSection === section.key 
                          ? 'bg-green-500/20 text-green-300 border border-green-500/30 shadow-lg' 
                          : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10'
                        }
                      `}
                    >
                      <Icon size={16} />
                      <span className="font-medium">{section.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Selected Body Info */}
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <h3 className="font-semibold text-white mb-2">{currentData.name}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {currentData.description || 'Explore this celestial body to learn more about its unique characteristics.'}
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Content Panel */}
          <div className="mt-8 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                <BookOpen size={24} className="text-blue-400" />
                {sections.find(s => s.key === activeSection)?.name} - {currentData.name}
              </h2>
              <div className="text-sm text-gray-400 bg-white/5 px-3 py-1 rounded-full">
                Educational Content
              </div>
            </div>
            
            <div className="max-h-96 overflow-y-auto">
              {renderContent()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;
