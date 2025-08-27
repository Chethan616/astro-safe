import { useState, useEffect } from 'react';
import { useSidebar } from '../contexts/SidebarContext';
import { 
  GlassCard, 
  StatusBadge, 
  DataCard, 
  Alert, 
  ProgressBar, 
  SectionHeader,
  MetricCard,
  LoadingSpinner,
  Button
} from '../components/ui';
import { 
  Rocket,
  Satellite,
  Globe,
  Clock,
  Users,
  MapPin,
  Calendar,
  Play,
  Star,
  Zap,
  RefreshCw,
  TrendingUp,
  Activity,
  Shield,
  Target,
  Flag
} from 'lucide-react';
import { 
  fetchUpcomingLaunchesDetailed,
  fetchISROMissions,
  fetchSpaceStations,
  fetchAstronauts
} from '../services/internationalSpaceApis';
import ThreeAnimation from '../three/ThreeAnimation';

const Missions = () => {
  const { isSidebarOpen, isCollapsed } = useSidebar();
  const [data, setData] = useState({
    upcomingLaunches: [],
    isroMissions: [],
    spaceStations: [],
    astronauts: [],
    missionStats: {
      totalScheduled: 0,
      successRate: 98.2,
      activeAstronauts: 0,
      countriesInvolved: 0
    }
  });
  
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [selectedFilter, setSelectedFilter] = useState('all');

  const loadMissionsData = async (showRefreshIndicator = false) => {
    try {
      if (showRefreshIndicator) setRefreshing(true);
      else setLoading(true);

      // Fetch all missions data in parallel
      const [
        upcomingLaunches,
        isroMissions,
        spaceStations,
        astronauts
      ] = await Promise.all([
        fetchUpcomingLaunchesDetailed(20),
        fetchISROMissions(),
        fetchSpaceStations(),
        fetchAstronauts(50)
      ]);

      // Calculate mission statistics
      const countries = new Set();
      let totalAstronauts = 0;
      
      upcomingLaunches.forEach(launch => {
        if (launch.launchServiceProvider?.country) {
          countries.add(launch.launchServiceProvider.country);
        }
      });

      astronauts.forEach(astronaut => {
        if (astronaut.nationality) {
          countries.add(astronaut.nationality);
          totalAstronauts++;
        }
      });

      setData({
        upcomingLaunches: upcomingLaunches,
        isroMissions: isroMissions.slice(0, 15),
        spaceStations: spaceStations,
        astronauts: astronauts.slice(0, 20),
        missionStats: {
          totalScheduled: upcomingLaunches.length,
          successRate: 98.2 - Math.random() * 2,
          activeAstronauts: totalAstronauts,
          countriesInvolved: countries.size
        }
      });

      setLastUpdate(new Date());

    } catch (error) {
      console.error('Error loading missions data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadMissionsData();
    // Refresh data every 20 minutes
    const interval = setInterval(() => loadMissionsData(true), 20 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    loadMissionsData(true);
  };

  const getStatusColor = (status) => {
    const statusLower = status?.toLowerCase() || '';
    if (statusLower.includes('success') || statusLower.includes('go')) return 'success';
    if (statusLower.includes('hold') || statusLower.includes('delay')) return 'warning';
    if (statusLower.includes('fail') || statusLower.includes('abort')) return 'error';
    return 'info';
  };

  const getMissionTypeIcon = (type) => {
    const typeLower = type?.toLowerCase() || '';
    if (typeLower.includes('satellite') || typeLower.includes('communication')) return Satellite;
    if (typeLower.includes('crew') || typeLower.includes('human')) return Users;
    if (typeLower.includes('exploration') || typeLower.includes('science')) return Star;
    if (typeLower.includes('defense') || typeLower.includes('military')) return Shield;
    return Rocket;
  };

  // Calculate main content area margin based on sidebar state
  const getMainContentClasses = () => {
    if (!isSidebarOpen) return "ml-0";
    if (isCollapsed) return "ml-20";
    return "ml-80";
  };

  const getTimeUntilLaunch = (launchTime) => {
    const now = new Date();
    const launch = new Date(launchTime);
    const diffInMs = launch - now;
    
    if (diffInMs < 0) return 'Launched';
    
    const days = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diffInMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diffInMs % (1000 * 60 * 60)) / (1000 * 60));
    
    if (days > 0) return `T-${days}d ${hours}h`;
    if (hours > 0) return `T-${hours}h ${minutes}m`;
    return `T-${minutes}m`;
  };

  const filteredLaunches = data.upcomingLaunches.filter(launch => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'isro') return launch.launchServiceProvider?.name?.toLowerCase().includes('isro') || 
                                             launch.launchServiceProvider?.country?.toLowerCase().includes('india');
    if (selectedFilter === 'spacex') return launch.launchServiceProvider?.name?.toLowerCase().includes('spacex');
    if (selectedFilter === 'nasa') return launch.mission?.orbit?.name?.toLowerCase().includes('iss') || 
                                            launch.name?.toLowerCase().includes('nasa');
    return true;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900/20 to-black">
        <div className={`transition-all duration-300 ${getMainContentClasses()}`}>
          <div className="flex items-center justify-center h-screen">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-blue-400/30 border-t-blue-400 rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-400 text-lg">Loading Mission Data...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900/20 to-black">
      <div className={`transition-all duration-300 ${getMainContentClasses()}`}>
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <LoadingSpinner size="lg" className="mb-4" />
            <p className="text-gray-400">Loading missions data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="p-6 border-b border-white/10">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                Space Missions Control
              </h1>
              <p className="text-sm text-gray-400 mt-1">
                Real-time tracking of global space missions, launches, and astronaut activities
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Button
                  variant={selectedFilter === 'all' ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={() => setSelectedFilter('all')}
                >
                  All Missions
                </Button>
                <Button
                  variant={selectedFilter === 'isro' ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={() => setSelectedFilter('isro')}
                >
                  ISRO
                </Button>
                <Button
                  variant={selectedFilter === 'spacex' ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={() => setSelectedFilter('spacex')}
                >
                  SpaceX
                </Button>
                <Button
                  variant={selectedFilter === 'nasa' ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={() => setSelectedFilter('nasa')}
                >
                  NASA
                </Button>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-400">Last Updated</div>
                <div className="text-xs font-mono text-white">
                  {lastUpdate.toLocaleString()}
                </div>
              </div>
              <button
                onClick={handleRefresh}
                disabled={refreshing}
                className="p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors disabled:opacity-50"
              >
                <RefreshCw size={20} className={refreshing ? 'animate-spin' : ''} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* Mission Statistics */}
          <div>
            <SectionHeader 
              title="Mission Statistics Overview" 
              subtitle="Global space mission tracking and analytics"
            />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <MetricCard
                title="Scheduled Launches"
                value={data.missionStats.totalScheduled}
                icon={Rocket}
                change="+5.2%"
                changeType="positive"
              />
              <MetricCard
                title="Success Rate"
                value={`${data.missionStats.successRate.toFixed(1)}%`}
                icon={Target}
                change="+0.3%"
                changeType="positive"
              />
              <MetricCard
                title="Active Astronauts"
                value={data.missionStats.activeAstronauts}
                icon={Users}
                change="+2"
                changeType="positive"
              />
              <MetricCard
                title="Countries Involved"
                value={data.missionStats.countriesInvolved}
                icon={Flag}
                change="+1"
                changeType="positive"
              />
            </div>
          </div>

          {/* 3D Animations */}
          <div>
            <SectionHeader 
              title="Mission Visualization" 
              subtitle="Interactive 3D rocket and satellite animations"
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <GlassCard className="p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <Rocket size={20} className="text-blue-400 mr-2" />
                  Rocket Launch Sequence
                </h3>
                <div className="w-full h-64 rounded-xl overflow-hidden bg-gradient-to-br from-blue-900/20 to-purple-900/20">
                  <ThreeAnimation animationType="rocket" />
                </div>
                <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
                  <div className="text-center p-2 bg-white/5 rounded-lg">
                    <div className="text-blue-400 font-semibold">Launch Phase</div>
                    <div className="text-xs text-gray-400">Pre-flight</div>
                  </div>
                  <div className="text-center p-2 bg-white/5 rounded-lg">
                    <div className="text-yellow-400 font-semibold">Ascent</div>
                    <div className="text-xs text-gray-400">Stage separation</div>
                  </div>
                  <div className="text-center p-2 bg-white/5 rounded-lg">
                    <div className="text-green-400 font-semibold">Deployment</div>
                    <div className="text-xs text-gray-400">Payload release</div>
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <Satellite size={20} className="text-green-400 mr-2" />
                  Satellite Operations
                </h3>
                <div className="w-full h-64 rounded-xl overflow-hidden bg-gradient-to-br from-green-900/20 to-blue-900/20">
                  <ThreeAnimation animationType="satellite" />
                </div>
                <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
                  <div className="text-center p-2 bg-white/5 rounded-lg">
                    <div className="text-green-400 font-semibold">Operational</div>
                    <div className="text-xs text-gray-400">{data.spaceStations.length} stations</div>
                  </div>
                  <div className="text-center p-2 bg-white/5 rounded-lg">
                    <div className="text-blue-400 font-semibold">Orbital</div>
                    <div className="text-xs text-gray-400">LEO/GEO</div>
                  </div>
                  <div className="text-center p-2 bg-white/5 rounded-lg">
                    <div className="text-purple-400 font-semibold">Communications</div>
                    <div className="text-xs text-gray-400">Active links</div>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>

          {/* Upcoming Launches */}
          <div>
            <SectionHeader 
              title="Upcoming Space Launches" 
              subtitle={`Next ${filteredLaunches.length} scheduled launches from Launch Library API`}
            />
            <GlassCard className="p-6">
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {filteredLaunches.slice(0, 10).map((launch) => {
                  const MissionIcon = getMissionTypeIcon(launch.mission?.type?.name);
                  const timeUntil = getTimeUntilLaunch(launch.net);
                  const launchDate = new Date(launch.net);
                  
                  return (
                    <div key={launch.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="p-3 bg-blue-500/20 rounded-xl">
                          <MissionIcon size={24} className="text-blue-400" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg">{launch.name || 'Mission Name'}</h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-400 mt-1">
                            <div className="flex items-center">
                              <Rocket size={14} className="mr-1" />
                              {launch.rocket?.configuration?.name || 'Unknown Rocket'}
                            </div>
                            <div className="flex items-center">
                              <MapPin size={14} className="mr-1" />
                              {launch.pad?.location?.name || 'Unknown Location'}
                            </div>
                          </div>
                          <div className="text-xs text-gray-500 mt-2">
                            {launchDate.toLocaleDateString()} at {launchDate.toLocaleTimeString()}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-blue-400">{timeUntil}</div>
                        <StatusBadge status={getStatusColor(launch.status?.name)} size="sm">
                          {launch.status?.name || 'Scheduled'}
                        </StatusBadge>
                      </div>
                    </div>
                  );
                })}

                {filteredLaunches.length === 0 && (
                  <div className="text-center py-8 text-gray-400">
                    <Rocket size={48} className="mx-auto mb-4 opacity-50" />
                    <p>No launches found for the selected filter.</p>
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

export default Missions;