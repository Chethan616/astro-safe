// ISRO and International Space Agency APIs
import axios from 'axios';

// ISRO doesn't have a public API, but we can use alternative sources for ISRO mission data
const LAUNCH_LIBRARY_BASE = 'https://ll.thespacedevs.com/2.2.0';
const SPACE_TRACK_BASE = 'https://www.space-track.org';

// Create axios instances
const launchLibraryApi = axios.create({
  baseURL: LAUNCH_LIBRARY_BASE,
  timeout: 10000
});

// ISRO Launch Data via Launch Library
export const fetchISROMissions = async () => {
  try {
    const response = await launchLibraryApi.get('/launch', {
      params: {
        launch_service_provider: 27, // ISRO ID in Launch Library
        limit: 50,
        mode: 'detailed'
      }
    });

    return response.data.results.map(launch => ({
      id: launch.id,
      name: launch.name,
      status: launch.status,
      rocket: {
        name: launch.rocket.configuration.name,
        family: launch.rocket.configuration.family,
        variant: launch.rocket.configuration.variant
      },
      mission: {
        name: launch.mission?.name,
        description: launch.mission?.description,
        type: launch.mission?.type,
        orbit: launch.mission?.orbit
      },
      pad: {
        name: launch.pad.name,
        location: launch.pad.location.name
      },
      launchDate: launch.net,
      probability: launch.probability,
      holdReason: launch.holdreason,
      failReason: launch.failreason,
      image: launch.image,
      infographic: launch.infographic
    }));
  } catch (error) {
    console.error('Error fetching ISRO missions:', error);
    return [];
  }
};

// All Upcoming Launches (Enhanced)
export const fetchUpcomingLaunchesDetailed = async (limit = 20) => {
  try {
    const response = await launchLibraryApi.get('/launch/upcoming', {
      params: {
        limit,
        mode: 'detailed'
      }
    });

    return response.data.results.map(launch => ({
      id: launch.id,
      name: launch.name,
      status: {
        id: launch.status.id,
        name: launch.status.name,
        abbrev: launch.status.abbrev,
        description: launch.status.description
      },
      rocket: {
        configuration: {
          id: launch.rocket.configuration.id,
          name: launch.rocket.configuration.name,
          family: launch.rocket.configuration.family,
          fullName: launch.rocket.configuration.full_name,
          variant: launch.rocket.configuration.variant
        }
      },
      mission: launch.mission ? {
        id: launch.mission.id,
        name: launch.mission.name,
        description: launch.mission.description,
        type: launch.mission.type,
        orbit: launch.mission.orbit
      } : null,
      pad: {
        id: launch.pad.id,
        name: launch.pad.name,
        infoURL: launch.pad.info_url,
        wikiURL: launch.pad.wiki_url,
        mapURL: launch.pad.map_url,
        location: {
          id: launch.pad.location.id,
          name: launch.pad.location.name,
          countryCode: launch.pad.location.country_code,
          mapImage: launch.pad.location.map_image,
          totalLaunchCount: launch.pad.location.total_launch_count,
          totalLandingCount: launch.pad.location.total_landing_count
        }
      },
      launchServiceProvider: {
        id: launch.launch_service_provider.id,
        name: launch.launch_service_provider.name,
        type: launch.launch_service_provider.type
      },
      windowStart: launch.window_start,
      windowEnd: launch.window_end,
      net: launch.net,
      probability: launch.probability,
      weatherConcerns: launch.weather_concerns,
      holdReason: launch.holdreason,
      failReason: launch.failreason,
      hashtag: launch.hashtag,
      image: launch.image,
      infographic: launch.infographic,
      program: launch.program,
      orbital_launch_attempt_count: launch.orbital_launch_attempt_count,
      location_launch_attempt_count: launch.location_launch_attempt_count,
      pad_launch_attempt_count: launch.pad_launch_attempt_count,
      agency_launch_attempt_count: launch.agency_launch_attempt_count,
      orbital_launch_attempt_count_year: launch.orbital_launch_attempt_count_year,
      updates: launch.updates?.map(update => ({
        id: update.id,
        profileImage: update.profile_image,
        comment: update.comment,
        infoURL: update.info_url,
        createdBy: update.created_by,
        createdOn: update.created_on
      })) || []
    }));
  } catch (error) {
    console.error('Error fetching detailed upcoming launches:', error);
    return [];
  }
};

// Previous Launches (Enhanced)
export const fetchPreviousLaunches = async (limit = 20) => {
  try {
    const response = await launchLibraryApi.get('/launch/previous', {
      params: {
        limit,
        mode: 'detailed'
      }
    });

    return response.data.results.map(launch => ({
      id: launch.id,
      name: launch.name,
      status: launch.status,
      rocket: launch.rocket,
      mission: launch.mission,
      pad: launch.pad,
      launchServiceProvider: launch.launch_service_provider,
      net: launch.net,
      image: launch.image,
      success: launch.status.id === 3, // Success status ID
      landing: launch.rocket.landing,
      reused: launch.rocket.reused
    }));
  } catch (error) {
    console.error('Error fetching previous launches:', error);
    return [];
  }
};

// Space Agencies Information
export const fetchSpaceAgencies = async () => {
  try {
    const response = await launchLibraryApi.get('/agencies', {
      params: {
        limit: 100,
        featured: true
      }
    });

    return response.data.results.map(agency => ({
      id: agency.id,
      name: agency.name,
      abbrev: agency.abbrev,
      type: agency.type,
      countryCode: agency.country_code,
      description: agency.description,
      administrator: agency.administrator,
      foundingYear: agency.founding_year,
      launchers: agency.launchers,
      spacecraft: agency.spacecraft,
      totalLaunchCount: agency.total_launch_count,
      consecutiveSuccessfulLaunches: agency.consecutive_successful_launches,
      successfulLaunches: agency.successful_launches,
      failedLaunches: agency.failed_launches,
      pendingLaunches: agency.pending_launches,
      consecutiveSuccessfulLandings: agency.consecutive_successful_landings,
      successfulLandings: agency.successful_landings,
      failedLandings: agency.failed_landings,
      attemptedLandings: agency.attempted_landings,
      infoURL: agency.info_url,
      wikiURL: agency.wiki_url,
      logoURL: agency.logo_url,
      imageURL: agency.image_url,
      nationURL: agency.nation_url
    }));
  } catch (error) {
    console.error('Error fetching space agencies:', error);
    return [];
  }
};

// Astronaut Information
export const fetchAstronauts = async (status = 'active') => {
  try {
    const response = await launchLibraryApi.get('/astronaut', {
      params: {
        limit: 50,
        status: status === 'active' ? 1 : 0
      }
    });

    return response.data.results.map(astronaut => ({
      id: astronaut.id,
      name: astronaut.name,
      status: astronaut.status,
      type: astronaut.type,
      agency: astronaut.agency,
      dateOfBirth: astronaut.date_of_birth,
      dateOfDeath: astronaut.date_of_death,
      nationality: astronaut.nationality,
      bio: astronaut.bio,
      twitter: astronaut.twitter,
      instagram: astronaut.instagram,
      wiki: astronaut.wiki,
      profileImage: astronaut.profile_image,
      profileImageThumbnail: astronaut.profile_image_thumbnail,
      flightsCount: astronaut.flights_count,
      landingsCount: astronaut.landings_count,
      spacewalksCount: astronaut.spacewalks_count,
      lastFlight: astronaut.last_flight,
      firstFlight: astronaut.first_flight
    }));
  } catch (error) {
    console.error('Error fetching astronauts:', error);
    return [];
  }
};

// Spacecraft Information
export const fetchSpacecraft = async () => {
  try {
    const response = await launchLibraryApi.get('/spacecraft', {
      params: {
        limit: 50,
        in_use: true
      }
    });

    return response.data.results.map(spacecraft => ({
      id: spacecraft.id,
      name: spacecraft.name,
      serialNumber: spacecraft.serial_number,
      status: spacecraft.status,
      description: spacecraft.description,
      spacecraftConfig: {
        id: spacecraft.spacecraft_config.id,
        name: spacecraft.spacecraft_config.name,
        type: spacecraft.spacecraft_config.type,
        agency: spacecraft.spacecraft_config.agency,
        inUse: spacecraft.spacecraft_config.in_use,
        capability: spacecraft.spacecraft_config.capability,
        history: spacecraft.spacecraft_config.history,
        details: spacecraft.spacecraft_config.details,
        maidenFlight: spacecraft.spacecraft_config.maiden_flight,
        height: spacecraft.spacecraft_config.height,
        diameter: spacecraft.spacecraft_config.diameter,
        humanRated: spacecraft.spacecraft_config.human_rated,
        crewCapacity: spacecraft.spacecraft_config.crew_capacity,
        payloadCapacity: spacecraft.spacecraft_config.payload_capacity,
        imageURL: spacecraft.spacecraft_config.image_url
      }
    }));
  } catch (error) {
    console.error('Error fetching spacecraft:', error);
    return [];
  }
};

// Spaceports/Launch Pads
export const fetchSpaceports = async () => {
  try {
    const response = await launchLibraryApi.get('/pad', {
      params: {
        limit: 100
      }
    });

    return response.data.results.map(pad => ({
      id: pad.id,
      name: pad.name,
      infoURL: pad.info_url,
      wikiURL: pad.wiki_url,
      mapURL: pad.map_url,
      latitude: pad.latitude,
      longitude: pad.longitude,
      location: {
        id: pad.location.id,
        name: pad.location.name,
        countryCode: pad.location.country_code,
        totalLaunchCount: pad.location.total_launch_count,
        totalLandingCount: pad.location.total_landing_count
      },
      mapImage: pad.map_image,
      totalLaunchCount: pad.total_launch_count,
      orbitalLaunchAttemptCount: pad.orbital_launch_attempt_count
    }));
  } catch (error) {
    console.error('Error fetching spaceports:', error);
    return [];
  }
};

// Real-time Space Station Data
export const fetchSpaceStations = async () => {
  try {
    const response = await launchLibraryApi.get('/spacestation', {
      params: {
        limit: 10
      }
    });

    return response.data.results.map(station => ({
      id: station.id,
      name: station.name,
      status: station.status,
      type: station.type,
      founded: station.founded,
      deorbited: station.deorbited,
      height: station.height,
      width: station.width,
      mass: station.mass,
      volume: station.volume,
      description: station.description,
      orbit: station.orbit,
      onboard_crew: station.onboard_crew,
      owners: station.owners,
      image_url: station.image_url
    }));
  } catch (error) {
    console.error('Error fetching space stations:', error);
    return [];
  }
};

// Live ISS Position with enhanced data
export const fetchISSPositionDetailed = async () => {
  try {
    const [positionResponse, passResponse] = await Promise.all([
      axios.get('http://api.open-notify.org/iss-now.json'),
      axios.get('http://api.open-notify.org/iss-pass/times/1/?lat=40.7128&lon=-74.0060&n=3')
    ]);

    return {
      timestamp: positionResponse.data.timestamp,
      position: {
        latitude: parseFloat(positionResponse.data.iss_position.latitude),
        longitude: parseFloat(positionResponse.data.iss_position.longitude)
      },
      upcomingPasses: passResponse.data.response || [],
      velocity: 27600, // km/h (approximate)
      altitude: 408, // km (approximate)
      crew: await fetchISSCrew()
    };
  } catch (error) {
    console.error('Error fetching detailed ISS position:', error);
    return {
      timestamp: Date.now() / 1000,
      position: { latitude: 0, longitude: 0 },
      upcomingPasses: [],
      velocity: 27600,
      altitude: 408,
      crew: []
    };
  }
};

// Current ISS Crew
const fetchISSCrew = async () => {
  try {
    const response = await axios.get('http://api.open-notify.org/astros.json');
    return response.data.people.filter(person => person.craft === 'ISS');
  } catch (error) {
    console.error('Error fetching ISS crew:', error);
    return [];
  }
};
