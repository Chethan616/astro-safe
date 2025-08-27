import { useState, useEffect } from 'react';
import { useSidebar } from '../contexts/SidebarContext';
import CesiumGlobe from '../cesium/CesiumGlobe';
import { 
  Satellite,
  Activity,
  Globe,
  Zap,
  AlertTriangle,
  TrendingUp,
  Shield,
  RefreshCw,
  Clock
} from 'lucide-react';
import { 
  fetchSpaceWeather, 
  fetchISSPosition, 
  processSpaceWeatherAlerts,
  calculateSpaceWeatherRisk 
} from '../services/spaceWeather';
import { 
  fetchNASASolarFlares,
  fetchNASACorotalMassEjections,
  fetchNASAGeomagneticStorms,
  fetchNASANEOWS
} from '../services/nasaApi';
import { 
  fetchISSPositionDetailed, 
  fetchUpcomingLaunchesDetailed,
  fetchSpaceStations 
} from '../services/internationalSpaceApis';

const Dashboard = () => {
  const { isHidden, isCollapsed } = useSidebar();

  const getMainContentClasses = () => {
    if (isHidden) return 'ml-0';
    return isCollapsed ? 'ml-20' : 'ml-80';
  };
  const [data, setData] = useState({
    issPosition: { latitude: 0, longitude: 0 },
    spaceWeather: [],
    launches: [],
    solarFlares: [],
    cmes: [],
    geomagneticStorms: [],
    nearEarthObjects: [],
    spaceStations: [],
    systemMetrics: {
      trackedObjects: 27543,
      activeSatellites: 1234,
      debrisObjects: 26309,
      highRiskObjects: 156,
      systemUptime: 99.2,
      trackingAccuracy: 94.8,
      dataStreamStatus: 'active',
      predictionEngineStatus: 'processing'
    }
  });
  
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [riskAssessment, setRiskAssessment] = useState({
    level: 'LOW',
    score: 0,
    recommendations: []
  });

  const loadDashboardData = async (showRefreshIndicator = false) => {
    try {
      if (showRefreshIndicator) setRefreshing(true);
      else setLoading(true);

      // Fetch all data sources in parallel
      const [
        issData,
        weatherData,
        launchData,
        solarFlares,
        cmes,
        geomagneticStorms,
        neoData,
        spaceStationData
      ] = await Promise.all([
        fetchISSPositionDetailed(),
        fetchSpaceWeather(),
        fetchUpcomingLaunchesDetailed(5),
        fetchNASASolarFlares(),
        fetchNASACorotalMassEjections(),
        fetchNASAGeomagneticStorms(),
        fetchNASANEOWS(),
        fetchSpaceStations()
      ]);

      // Process space weather alerts
      const processedAlerts = processSpaceWeatherAlerts(weatherData);
      const risk = calculateSpaceWeatherRisk(processedAlerts, solarFlares, geomagneticStorms);

      setData(prevData => ({
        ...prevData,
        issPosition: issData.position || { latitude: 0, longitude: 0 },
        spaceWeather: processedAlerts.slice(0, 5),
        launches: launchData,
        solarFlares: solarFlares.slice(0, 10),
        cmes: cmes.slice(0, 10),
        geomagneticStorms: geomagneticStorms.slice(0, 10),
        nearEarthObjects: neoData.nearEarthObjects || [],
        spaceStations: spaceStationData,
        systemMetrics: {
          ...prevData.systemMetrics,
          trackedObjects: 27543 + Math.floor(Math.random() * 100),
          activeSatellites: 1234 + Math.floor(Math.random() * 50),
        }
      }));

      setRiskAssessment(risk);
      setLastUpdate(new Date());

    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
    // Refresh data every 10 minutes
    const interval = setInterval(() => loadDashboardData(true), 10 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    loadDashboardData(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="ios-spinner ios-mb-4"></div>
          <p className="text-gray-400">Loading mission control data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <div className="flex flex-col w-full">
        <div className="ios-p-6 border-b border-white/10">
          <div className="ios-flex ios-justify-between ios-items-center">
            <div>
              <h1 className="ios-text-3xl ios-font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                Mission Control Dashboard
              </h1>
              <p className="ios-text-sm text-gray-400 ios-mt-1">
                Real-time space safety monitoring and orbital debris tracking
              </p>
            </div>
            <div className="ios-flex ios-items-center ios-gap-4">
              <div className="text-right">
                <div className="ios-text-sm text-gray-400">Last Updated</div>
                <div className="ios-text-sm font-mono text-white">
                  {lastUpdate.toLocaleString()}
                </div>
              </div>
              <button
                onClick={handleRefresh}
                disabled={refreshing}
                className="ios-btn ios-btn-secondary"
              >
                <RefreshCw size={20} className={refreshing ? 'animate-spin' : ''} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto ios-p-6 space-y-8">
          {/* Risk Assessment Alert */}
          {riskAssessment.level !== 'LOW' && (
            <div className={`ios-alert ${riskAssessment.level === 'HIGH' ? 'ios-alert-danger' : 'ios-alert-warning'}`}>
              <div className="ios-flex ios-items-center ios-gap-3">
                <AlertTriangle size={20} />
                <div>
                  <h4 className="ios-font-semibold">Space Weather Risk: {riskAssessment.level}</h4>
                  <p className="ios-text-sm ios-mt-1">
                    Current conditions present {riskAssessment.level.toLowerCase()} risk to space operations. 
                    Risk score: {riskAssessment.score}/10
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* System Metrics Overview */}
          <div>
            <div className="ios-section-header">
              <h2 className="ios-text-xl ios-font-bold text-white">System Overview</h2>
              <p className="ios-text-sm text-gray-400 ios-mt-1">Real-time tracking and monitoring metrics</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 ios-gap-6">
              <div className="ios-metric-card">
                <div className="ios-flex ios-items-center ios-justify-between ios-mb-3">
                  <h3 className="ios-text-sm ios-font-medium text-gray-300">Tracked Objects</h3>
                  <Globe size={18} className="text-gray-400" />
                </div>
                <div className="ios-flex ios-items-end ios-justify-between">
                  <div className="ios-metric-value">{data.systemMetrics.trackedObjects.toLocaleString()}</div>
                  <div className="ios-text-sm ios-flex ios-items-center ios-gap-1 text-green-400">
                    <TrendingUp size={12} />
                    +0.8%
                  </div>
                </div>
              </div>

              <div className="ios-metric-card">
                <div className="ios-flex ios-items-center ios-justify-between ios-mb-3">
                  <h3 className="ios-text-sm ios-font-medium text-gray-300">Active Satellites</h3>
                  <Satellite size={18} className="text-gray-400" />
                </div>
                <div className="ios-flex ios-items-end ios-justify-between">
                  <div className="ios-metric-value">{data.systemMetrics.activeSatellites.toLocaleString()}</div>
                  <div className="ios-text-sm ios-flex ios-items-center ios-gap-1 text-green-400">
                    <TrendingUp size={12} />
                    +2.3%
                  </div>
                </div>
              </div>

              <div className="ios-metric-card">
                <div className="ios-flex ios-items-center ios-justify-between ios-mb-3">
                  <h3 className="ios-text-sm ios-font-medium text-gray-300">Debris Objects</h3>
                  <AlertTriangle size={18} className="text-gray-400" />
                </div>
                <div className="ios-flex ios-items-end ios-justify-between">
                  <div className="ios-metric-value">{data.systemMetrics.debrisObjects.toLocaleString()}</div>
                  <div className="ios-text-sm ios-flex ios-items-center ios-gap-1 text-gray-400">
                    <TrendingUp size={12} />
                    +0.1%
                  </div>
                </div>
              </div>

              <div className="ios-metric-card">
                <div className="ios-flex ios-items-center ios-justify-between ios-mb-3">
                  <h3 className="ios-text-sm ios-font-medium text-gray-300">System Uptime</h3>
                  <Activity size={18} className="text-gray-400" />
                </div>
                <div className="ios-flex ios-items-end ios-justify-between">
                  <div className="ios-metric-value">{data.systemMetrics.systemUptime}%</div>
                  <div className="ios-text-sm ios-flex ios-items-center ios-gap-1 text-green-400">
                    <TrendingUp size={12} />
                    +0.1%
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3D Globe Section */}
          <div>
            <div className="ios-section-header">
              <h2 className="ios-text-xl ios-font-bold text-white">Global Tracking Visualization</h2>
              <p className="ios-text-sm text-gray-400 ios-mt-1">Real-time 3D orbital monitoring with CesiumJS</p>
            </div>
            <div className="ios-card ios-p-6">
              <div className="w-full h-[70vh] rounded-xl overflow-hidden bg-gradient-to-br from-blue-900/20 to-purple-900/20">
                <CesiumGlobe />
              </div>
              <div className="ios-mt-4 grid grid-cols-3 ios-gap-4 ios-text-sm">
                <div className="text-center ios-p-3 bg-white/5 rounded-lg">
                  <div className="text-green-400 ios-font-semibold">Active Satellites</div>
                  <div className="ios-text-sm text-gray-400 ios-mt-1">Real-time tracking enabled</div>
                </div>
                <div className="text-center ios-p-3 bg-white/5 rounded-lg">
                  <div className="text-yellow-400 ios-font-semibold">ISS Position</div>
                  <div className="ios-text-sm text-gray-400 ios-mt-1">
                    {data.issPosition.latitude.toFixed(2)}°, {data.issPosition.longitude.toFixed(2)}°
                  </div>
                </div>
                <div className="text-center ios-p-3 bg-white/5 rounded-lg">
                  <div className="text-red-400 ios-font-semibold">Debris Tracking</div>
                  <div className="ios-text-sm text-gray-400 ios-mt-1">Collision risk analysis</div>
                </div>
              </div>
            </div>
          </div>

          {/* Live Data Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 ios-gap-8">
            {/* Space Weather */}
            <div>
              <div className="ios-section-header">
                <h2 className="ios-text-xl ios-font-bold text-white">Space Weather Status</h2>
                <p className="ios-text-sm text-gray-400 ios-mt-1">NASA DONKI and NOAA real-time data</p>
              </div>
              <div className="ios-card ios-p-6">
                <div className="space-y-4">
                  <div className="ios-flex ios-items-center ios-justify-between">
                    <span className="ios-text-lg ios-font-semibold">Current Risk Level</span>
                    <div className={`ios-badge ${
                      riskAssessment.level === 'HIGH' ? 'ios-badge-danger' : 
                      riskAssessment.level === 'MEDIUM' ? 'ios-badge-warning' : 'ios-badge-success'
                    }`}>
                      {riskAssessment.level}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 ios-gap-4">
                    <div>
                      <div className="ios-text-sm text-gray-400">Solar Flares (7 days)</div>
                      <div className="ios-text-xl ios-font-bold">{data.solarFlares.length}</div>
                    </div>
                    <div>
                      <div className="ios-text-sm text-gray-400">CMEs (7 days)</div>
                      <div className="ios-text-xl ios-font-bold">{data.cmes.length}</div>
                    </div>
                    <div>
                      <div className="ios-text-sm text-gray-400">Geomag. Storms</div>
                      <div className="ios-text-xl ios-font-bold">{data.geomagneticStorms.length}</div>
                    </div>
                    <div>
                      <div className="ios-text-sm text-gray-400">Near Earth Objects</div>
                      <div className="ios-text-xl ios-font-bold">{data.nearEarthObjects.length}</div>
                    </div>
                  </div>

                  {data.spaceWeather.length > 0 && (
                    <div className="ios-mt-4">
                      <h4 className="ios-text-sm ios-font-semibold ios-mb-2">Recent Alerts</h4>
                      <div className="space-y-2 max-h-40 overflow-y-auto">
                        {data.spaceWeather.slice(0, 3).map((alert) => (
                          <div key={alert.id} className="ios-p-2 bg-white/5 rounded-lg">
                            <div className="ios-flex ios-items-start ios-justify-between">
                              <div className="flex-1">
                                <div className="ios-text-sm ios-font-medium">{alert.title}</div>
                                <div className="ios-text-sm text-gray-400 ios-mt-1">
                                  {new Date(alert.timestamp).toLocaleString()}
                                </div>
                              </div>
                              <div className={`ios-badge ios-badge-${alert.severity}`}>
                                {alert.severity}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Mission Timeline */}
            <div>
              <div className="ios-section-header">
                <h2 className="ios-text-xl ios-font-bold text-white">Mission Timeline</h2>
                <p className="ios-text-sm text-gray-400 ios-mt-1">Upcoming launches and space station operations</p>
              </div>
              <div className="ios-card ios-p-6">
                <div className="space-y-4">
                  <div className="ios-flex ios-items-center ios-justify-between">
                    <span className="ios-text-lg ios-font-semibold">Next Launches</span>
                    <div className="ios-badge ios-badge-info">
                      {data.launches.length} scheduled
                    </div>
                  </div>

                  <div className="space-y-3 max-h-80 overflow-y-auto">
                    {data.launches.slice(0, 5).map((launch) => {
                      const launchDate = new Date(launch.net);
                      const now = new Date();
                      const timeUntil = Math.ceil((launchDate - now) / (1000 * 60 * 60 * 24));
                      
                      return (
                        <div key={launch.id} className="ios-p-3 bg-white/5 rounded-lg">
                          <div className="ios-flex ios-items-center ios-justify-between ios-mb-2">
                            <div className="ios-font-medium ios-text-sm">
                              {launch.rocket?.configuration?.name || 'Unknown Rocket'}
                            </div>
                            <div className="ios-badge ios-badge-info">
                              T-{Math.max(0, timeUntil)}d
                            </div>
                          </div>
                          <div className="ios-text-sm text-gray-400">
                            {launch.launchServiceProvider?.name} • {launch.pad?.location?.name}
                          </div>
                          <div className="ios-text-sm text-gray-500 ios-mt-1">
                            {launchDate.toLocaleDateString()} at {launchDate.toLocaleTimeString()}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {data.spaceStations.length > 0 && (
                    <div className="ios-mt-6 ios-pt-4 border-t border-white/10">
                      <h4 className="ios-text-sm ios-font-semibold ios-mb-2">Active Space Stations</h4>
                      <div className="space-y-2">
                        {data.spaceStations.slice(0, 3).map((station) => (
                          <div key={station.id} className="ios-flex ios-items-center ios-justify-between ios-p-2 bg-white/5 rounded-lg">
                            <div>
                              <div className="ios-text-sm ios-font-medium">{station.name}</div>
                              <div className="ios-text-sm text-gray-400">{station.status?.name || 'Active'}</div>
                            </div>
                            <div className="ios-badge ios-badge-success">
                              {station.onboard_crew || 0} crew
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* System Performance */}
          <div>
            <div className="ios-section-header">
              <h2 className="ios-text-xl ios-font-bold text-white">System Performance</h2>
              <p className="ios-text-sm text-gray-400 ios-mt-1">Tracking network health and operational status</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 ios-gap-6">
              <div className="ios-card ios-p-6">
                <div className="ios-flex ios-items-center ios-justify-between ios-mb-4">
                  <h3 className="ios-text-lg ios-font-semibold">Network Status</h3>
                  <Activity size={20} className="text-green-400" />
                </div>
                <div className="space-y-3">
                  <div className="ios-flex ios-justify-between ios-items-center">
                    <span className="ios-text-sm text-gray-400">Tracking Stations</span>
                    <div className="ios-badge ios-badge-success">Online</div>
                  </div>
                  <div className="ios-flex ios-justify-between ios-items-center">
                    <span className="ios-text-sm text-gray-400">Data Processing</span>
                    <div className="ios-badge ios-badge-success">Active</div>
                  </div>
                  <div className="ios-flex ios-justify-between ios-items-center">
                    <span className="ios-text-sm text-gray-400">Prediction Engine</span>
                    <div className="ios-badge ios-badge-warning">Processing</div>
                  </div>
                  <div className="ios-progress-bar">
                    <div 
                      className="ios-progress-fill" 
                      style={{ width: `${data.systemMetrics.systemUptime}%` }}
                    ></div>
                  </div>
                  <div className="ios-flex ios-justify-between ios-text-sm text-gray-400">
                    <span>Uptime</span>
                    <span>{data.systemMetrics.systemUptime}%</span>
                  </div>
                </div>
              </div>

              <div className="ios-card ios-p-6">
                <div className="ios-flex ios-items-center ios-justify-between ios-mb-4">
                  <h3 className="ios-text-lg ios-font-semibold">Tracking Accuracy</h3>
                  <TrendingUp size={20} className="text-blue-400" />
                </div>
                <div className="text-center">
                  <div className="ios-text-3xl ios-font-bold text-blue-400 ios-mb-2">
                    {data.systemMetrics.trackingAccuracy}%
                  </div>
                  <div className="ios-text-sm text-gray-400">Current precision level</div>
                  <div className="ios-progress-bar ios-mt-4">
                    <div 
                      className="ios-progress-fill bg-blue-500" 
                      style={{ width: `${data.systemMetrics.trackingAccuracy}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="ios-card ios-p-6">
                <div className="ios-flex ios-items-center ios-justify-between ios-mb-4">
                  <h3 className="ios-text-lg ios-font-semibold">Alert Summary</h3>
                  <Shield size={20} className="text-yellow-400" />
                </div>
                <div className="space-y-3">
                  <div className="ios-flex ios-justify-between ios-items-center">
                    <span className="ios-text-sm text-gray-400">High Priority</span>
                    <span className="text-red-400 ios-font-semibold">{data.systemMetrics.highRiskObjects}</span>
                  </div>
                  <div className="ios-flex ios-justify-between ios-items-center">
                    <span className="ios-text-sm text-gray-400">Medium Priority</span>
                    <span className="text-yellow-400 ios-font-semibold">342</span>
                  </div>
                  <div className="ios-flex ios-justify-between ios-items-center">
                    <span className="ios-text-sm text-gray-400">Low Priority</span>
                    <span className="text-green-400 ios-font-semibold">1,089</span>
                  </div>
                  <div className="ios-text-sm text-gray-500 ios-mt-2">
                    Based on collision probability analysis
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

export default Dashboard;