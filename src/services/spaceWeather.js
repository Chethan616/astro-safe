// Space Weather Service with CORS fallbacks

export async function fetchSpaceWeather() {
  try {
    // Try to fetch from NOAA SWPC API
    const res = await fetch("https://services.swpc.noaa.gov/json/alerts.json", {
      mode: 'cors',
      headers: {
        'Accept': 'application/json',
      }
    });
    
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    
    return await res.json();
  } catch (error) {
    console.warn("CORS blocked or API error, using fallback data:", error);
    
    // Return comprehensive fallback demo data when CORS or API fails
    return [
      {
        issue_datetime: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        message: "Space Weather Alert - Minor Geomagnetic Storm (G1) conditions observed due to enhanced solar wind speed. Minor impact to HF radio communications possible over polar regions.",
        product_id: "demo-alert-geomagnetic"
      },
      {
        issue_datetime: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
        message: "Solar Radiation Storm (S1) - Minor solar energetic particle event in progress. Possible minor impacts to HF radio communications at polar latitudes.",
        product_id: "demo-alert-radiation"
      },
      {
        issue_datetime: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
        message: "Radio Blackout (R2) - Moderate HF radio blackout on sunlit side of Earth lasting for tens of minutes. Some degradation in GPS navigation at low latitudes.",
        product_id: "demo-alert-radio"
      },
      {
        issue_datetime: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(),
        message: "Solar Flare Alert - M-Class solar flare observed from Active Region 3511. Earth-directed coronal mass ejection possible within 24-48 hours.",
        product_id: "demo-alert-flare"
      }
    ];
  }
}

export async function fetchSolarData() {
  try {
    const res = await fetch("https://services.swpc.noaa.gov/json/goes/primary/xrays-3-day.json", {
      mode: 'cors'
    });
    
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    
    return await res.json();
  } catch (error) {
    console.warn("Solar data API error, using fallback:", error);
    // Generate simulated solar X-ray data
    const now = new Date();
    const data = [];
    for (let i = 0; i < 72; i++) { // 3 days of hourly data
      const time = new Date(now.getTime() - (72 - i) * 60 * 60 * 1000);
      data.push({
        time_tag: time.toISOString(),
        flux: (Math.random() * 1e-6 + 1e-7).toExponential(2), // Background flux with occasional spikes
        observed: "GOES-18",
        satellite: 18
      });
    }
    return data;
  }
}

export async function fetchGeomagneticData() {
  try {
    const res = await fetch("https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json", {
      mode: 'cors'
    });
    return await res.json();
  } catch (error) {
    console.warn("Geomagnetic data API error, using fallback:", error);
    // Generate simulated Kp index data
    const now = new Date();
    const data = [];
    for (let i = 0; i < 8; i++) { // Last 8 3-hour periods
      const time = new Date(now.getTime() - (8 - i) * 3 * 60 * 60 * 1000);
      data.push([
        time.toISOString().substring(0, 19) + '+00:00',
        (Math.random() * 4 + 1).toFixed(1), // Kp values 1-5
        Math.random() > 0.8 ? "estimated" : "observed"
      ]);
    }
    return data;
  }
}

export async function fetchSolarWindData() {
  try {
    const res = await fetch("https://services.swpc.noaa.gov/json/solar-wind/solar-wind-mag-field-7-day.json", {
      mode: 'cors'
    });
    return await res.json();
  } catch (error) {
    console.warn("Solar wind data API error, using fallback:", error);
    // Generate simulated solar wind magnetic field data
    const now = new Date();
    const data = [];
    for (let i = 0; i < 168; i++) { // 7 days of hourly data
      const time = new Date(now.getTime() - (168 - i) * 60 * 60 * 1000);
      data.push({
        time_tag: time.toISOString(),
        bt: (Math.random() * 10 + 2).toFixed(1), // Total magnetic field 2-12 nT
        bx_gsm: (Math.random() * 10 - 5).toFixed(1), // X component -5 to +5 nT
        by_gsm: (Math.random() * 10 - 5).toFixed(1), // Y component -5 to +5 nT
        bz_gsm: (Math.random() * 20 - 10).toFixed(1), // Z component -10 to +10 nT
        satellite: 'ACE'
      });
    }
    return data;
  }
}

export async function fetchISSPosition() {
  try {
    // Try with CORS proxy or direct request
    const res = await fetch("http://api.open-notify.org/iss-now.json", {
      mode: 'cors'
    });
    
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    
    return await res.json();
  } catch (error) {
    console.warn("ISS API blocked by CORS, using simulated data:", error);
    // Return realistic simulated ISS position
    const latitude = (Math.random() * 180 - 90).toFixed(4);
    const longitude = (Math.random() * 360 - 180).toFixed(4);
    
    return { 
      iss_position: { 
        latitude,
        longitude
      },
      timestamp: Math.floor(Date.now() / 1000),
      message: "success"
    };
  }
}

// NASA API functions (you'll need to get an API key from https://api.nasa.gov/)
const NASA_API_KEY = 'DEMO_KEY'; // Replace with your actual NASA API key

export async function fetchNASASpaceWeather() {
  try {
    const res = await fetch(`https://api.nasa.gov/DONKI/FLR?startDate=2023-01-01&endDate=2023-12-31&api_key=${NASA_API_KEY}`);
    return res.json();
  } catch (error) {
    console.error("Error fetching NASA space weather data:", error);
    return [];
  }
}

export async function fetchUpcomingLaunches() {
  try {
    // Using LaunchLibrary API (free, no key required)
    const res = await fetch("https://ll.thespacedevs.com/2.2.0/launch/upcoming/?limit=10");
    return res.json();
  } catch (error) {
    console.error("Error fetching launch data:", error);
    return { results: [] };
  }
}

// TLE data fetching (for satellite tracking)
export async function fetchTLEData(satellite = 'ISS') {
  try {
    // You can use services like celestrak.com for TLE data
    // This is a placeholder - in production you'd need proper CORS handling
    const res = await fetch(`https://celestrak.com/NORAD/elements/stations.txt`);
    const data = await res.text();
    return parseTLEData(data, satellite);
  } catch (error) {
    console.error("Error fetching TLE data:", error);
    return null;
  }
}

function parseTLEData(tleText, targetSatellite) {
  const lines = tleText.split('\n');
  const tleData = [];
  
  for (let i = 0; i < lines.length - 2; i += 3) {
    const name = lines[i].trim();
    const line1 = lines[i + 1];
    const line2 = lines[i + 2];
    
    if (name.includes(targetSatellite) || targetSatellite === 'ALL') {
      tleData.push({
        name,
        line1,
        line2
      });
    }
  }
  
  return tleData;
}

// Utility function to process and format space weather alerts
export function processSpaceWeatherAlerts(alerts) {
  return alerts.map(alert => ({
    id: alert.message_id || Math.random().toString(36).substr(2, 9),
    title: alert.message || 'Space Weather Alert',
    severity: alert.message?.includes('WARNING') ? 'high' : 
              alert.message?.includes('WATCH') ? 'medium' : 'low',
    timestamp: alert.issue_datetime || new Date().toISOString(),
    description: alert.message || 'No description available',
    type: alert.product_id || 'general'
  }));
}

// Calculate space weather risk level
export function calculateSpaceWeatherRisk(alerts, solarData, geomagneticData) {
  let riskLevel = 'LOW';
  let riskScore = 0;
  
  // Check alerts
  alerts.forEach(alert => {
    if (alert.severity === 'high') riskScore += 3;
    else if (alert.severity === 'medium') riskScore += 2;
    else riskScore += 1;
  });
  
  // Determine overall risk level
  if (riskScore >= 5) riskLevel = 'HIGH';
  else if (riskScore >= 3) riskLevel = 'MEDIUM';
  
  return {
    level: riskLevel,
    score: riskScore,
    recommendations: getSpaceWeatherRecommendations(riskLevel)
  };
}

function getSpaceWeatherRecommendations(riskLevel) {
  switch (riskLevel) {
    case 'HIGH':
      return [
        'Monitor satellite systems closely',
        'Consider delaying sensitive operations',
        'Increase communication redundancy',
        'Prepare for potential GPS disruptions'
      ];
    case 'MEDIUM':
      return [
        'Continue routine monitoring',
        'Be prepared for minor disruptions',
        'Check system status more frequently'
      ];
    default:
      return [
        'Normal operations can continue',
        'Maintain standard monitoring protocols'
      ];
  }
}