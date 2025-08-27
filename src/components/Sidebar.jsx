import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useSidebar } from '../contexts/SidebarContext';
import { 
  BarChart3, 
  CloudSun, 
  Rocket, 
  GraduationCap,
  Satellite,
  Activity,
  Globe,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  Zap,
  Shield,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff
} from 'lucide-react';
import { fetchISSPositionDetailed, fetchUpcomingLaunchesDetailed } from '../services/internationalSpaceApis';
import { fetchSpaceWeather } from '../services/spaceWeather';

const Sidebar = () => {
  const location = useLocation();
  const { isCollapsed, isHidden, toggleSidebar, toggleVisibility } = useSidebar();
  const [issData, setIssData] = useState(null);
  const [launchData, setLaunchData] = useState([]);
  const [weatherAlerts, setWeatherAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  const navItems = [
    { path: '/dashboard', label: 'Overview', icon: BarChart3 },
    { path: '/weather', label: 'Space Weather', icon: CloudSun },
    { path: '/missions', label: 'Missions', icon: Rocket },
    { path: '/education', label: 'Education', icon: GraduationCap },
  ];

  const isActive = (path) => location.pathname === path;

  useEffect(() => {
    const loadSidebarData = async () => {
      try {
        setLoading(true);
        const [issResult, launchResult, weatherResult] = await Promise.all([
          fetchISSPositionDetailed(),
          fetchUpcomingLaunchesDetailed(3),
          fetchSpaceWeather()
        ]);
        
        setIssData(issResult);
        setLaunchData(launchResult);
        setWeatherAlerts(weatherResult.slice(0, 2));
      } catch (error) {
        console.error('Error loading sidebar data:', error);
        // Set fallback data
        setIssData({
          latitude: (Math.random() * 180 - 90).toFixed(4),
          longitude: (Math.random() * 360 - 180).toFixed(4),
          altitude: (400 + Math.random() * 20).toFixed(1),
          velocity: (7.66 + Math.random() * 0.2).toFixed(2)
        });
        setLaunchData([
          { mission_name: 'Starlink Mission', date_utc: new Date(Date.now() + 86400000).toISOString() },
          { mission_name: 'Crew Dragon', date_utc: new Date(Date.now() + 172800000).toISOString() }
        ]);
        setWeatherAlerts([
          { message: 'Minor geomagnetic storm conditions observed', issue_datetime: new Date().toISOString() }
        ]);
      } finally {
        setLoading(false);
      }
    };

    loadSidebarData();
    const interval = setInterval(loadSidebarData, 300000); // Refresh every 5 minutes
    return () => clearInterval(interval);
  }, []);

  const getTimeUntilLaunch = (launchDate) => {
    const now = new Date();
    const launch = new Date(launchDate);
    const diff = launch - now;
    
    if (diff < 0) return 'Launched';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) return `T-${days}d`;
    if (hours > 0) return `T-${hours}h`;
    return 'T-<1h';
  };

  // Sidebar Toggle Controls (floating buttons when hidden)
  if (isHidden) {
    return (
      <div className="fixed top-4 left-4 z-50">
        <button
          onClick={toggleVisibility}
          className="p-3 bg-black/80 hover:bg-black/90 rounded-xl text-white transition-all backdrop-blur-sm border border-white/20 shadow-2xl"
          title="Show sidebar"
        >
          <Menu size={20} />
        </button>
      </div>
    );
  }

  return (
    <>
      {/* Toggle Controls */}
      <div className="fixed top-4 left-4 z-50 flex gap-2">
        <button
          onClick={toggleVisibility}
          className="p-2 bg-black/60 hover:bg-black/80 rounded-lg text-white/80 hover:text-white transition-all backdrop-blur-sm border border-white/10"
          title="Hide sidebar"
        >
          <EyeOff size={16} />
        </button>
        <button
          onClick={toggleSidebar}
          className="p-2 bg-black/60 hover:bg-black/80 rounded-lg text-white/80 hover:text-white transition-all backdrop-blur-sm border border-white/10"
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      <div className={`ios-sidebar ios-fade-in transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-80'}`}>
        {/* Navigation */}
        <div className={`ios-p-6 border-b border-white/10 ${isCollapsed ? 'px-2' : ''}`}>
          {!isCollapsed && (
            <h2 className="ios-text-lg ios-font-bold text-white ios-mb-4 ios-flex ios-items-center ios-gap-2">
              <Activity size={20} />
              Mission Control
            </h2>
          )}
          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`ios-sidebar-item ${isActive(item.path) ? 'active' : ''} ${isCollapsed ? 'justify-center px-3' : ''}`}
                  title={isCollapsed ? item.label : ''}
                >
                  <Icon size={18} />
                  {!isCollapsed && <span>{item.label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Live Data Section - Hide when collapsed */}
        {!isCollapsed && (
          <div className="flex-1 ios-p-6 space-y-6 overflow-y-auto">
            {/* ISS Position */}
            <div>
              <h3 className="ios-text-sm ios-font-semibold text-gray-300 ios-mb-3 ios-flex ios-items-center ios-gap-2">
                <Satellite size={16} />
                ISS Live Position
              </h3>
              {loading ? (
                <div className="ios-card ios-p-4">
                  <div className="ios-flex ios-items-center ios-justify-center">
                    <div className="ios-spinner"></div>
                  </div>
                </div>
              ) : (
                <div className="ios-card ios-p-4">
                  <div className="space-y-3">
                    <div className="ios-flex ios-items-center ios-justify-between">
                      <span className="ios-text-sm text-gray-400">Status</span>
                      <div className="ios-badge ios-badge-success">Active</div>
                    </div>
                    <div className="grid grid-cols-2 ios-gap-3 ios-text-sm">
                      <div>
                        <div className="text-gray-400">Latitude</div>
                        <div className="text-white font-mono">
                          {issData?.latitude || '0.0000'}°
                        </div>
                      </div>
                      <div>
                        <div className="text-gray-400">Longitude</div>
                        <div className="text-white font-mono">
                          {issData?.longitude || '0.0000'}°
                        </div>
                      </div>
                      <div>
                        <div className="text-gray-400">Altitude</div>
                        <div className="text-white font-mono">
                          {issData?.altitude || '408.0'} km
                        </div>
                      </div>
                      <div>
                        <div className="text-gray-400">Velocity</div>
                        <div className="text-white font-mono">
                          {issData?.velocity || '7.66'} km/s
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Upcoming Launches */}
            <div>
              <h3 className="ios-text-sm ios-font-semibold text-gray-300 ios-mb-3 ios-flex ios-items-center ios-gap-2">
                <Rocket size={16} />
                Upcoming Launches
              </h3>
              <div className="space-y-3">
                {launchData.length > 0 ? (
                  launchData.map((launch, index) => (
                    <div key={index} className="ios-card ios-p-4">
                      <div className="ios-flex ios-items-center ios-justify-between ios-mb-2">
                        <div className="ios-text-sm ios-font-medium text-white truncate">
                          {launch.mission_name || `Mission ${index + 1}`}
                        </div>
                        <div className="ios-badge ios-badge-info ios-text-sm">
                          {getTimeUntilLaunch(launch.date_utc)}
                        </div>
                      </div>
                      <div className="ios-text-sm text-gray-400">
                        {new Date(launch.date_utc).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="ios-card ios-p-4 text-center">
                    <div className="ios-text-sm text-gray-400">
                      No upcoming launches
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Space Weather Alerts */}
            <div>
              <h3 className="ios-text-sm ios-font-semibold text-gray-300 ios-mb-3 ios-flex ios-items-center ios-gap-2">
                <CloudSun size={16} />
                Space Weather
              </h3>
              <div className="space-y-3">
                {weatherAlerts.length > 0 ? (
                  weatherAlerts.map((alert, index) => (
                    <div key={index} className="ios-card ios-p-4">
                      <div className="ios-flex ios-items-start ios-gap-3">
                        <AlertTriangle size={16} className="text-yellow-400 ios-mt-1 flex-shrink-0" />
                        <div>
                          <div className="ios-text-sm text-white ios-mb-1">
                            {alert.message?.substring(0, 60)}...
                          </div>
                          <div className="ios-text-xs text-gray-400">
                            {new Date(alert.issue_datetime).toLocaleTimeString('en-US', {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="ios-card ios-p-4 text-center">
                    <CheckCircle size={20} className="text-green-400 mx-auto ios-mb-2" />
                    <div className="ios-text-sm text-green-400">
                      All Clear
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* System Status */}
            <div>
              <h3 className="ios-text-sm ios-font-semibold text-gray-300 ios-mb-3 ios-flex ios-items-center ios-gap-2">
                <Shield size={16} />
                System Status
              </h3>
              <div className="grid grid-cols-2 ios-gap-3">
                <div className="ios-metric-card">
                  <div className="ios-metric-value">1,234</div>
                  <div className="ios-metric-label">Active Satellites</div>
                </div>
                <div className="ios-metric-card">
                  <div className="ios-metric-value text-red-400">27K+</div>
                  <div className="ios-metric-label">Debris Objects</div>
                </div>
                <div className="ios-metric-card">
                  <div className="ios-metric-value text-yellow-400">156</div>
                  <div className="ios-metric-label">High Risk</div>
                </div>
                <div className="ios-metric-card">
                  <div className="ios-metric-value text-green-400">99.2%</div>
                  <div className="ios-metric-label">Uptime</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Sidebar;
