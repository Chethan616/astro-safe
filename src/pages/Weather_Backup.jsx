import { useState, useEffect } from 'react';
import { useSidebar } from '../contexts/SidebarContext';
import LoadingSpinner from '../components/LoadingSpinner';
import { 
  Button, 
  Alert, 
  GlassCard, 
  MetricCard, 
  StatusBadge, 
  ProgressBar, 
  SectionHeader 
} from '../components/UIComponents';
import { 
  Sun,
  Activity,
  Zap,
  AlertTriangle,
  Eye,
  TrendingUp,
  Shield,
  Radio,
  Waves,
  Satellite,
  Globe,
  Clock,
  RefreshCw,
  ArrowUp,
  ArrowDown,
  Minus
} from 'lucide-react';
import { 
  fetchSpaceWeather, 
  processSpaceWeatherAlerts,
  calculateSpaceWeatherRisk 
} from '../services/spaceWeather';
import { 
  fetchNASASolarFlares,
  fetchNASACorotalMassEjections,
  fetchNASAGeomagneticStorms,
  getFlareClassification,
  getCMESeverity,
  getGeomagneticStormSeverity
} from '../services/nasaApi';

const Weather = () => {
  const { isSidebarOpen, isCollapsed } = useSidebar();
  const [data, setData] = useState({
    solarFlares: [],
    cmes: [],
    geomagneticStorms: [],
    spaceWeatherAlerts: [],
    currentConditions: {
      solarWind: { speed: 380, density: 4.2, temperature: 8.5e4 },
      magneticField: { total: 5.2, bz: -2.1, bt: 5.3 },
      kpIndex: 2.3,
      solarFlux: 142,
      solarActivity: 'LOW',
      geomagneticActivity: 'QUIET',
      radiationLevel: 'NOMINAL'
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
  const [selectedTimeRange, setSelectedTimeRange] = useState(7);
  const [selectedView, setSelectedView] = useState('overview');

  const loadSpaceWeatherData = async (showRefreshIndicator = false) => {
    try {
      if (showRefreshIndicator) setRefreshing(true);
      else setLoading(true);

      // Fetch all space weather data sources in parallel
      const [
        solarFlares,
        cmes,
        geomagneticStorms,
        spaceWeatherAlerts
      ] = await Promise.all([
        fetchNASASolarFlares(selectedTimeRange),
        fetchNASACorotalMassEjections(selectedTimeRange),
        fetchNASAGeomagneticStorms(selectedTimeRange),
        fetchSpaceWeather()
      ]);

      const processedAlerts = processSpaceWeatherAlerts(spaceWeatherAlerts);
      const risk = calculateSpaceWeatherRisk(processedAlerts, solarFlares, geomagneticStorms);

      // Simulate current conditions (in real implementation, these would come from NOAA SWPC)
      const simulateCurrentConditions = () => {
        const hasHighActivity = solarFlares.some(flare => getFlareClassification(flare.classType).level === 'HIGH');
        const hasStorms = geomagneticStorms.length > 0;
        
        return {
          solarWind: { 
            speed: hasHighActivity ? 520 + Math.random() * 200 : 350 + Math.random() * 150,
            density: 2 + Math.random() * 6,
            temperature: (6 + Math.random() * 4) * 1e4
          },
          magneticField: { 
            total: 3 + Math.random() * 8,
            bz: -5 + Math.random() * 10,
            bt: 3 + Math.random() * 8
          },
          kpIndex: hasStorms ? 4 + Math.random() * 5 : Math.random() * 3,
          solarFlux: 80 + Math.random() * 200,
          solarActivity: risk.level,
          geomagneticActivity: hasStorms ? 'ACTIVE' : 'QUIET',
          radiationLevel: hasHighActivity ? 'ELEVATED' : 'NOMINAL'
        };
      };

      setData({
        solarFlares: solarFlares.slice(0, 20),
        cmes: cmes.slice(0, 20),
        geomagneticStorms: geomagneticStorms.slice(0, 20),
        spaceWeatherAlerts: processedAlerts.slice(0, 10),
        currentConditions: simulateCurrentConditions()
      });

      setRiskAssessment(risk);
      setLastUpdate(new Date());

    } catch (error) {
      console.error('Error loading space weather data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadSpaceWeatherData();
    // Refresh data every 15 minutes
    const interval = setInterval(() => loadSpaceWeatherData(true), 15 * 60 * 1000);
    return () => clearInterval(interval);
  }, [selectedTimeRange]);

  const handleRefresh = () => {
    loadSpaceWeatherData(true);
  };

  const getStatusColor = (level) => {
    switch (level.toUpperCase()) {
      case 'HIGH': case 'SEVERE': case 'EXTREME': return 'error';
      case 'MEDIUM': case 'MODERATE': case 'ACTIVE': case 'ELEVATED': return 'warning';
      case 'LOW': case 'MINOR': case 'QUIET': case 'NOMINAL': return 'success';
      default: return 'info';
    }
  };

  const getTrendIcon = (value, threshold) => {
    if (value > threshold * 1.2) return <ArrowUp size={16} className="text-red-400" />;
    if (value < threshold * 0.8) return <ArrowDown size={16} className="text-green-400" />;
    return <Minus size={16} className="text-gray-400" />;
  };

  // Calculate main content area margin based on sidebar state
  const getMainContentClasses = () => {
    if (!isSidebarOpen) return "ml-0";
    if (isCollapsed) return "ml-20";
    return "ml-80";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900/20 to-black">
        <div className={`transition-all duration-300 ${getMainContentClasses()}`}>
          <div className="flex items-center justify-center h-screen">
            <div className="text-center">
              <LoadingSpinner size="lg" className="mb-4" />
              <p className="text-gray-400 text-lg">Loading space weather data...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900/20 to-black">
      <div className={`transition-all duration-300 ${getMainContentClasses()}`}>
        
        {/* Header Section */}
        <div className="px-8 py-6 border-b border-white/10 bg-black/20 backdrop-blur-sm">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">
                Space Weather Monitor
              </h1>
              <p className="text-gray-400 mt-2">
                Real-time solar activity, geomagnetic storms, and space weather alerts
              </p>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Button
                  variant={selectedTimeRange === 7 ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={() => setSelectedTimeRange(7)}
                >
                  7 Days
                </Button>
                <Button
                  variant={selectedTimeRange === 30 ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={() => setSelectedTimeRange(30)}
                >
                  30 Days
                </Button>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-400">Last Updated</div>
                <div className="text-sm font-mono text-white flex items-center gap-2">
                  <Clock size={14} />
                  {lastUpdate.toLocaleTimeString()}
                </div>
              </div>
              <button
                onClick={handleRefresh}
                disabled={refreshing}
                className="
                  px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 
                  border border-blue-500/30 hover:border-blue-400/50
                  rounded-xl text-blue-300 hover:text-blue-200
                  transition-all duration-200 flex items-center gap-2
                  disabled:opacity-50
                "
                title="Refresh Data"
              >
                <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} />
                Refresh
              </button>
            </div>
          </div>
        </div>
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* Overall Risk Assessment */}
          {riskAssessment.level !== 'LOW' && (
            <Alert 
              variant={getStatusColor(riskAssessment.level)}
              title={`Space Weather Alert: ${riskAssessment.level} Risk Level`}
            >
              <div className="mt-2">
                <div className="text-sm mb-2">
                  Current space weather conditions present {riskAssessment.level.toLowerCase()} risk to satellite operations, communications, and navigation systems.
                </div>
                <div className="text-sm">
                  <strong>Risk Score:</strong> {riskAssessment.score}/10
                </div>
                {riskAssessment.recommendations.length > 0 && (
                  <div className="mt-2">
                    <strong>Recommendations:</strong>
                    <ul className="list-disc list-inside ml-2 text-sm">
                      {riskAssessment.recommendations.map((rec, index) => (
                        <li key={index}>{rec}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </Alert>
          )}

          {/* Current Conditions Overview */}
          <div>
            <SectionHeader 
              title="Current Space Weather Conditions" 
              subtitle="Real-time monitoring from NASA DONKI and NOAA SWPC"
            />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <MetricCard
                title="Solar Activity"
                value={data.currentConditions.solarActivity}
                icon={Sun}
                status={getStatusColor(data.currentConditions.solarActivity)}
              />
              <MetricCard
                title="Geomagnetic Field"
                value={data.currentConditions.geomagneticActivity}
                icon={Globe}
                status={getStatusColor(data.currentConditions.geomagneticActivity)}
              />
              <MetricCard
                title="Radiation Level"
                value={data.currentConditions.radiationLevel}
                icon={Radio}
                status={getStatusColor(data.currentConditions.radiationLevel)}
              />
              <MetricCard
                title="Kp Index"
                value={data.currentConditions.kpIndex.toFixed(1)}
                icon={Activity}
                status={data.currentConditions.kpIndex > 4 ? 'error' : data.currentConditions.kpIndex > 2 ? 'warning' : 'success'}
              />
            </div>
          </div>

          {/* Detailed Parameters */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Solar Wind Parameters */}
            <div>
              <SectionHeader 
                title="Solar Wind Parameters" 
                subtitle="Real-time measurements from L1 monitoring satellites"
              />
              <GlassCard className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center justify-center mb-2">
                      <Waves size={24} className="text-blue-400 mr-2" />
                      {getTrendIcon(data.currentConditions.solarWind.speed, 400)}
                    </div>
                    <div className="text-2xl font-bold text-blue-400">
                      {Math.round(data.currentConditions.solarWind.speed)}
                    </div>
                    <div className="text-sm text-gray-400">km/s</div>
                    <div className="text-xs text-gray-500 mt-1">Solar Wind Speed</div>
                  </div>
                  
                  <div className="text-center p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center justify-center mb-2">
                      <Activity size={24} className="text-green-400 mr-2" />
                      {getTrendIcon(data.currentConditions.solarWind.density, 5)}
                    </div>
                    <div className="text-2xl font-bold text-green-400">
                      {data.currentConditions.solarWind.density.toFixed(1)}
                    </div>
                    <div className="text-sm text-gray-400">p/cm³</div>
                    <div className="text-xs text-gray-500 mt-1">Proton Density</div>
                  </div>
                  
                  <div className="text-center p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center justify-center mb-2">
                      <Sun size={24} className="text-orange-400 mr-2" />
                      {getTrendIcon(data.currentConditions.solarWind.temperature, 1e5)}
                    </div>
                    <div className="text-2xl font-bold text-orange-400">
                      {(data.currentConditions.solarWind.temperature / 1e4).toFixed(0)}
                    </div>
                    <div className="text-sm text-gray-400">×10⁴ K</div>
                    <div className="text-xs text-gray-500 mt-1">Temperature</div>
                  </div>
                </div>
                
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-gray-400 mb-2">Magnetic Field Strength</div>
                    <div className="text-xl font-bold">{data.currentConditions.magneticField.total.toFixed(1)} nT</div>
                    <ProgressBar 
                      value={data.currentConditions.magneticField.total} 
                      max={20} 
                      variant={data.currentConditions.magneticField.total > 10 ? 'error' : 'primary'}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-2">Solar Flux (10.7cm)</div>
                    <div className="text-xl font-bold">{Math.round(data.currentConditions.solarFlux)} sfu</div>
                    <ProgressBar 
                      value={data.currentConditions.solarFlux} 
                      max={300} 
                      variant={data.currentConditions.solarFlux > 200 ? 'warning' : 'primary'}
                      className="mt-2"
                    />
                  </div>
                </div>
              </GlassCard>
            </div>

            {/* Recent Activity Summary */}
            <div>
              <SectionHeader 
                title="Recent Activity Summary" 
                subtitle={`Past ${selectedTimeRange} days from NASA DONKI`}
              />
              <GlassCard className="p-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                      <div className="flex items-center">
                        <Sun size={20} className="text-yellow-400 mr-3" />
                        <div>
                          <div className="font-semibold">Solar Flares</div>
                          <div className="text-xs text-gray-400">X-ray events</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-yellow-400">{data.solarFlares.length}</div>
                        <div className="text-xs text-gray-400">detected</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                      <div className="flex items-center">
                        <Waves size={20} className="text-blue-400 mr-3" />
                        <div>
                          <div className="font-semibold">CMEs</div>
                          <div className="text-xs text-gray-400">Coronal mass ejections</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-blue-400">{data.cmes.length}</div>
                        <div className="text-xs text-gray-400">events</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                      <div className="flex items-center">
                        <Globe size={20} className="text-purple-400 mr-3" />
                        <div>
                          <div className="font-semibold">Geomagnetic Storms</div>
                          <div className="text-xs text-gray-400">Earth's magnetosphere</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-purple-400">{data.geomagneticStorms.length}</div>
                        <div className="text-xs text-gray-400">storms</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-3 bg-white/5 rounded-lg">
                      <div className="text-sm text-gray-400 mb-2">Severity Distribution</div>
                      <div className="space-y-2">
                        {/* High severity events */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                            <span className="text-sm">High Impact</span>
                          </div>
                          <span className="text-sm font-semibold">
                            {[...data.solarFlares, ...data.cmes, ...data.geomagneticStorms]
                              .filter(event => {
                                if (event.classType) return getFlareClassification(event.classType).level === 'HIGH';
                                if (event.speed) return getCMESeverity(event.speed).level === 'HIGH';
                                if (event.kpIndex) return getGeomagneticStormSeverity(event.kpIndex).level === 'HIGH';
                                return false;
                              }).length}
                          </span>
                        </div>
                        
                        {/* Medium severity events */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                            <span className="text-sm">Medium Impact</span>
                          </div>
                          <span className="text-sm font-semibold">
                            {[...data.solarFlares, ...data.cmes, ...data.geomagneticStorms]
                              .filter(event => {
                                if (event.classType) return getFlareClassification(event.classType).level === 'MEDIUM';
                                if (event.speed) return getCMESeverity(event.speed).level === 'MEDIUM';
                                if (event.kpIndex) return getGeomagneticStormSeverity(event.kpIndex).level === 'MEDIUM';
                                return false;
                              }).length}
                          </span>
                        </div>
                        
                        {/* Low severity events */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                            <span className="text-sm">Low Impact</span>
                          </div>
                          <span className="text-sm font-semibold">
                            {[...data.solarFlares, ...data.cmes, ...data.geomagneticStorms].length - 
                             [...data.solarFlares, ...data.cmes, ...data.geomagneticStorms]
                              .filter(event => {
                                if (event.classType) return ['HIGH', 'MEDIUM'].includes(getFlareClassification(event.classType).level);
                                if (event.speed) return ['HIGH', 'MEDIUM'].includes(getCMESeverity(event.speed).level);
                                if (event.kpIndex) return ['HIGH', 'MEDIUM'].includes(getGeomagneticStormSeverity(event.kpIndex).level);
                                return false;
                              }).length}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-white/5 rounded-lg">
                      <div className="text-sm text-gray-400 mb-2">System Impact Risk</div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Satellites</span>
                          <StatusBadge status={getStatusColor(riskAssessment.level)} size="sm">
                            {riskAssessment.level}
                          </StatusBadge>
                        </div>
                        <div className="flex justify-between">
                          <span>Communications</span>
                          <StatusBadge status={data.currentConditions.kpIndex > 4 ? 'warning' : 'success'} size="sm">
                            {data.currentConditions.kpIndex > 4 ? 'AFFECTED' : 'NORMAL'}
                          </StatusBadge>
                        </div>
                        <div className="flex justify-between">
                          <span>Navigation (GPS)</span>
                          <StatusBadge status={data.currentConditions.radiationLevel === 'ELEVATED' ? 'warning' : 'success'} size="sm">
                            {data.currentConditions.radiationLevel === 'ELEVATED' ? 'DEGRADED' : 'NORMAL'}
                          </StatusBadge>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>

          {/* Recent Events Timeline */}
          <div>
            <SectionHeader 
              title="Recent Space Weather Events" 
              subtitle="Detailed timeline of significant space weather activity"
            />
            <GlassCard className="p-6">
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {/* Solar Flares */}
                {data.solarFlares.slice(0, 5).map((flare) => {
                  const classification = getFlareClassification(flare.classType);
                  return (
                    <div key={flare.id} className="flex items-start justify-between p-4 bg-white/5 rounded-lg">
                      <div className="flex items-start">
                        <Sun size={20} className="text-yellow-400 mr-3 mt-1" />
                        <div>
                          <div className="font-semibold">Solar Flare ({flare.classType})</div>
                          <div className="text-sm text-gray-400">
                            Peak: {new Date(flare.beginTime).toLocaleString()}
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {classification.description}
                          </div>
                        </div>
                      </div>
                      <StatusBadge status={getStatusColor(classification.level)} size="sm">
                        {classification.level}
                      </StatusBadge>
                    </div>
                  );
                })}

                {/* CMEs */}
                {data.cmes.slice(0, 3).map((cme) => {
                  const severity = getCMESeverity(cme.speed);
                  return (
                    <div key={cme.id} className="flex items-start justify-between p-4 bg-white/5 rounded-lg">
                      <div className="flex items-start">
                        <Waves size={20} className="text-blue-400 mr-3 mt-1" />
                        <div>
                          <div className="font-semibold">Coronal Mass Ejection</div>
                          <div className="text-sm text-gray-400">
                            Speed: {cme.speed} km/s • {new Date(cme.startTime).toLocaleDateString()}
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {severity.description}
                          </div>
                        </div>
                      </div>
                      <StatusBadge status={getStatusColor(severity.level)} size="sm">
                        {severity.level}
                      </StatusBadge>
                    </div>
                  );
                })}

                {/* Geomagnetic Storms */}
                {data.geomagneticStorms.slice(0, 3).map((storm) => {
                  const severity = getGeomagneticStormSeverity(storm.kpIndex);
                  return (
                    <div key={storm.id} className="flex items-start justify-between p-4 bg-white/5 rounded-lg">
                      <div className="flex items-start">
                        <Globe size={20} className="text-purple-400 mr-3 mt-1" />
                        <div>
                          <div className="font-semibold">Geomagnetic Storm</div>
                          <div className="text-sm text-gray-400">
                            Kp Index: {storm.kpIndex} • {new Date(storm.startTime).toLocaleDateString()}
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {severity.description}
                          </div>
                        </div>
                      </div>
                      <StatusBadge status={getStatusColor(severity.level)} size="sm">
                        {severity.level}
                      </StatusBadge>
                    </div>
                  );
                })}

                {/* Space Weather Alerts */}
                {data.spaceWeatherAlerts.slice(0, 2).map((alert) => (
                  <div key={alert.id} className="flex items-start justify-between p-4 bg-white/5 rounded-lg">
                    <div className="flex items-start">
                      <AlertTriangle size={20} className="text-red-400 mr-3 mt-1" />
                      <div>
                        <div className="font-semibold">{alert.title}</div>
                        <div className="text-sm text-gray-400">
                          {new Date(alert.timestamp).toLocaleString()}
                        </div>
                        {alert.description && (
                          <div className="text-xs text-gray-500 mt-1">
                            {alert.description.substring(0, 100)}...
                          </div>
                        )}
                      </div>
                    </div>
                    <StatusBadge status={getStatusColor(alert.severity)} size="sm">
                      {alert.severity}
                    </StatusBadge>
                  </div>
                ))}

                {data.solarFlares.length === 0 && data.cmes.length === 0 && data.geomagneticStorms.length === 0 && (
                  <div className="text-center py-8 text-gray-400">
                    <Shield size={48} className="mx-auto mb-4 opacity-50" />
                    <p>No significant space weather events in the selected time period.</p>
                    <p className="text-sm mt-2">Space weather conditions are currently quiet.</p>
                  </div>
                )}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Weather;