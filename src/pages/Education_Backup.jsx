import { useState } from 'react';
import Sidebar from '../components/Sidebar';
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
  Clock
} from 'lucide-react';

const Education = () => {
  const [selectedBody, setSelectedBody] = useState('sun');
  const [activeSection, setActiveSection] = useState('overview');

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

  const currentData = SOLAR_SYSTEM_DATA[selectedBody];

  const renderContent = () => {
    if (!currentData) {
      // Handle dwarf planets
      const dwarfData = DWARF_PLANETS[selectedBody];
      if (dwarfData) {
        return (
          <div className="ios-card ios-p-6">
            <h3 className="ios-text-2xl ios-font-bold ios-mb-4">
              {dwarfData.name}
            </h3>
            <p className="ios-text-lg leading-relaxed text-gray-300 ios-mb-6">
              {dwarfData.overview}
            </p>
            {dwarfData.keyFacts && (
              <div className="space-y-3">
                <h4 className="ios-text-xl ios-font-semibold">Key Facts:</h4>
                {dwarfData.keyFacts.map((fact, index) => (
                  <div key={index} className="ios-flex ios-items-start ios-gap-3 ios-p-3 bg-white/5 rounded-xl">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-500 ios-flex ios-items-center ios-justify-center ios-text-sm ios-font-bold">
                      {index + 1}
                    </div>
                    <div className="ios-text-base text-gray-300">
                      {fact}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      }
      return (
        <div className="ios-card ios-p-6 text-center">
          <div className="ios-text-xl text-gray-400">
            Information not available for this celestial body.
          </div>
        </div>
      );
    }

    switch (activeSection) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div className="ios-card ios-p-6">
              <h3 className="ios-text-2xl ios-font-bold ios-mb-4 ios-flex ios-items-center ios-gap-3">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${getGradientByBody(selectedBody)}`}>
                  <BookOpen size={24} className="text-white" />
                </div>
                About {currentData.name}
              </h3>
              <div className="ios-text-lg leading-relaxed text-gray-300">
                {currentData.overview}
              </div>
            </div>
            
            <div className="ios-card ios-p-6">
              <h4 className="ios-text-xl ios-font-semibold ios-mb-4">Classification</h4>
              <div className="ios-flex ios-items-center ios-gap-4">
                <div className="ios-badge ios-badge-info ios-text-lg ios-px-4 ios-py-2">
                  {currentData.type}
                </div>
                <div className="ios-text-lg text-gray-400">
                  {currentData.subtitle}
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'facts':
        return (
          <div className="ios-card ios-p-6">
            <h3 className="ios-text-2xl ios-font-bold ios-mb-6 ios-flex ios-items-center ios-gap-3">
              <div className={`p-3 rounded-xl bg-gradient-to-br ${getGradientByBody(selectedBody)}`}>
                <Star size={24} className="text-white" />
              </div>
              Key Facts About {currentData.name}
            </h3>
            <div className="space-y-4">
              {currentData.keyFacts.map((fact, index) => (
                <div key={index} className="ios-flex ios-items-start ios-gap-4 ios-p-4 bg-white/5 rounded-xl">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 ios-flex ios-items-center ios-justify-center ios-text-sm ios-font-bold">
                    {index + 1}
                  </div>
                  <div className="ios-text-base text-gray-300 leading-relaxed">
                    {fact}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'physical':
        return (
          <div className="ios-card ios-p-6">
            <h3 className="ios-text-2xl ios-font-bold ios-mb-6 ios-flex ios-items-center ios-gap-3">
              <div className={`p-3 rounded-xl bg-gradient-to-br ${getGradientByBody(selectedBody)}`}>
                <Scale size={24} className="text-white" />
              </div>
              Physical Characteristics
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 ios-gap-4">
              {Object.entries(currentData.physicalData).map(([key, value]) => (
                <div key={key} className="ios-p-4 bg-white/5 rounded-xl">
                  <div className="ios-text-sm text-gray-400 ios-mb-1 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                  </div>
                  <div className="ios-text-lg ios-font-semibold text-white">
                    {value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'composition':
        return (
          <div className="ios-card ios-p-6">
            <h3 className="ios-text-2xl ios-font-bold ios-mb-6 ios-flex ios-items-center ios-gap-3">
              <div className={`p-3 rounded-xl bg-gradient-to-br ${getGradientByBody(selectedBody)}`}>
                <Zap size={24} className="text-white" />
              </div>
              Composition & Structure
            </h3>
            <div className="space-y-4">
              {currentData.composition || currentData.atmosphere ? (
                Object.entries(currentData.composition || currentData.atmosphere).map(([key, value]) => (
                  <div key={key} className="ios-p-4 bg-white/5 rounded-xl">
                    <div className="ios-flex ios-items-center ios-justify-between ios-mb-2">
                      <div className="ios-text-base ios-font-medium capitalize text-gray-300">
                        {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                      </div>
                      <div className="ios-text-lg ios-font-bold text-white">
                        {value}
                      </div>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-600"
                        style={{ width: `${parseFloat(value) || 10}%` }}
                      ></div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="ios-text-center ios-text-gray-400">
                  Composition data not available for this celestial body.
                </div>
              )}
            </div>
          </div>
        );
      
      case 'amazing':
        return (
          <div className="ios-card ios-p-6">
            <h3 className="ios-text-2xl ios-font-bold ios-mb-6 ios-flex ios-items-center ios-gap-3">
              <div className={`p-3 rounded-xl bg-gradient-to-br ${getGradientByBody(selectedBody)}`}>
                <Telescope size={24} className="text-white" />
              </div>
              Amazing Facts About {currentData.name}
            </h3>
            <div className="space-y-4">
              {currentData.amazingFacts.map((fact, index) => (
                <div key={index} className="ios-p-4 bg-gradient-to-r from-purple-900/20 to-blue-900/20 rounded-xl border border-purple-500/20">
                  <div className="ios-flex ios-items-start ios-gap-4">
                    <div className="flex-shrink-0">
                      <Telescope size={20} className="text-purple-400" />
                    </div>
                    <div className="ios-text-base text-gray-300 leading-relaxed">
                      {fact}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  const getGradientByBody = (body) => {
    const gradients = {
      sun: 'from-yellow-500 to-orange-600',
      mercury: 'from-gray-400 to-gray-600',
      venus: 'from-orange-300 to-yellow-500',
      earth: 'from-blue-400 to-green-500',
      mars: 'from-red-400 to-orange-600',
      jupiter: 'from-orange-400 to-red-600',
      saturn: 'from-yellow-300 to-orange-500',
      uranus: 'from-cyan-400 to-blue-600',
      neptune: 'from-blue-600 to-indigo-800',
      moon: 'from-gray-300 to-gray-500'
    };
    return gradients[body] || 'from-purple-500 to-blue-600';
  };

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="ios-p-6 border-b border-white/10">
          <h1 className="ios-text-3xl ios-font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            🌌 Solar System Explorer
          </h1>
          <p className="ios-text-base text-gray-400 ios-mt-2">
            Discover the wonders of our Solar System with interactive 3D models and comprehensive information
          </p>
        </div>

        <div className="flex-1 overflow-hidden ios-p-6">
          <div className="h-full grid grid-cols-12 ios-gap-6">
            {/* Celestial Bodies Navigation */}
            <div className="col-span-3">
              <div className="ios-card ios-p-4 h-full overflow-y-auto">
                <h2 className="ios-text-xl ios-font-bold ios-mb-4">Celestial Bodies</h2>
                <div className="space-y-2">
                  {celestialBodies.map((body) => {
                    const Icon = body.icon;
                    return (
                      <button
                        key={body.key}
                        onClick={() => setSelectedBody(body.key)}
                        className={`w-full ios-flex ios-items-center ios-gap-3 ios-p-3 rounded-xl transition-all duration-200 ${
                          selectedBody === body.key
                            ? 'bg-white/15 border border-white/20 text-white shadow-ios'
                            : 'bg-white/5 hover:bg-white/10 text-gray-300 border border-transparent'
                        }`}
                      >
                        <Icon size={20} className={body.color} />
                        <span className="ios-font-medium">{body.name}</span>
                        <ChevronRight size={16} className="ml-auto opacity-50" />
                      </button>
                    );
                  })}
                </div>

                {/* Dwarf Planets Section */}
                <div className="ios-mt-6 ios-pt-6 border-t border-white/10">
                  <h3 className="ios-text-lg ios-font-semibold ios-mb-3">Dwarf Planets</h3>
                  <div className="space-y-2">
                    {Object.keys(DWARF_PLANETS).filter(key => key !== 'overview').map((key) => (
                      <button
                        key={key}
                        onClick={() => setSelectedBody(key)}
                        className={`w-full ios-flex ios-items-center ios-gap-3 ios-p-2 rounded-lg transition-colors ${
                          selectedBody === key ? 'bg-white/15 text-white' : 'bg-white/5 hover:bg-white/10 text-gray-300'
                        }`}
                      >
                        <div className="w-2 h-2 rounded-full bg-purple-400"></div>
                        <span className="ios-text-sm capitalize">{DWARF_PLANETS[key]?.name || key}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 3D Model */}
            <div className="col-span-5">
              <div className="h-full ios-flex ios-flex-col">
                <div className="ios-flex-1 ios-mb-4">
                  <SplinePlanet 
                    planet={selectedBody} 
                    className="w-full h-full"
                  />
                </div>
                
                {/* Section Navigation */}
                <div className="ios-card ios-p-4">
                  <div className="ios-flex ios-gap-2 overflow-x-auto">
                    {sections.map((section) => {
                      const Icon = section.icon;
                      return (
                        <button
                          key={section.key}
                          onClick={() => setActiveSection(section.key)}
                          className={`flex-shrink-0 ios-flex ios-items-center ios-gap-2 ios-px-4 ios-py-2 rounded-lg transition-all duration-200 ${
                            activeSection === section.key
                              ? 'bg-white/15 text-white border border-white/20'
                              : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                          }`}
                        >
                          <Icon size={16} />
                          <span className="ios-text-sm ios-font-medium whitespace-nowrap">{section.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="col-span-4">
              <div className="h-full overflow-y-auto">
                {renderContent()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;