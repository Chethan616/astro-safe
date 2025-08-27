// Enhanced NASA API Service
import axios from 'axios';

// NASA API Configuration
const NASA_BASE_URL = 'https://api.nasa.gov';
const NASA_API_KEY = import.meta.env.VITE_NASA_API_KEY || 'DEMO_KEY';

// Create axios instance with default config
const nasaApi = axios.create({
  baseURL: NASA_BASE_URL,
  timeout: 10000,
  params: {
    api_key: NASA_API_KEY
  }
});

// NASA DONKI (Space Weather Database Of Notifications, Knowledge, Information)
export const fetchNASASolarFlares = async (startDate = null, endDate = null) => {
  try {
    const start = startDate || new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const end = endDate || new Date().toISOString().split('T')[0];
    
    const response = await nasaApi.get('/DONKI/FLR', {
      params: {
        startDate: start,
        endDate: end
      }
    });
    
    return response.data.map(flare => ({
      id: flare.flrID,
      beginTime: flare.beginTime,
      peakTime: flare.peakTime,
      endTime: flare.endTime,
      classType: flare.classType,
      sourceLocation: flare.sourceLocation,
      note: flare.note,
      severity: getFlaresSeverity(flare.classType),
      instruments: flare.instruments
    }));
  } catch (error) {
    console.error('Error fetching NASA solar flares:', error);
    // Return fallback data when API fails
    return [
      {
        id: 'demo-flare-1',
        beginTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        peakTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 3600000).toISOString(),
        endTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 7200000).toISOString(),
        classType: 'M2.1',
        sourceLocation: 'N15E23',
        note: 'Demo solar flare data (API unavailable)',
        severity: getFlaresSeverity('M2.1'),
        instruments: [{ displayName: 'GOES-16' }]
      },
      {
        id: 'demo-flare-2',
        beginTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        peakTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 + 1800000).toISOString(),
        endTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 + 3600000).toISOString(),
        classType: 'C5.7',
        sourceLocation: 'S08W45',
        note: 'Demo solar flare data (API unavailable)',
        severity: getFlaresSeverity('C5.7'),
        instruments: [{ displayName: 'GOES-17' }]
      }
    ];
  }
};

export const fetchNASACorotalMassEjections = async (startDate = null, endDate = null) => {
  try {
    const start = startDate || new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const end = endDate || new Date().toISOString().split('T')[0];
    
    const response = await nasaApi.get('/DONKI/CME', {
      params: {
        startDate: start,
        endDate: end
      }
    });
    
    return response.data.map(cme => ({
      id: cme.activityID,
      startTime: cme.startTime,
      sourceLocation: cme.sourceLocation,
      note: cme.note,
      instruments: cme.instruments,
      speed: cme.cmeAnalyses?.[0]?.speed || 400, // Use first analysis or default speed
      cmeAnalyses: cme.cmeAnalyses?.map(analysis => ({
        speed: analysis.speed,
        type: analysis.type,
        isMostAccurate: analysis.isMostAccurate,
        note: analysis.note
      })) || []
    }));
  } catch (error) {
    console.error('Error fetching NASA CMEs:', error);
    // Return fallback data when API fails
    return [
      {
        id: 'demo-cme-1',
        startTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        sourceLocation: 'N12W34',
        note: 'Demo CME data (API unavailable)',
        instruments: [{ displayName: 'LASCO C2' }],
        speed: 650,
        cmeAnalyses: [{
          speed: 650,
          type: 'C',
          isMostAccurate: true,
          note: 'Fast CME with potential Earth impact'
        }]
      },
      {
        id: 'demo-cme-2',
        startTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        sourceLocation: 'S15E20',
        note: 'Demo CME data (API unavailable)',
        instruments: [{ displayName: 'LASCO C3' }],
        speed: 380,
        cmeAnalyses: [{
          speed: 380,
          type: 'C',
          isMostAccurate: true,
          note: 'Moderate speed CME'
        }]
      }
    ];
  }
};

export const fetchNASAGeomagneticStorms = async (startDate = null, endDate = null) => {
  try {
    const start = startDate || new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const end = endDate || new Date().toISOString().split('T')[0];
    
    const response = await nasaApi.get('/DONKI/GST', {
      params: {
        startDate: start,
        endDate: end
      }
    });
    
    return response.data.map(storm => ({
      id: storm.gstID,
      startTime: storm.startTime,
      allKpIndex: storm.allKpIndex,
      maxKpIndex: storm.allKpIndex?.reduce((max, kp) => 
        kp.kpIndex > max ? kp.kpIndex : max, 0) || 0,
      note: storm.note,
      instruments: storm.instruments
    }));
  } catch (error) {
    console.error('Error fetching NASA geomagnetic storms:', error);
    // Return fallback data when API fails
    return [
      {
        id: 'demo-gst-1',
        startTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        allKpIndex: [
          { kpIndex: 4.0, observedTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
          { kpIndex: 5.0, observedTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 + 3600000).toISOString() },
          { kpIndex: 3.7, observedTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 + 7200000).toISOString() }
        ],
        maxKpIndex: 5.0,
        note: 'Demo geomagnetic storm data (API unavailable)',
        instruments: [{ displayName: 'ACE' }]
      }
    ];
  }
};

export const fetchNASANEOWS = async () => {
  try {
    const response = await nasaApi.get('/neo/rest/v1/feed/today');
    
    return {
      elementCount: response.data.element_count,
      nearEarthObjects: Object.values(response.data.near_earth_objects).flat().map(neo => ({
        id: neo.id,
        name: neo.name,
        estimatedDiameter: neo.estimated_diameter.kilometers,
        isPotentiallyHazardous: neo.is_potentially_hazardous_asteroid,
        closeApproachData: neo.close_approach_data.map(approach => ({
          closeApproachDate: approach.close_approach_date,
          relativeVelocity: approach.relative_velocity.kilometers_per_second,
          missDistance: approach.miss_distance.kilometers,
          orbitingBody: approach.orbiting_body
        }))
      }))
    };
  } catch (error) {
    console.error('Error fetching NASA NEOWS data:', error);
    return { elementCount: 0, nearEarthObjects: [] };
  }
};

export const fetchNASAAPOD = async () => {
  try {
    const response = await nasaApi.get('/planetary/apod');
    return {
      title: response.data.title,
      explanation: response.data.explanation,
      url: response.data.url,
      mediaType: response.data.media_type,
      date: response.data.date
    };
  } catch (error) {
    console.error('Error fetching NASA APOD:', error);
    return null;
  }
};

// NASA TLE Data
export const fetchNASATLEData = async (satelliteId = '25544') => {
  try {
    // Note: NASA doesn't provide TLE directly, using CelesTrak as alternative
    const response = await axios.get(`https://celestrak.com/NORAD/elements/gp.php?CATNR=${satelliteId}&FORMAT=json`);
    return response.data;
  } catch (error) {
    console.error('Error fetching TLE data:', error);
    return null;
  }
};

// Helper function to determine flare severity
const getFlaresSeverity = (classType) => {
  if (!classType) return 'low';
  
  const firstChar = classType.charAt(0).toUpperCase();
  switch (firstChar) {
    case 'X':
      return 'critical';
    case 'M':
      return 'high';
    case 'C':
      return 'medium';
    case 'B':
    case 'A':
    default:
      return 'low';
  }
};

// Flare classification helper
export const getFlareClassification = (classType) => {
  if (!classType) return { level: 'LOW', description: 'Minor flare activity' };
  
  const firstChar = classType.charAt(0).toUpperCase();
  const number = parseFloat(classType.slice(1)) || 1;
  
  switch (firstChar) {
    case 'X':
      return {
        level: 'HIGH',
        description: `Major X-class flare (X${number}). Can cause planet-wide radio blackouts and long-lasting radiation storms.`
      };
    case 'M':
      return {
        level: number >= 5 ? 'HIGH' : 'MEDIUM',
        description: `${number >= 5 ? 'Strong' : 'Moderate'} M-class flare (M${number}). Can cause brief radio blackouts and minor radiation storms.`
      };
    case 'C':
      return {
        level: 'LOW',
        description: `Small C-class flare (C${number}). Minimal impact on Earth, mainly affects polar regions.`
      };
    case 'B':
    case 'A':
    default:
      return {
        level: 'LOW',
        description: `Minor background flare activity (${classType}). No significant impact on Earth.`
      };
  }
};

// CME severity classification
export const getCMESeverity = (speed) => {
  if (!speed || speed < 300) return { level: 'LOW', description: 'Slow-moving CME with minimal Earth impact' };
  
  if (speed >= 1000) {
    return {
      level: 'HIGH',
      description: `Fast CME (${speed} km/s). High probability of strong geomagnetic storms and aurora activity.`
    };
  } else if (speed >= 600) {
    return {
      level: 'MEDIUM',
      description: `Moderate CME (${speed} km/s). Possible geomagnetic storms and enhanced aurora at high latitudes.`
    };
  } else {
    return {
      level: 'LOW',
      description: `Slow CME (${speed} km/s). Minor geomagnetic disturbances possible.`
    };
  }
};

// Geomagnetic storm severity
export const getGeomagneticStormSeverity = (kpIndex) => {
  if (!kpIndex || kpIndex < 4) return { level: 'LOW', description: 'Quiet to unsettled geomagnetic conditions' };
  
  if (kpIndex >= 8) {
    return {
      level: 'HIGH',
      description: `Severe geomagnetic storm (Kp=${kpIndex}). Major disruptions to power grids, satellites, and navigation systems.`
    };
  } else if (kpIndex >= 6) {
    return {
      level: 'MEDIUM',
      description: `Strong geomagnetic storm (Kp=${kpIndex}). Possible power grid fluctuations and satellite anomalies.`
    };
  } else {
    return {
      level: 'LOW',
      description: `Minor geomagnetic storm (Kp=${kpIndex}). Enhanced aurora activity at high latitudes.`
    };
  }
};

// NASA Insight Mars Weather (Historical)
export const fetchNASAMarsWeather = async () => {
  try {
    const response = await nasaApi.get('/insight_weather/');
    return response.data;
  } catch (error) {
    console.error('Error fetching Mars weather:', error);
    return null;
  }
};

// NASA Earth Observatory Natural Event Tracker
export const fetchNASAEONET = async () => {
  try {
    const response = await nasaApi.get('/EONET/api/v3/events', {
      params: {
        limit: 50,
        days: 30
      }
    });
    
    return response.data.events.map(event => ({
      id: event.id,
      title: event.title,
      description: event.description,
      categories: event.categories,
      sources: event.sources,
      geometry: event.geometry
    }));
  } catch (error) {
    console.error('Error fetching NASA EONET data:', error);
    return [];
  }
};

export default nasaApi;
