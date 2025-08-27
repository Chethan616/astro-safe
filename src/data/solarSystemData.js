// Comprehensive Solar System Database with Amazing Facts
export const SOLAR_SYSTEM_DATA = {
  sun: {
    name: "The Sun",
    type: "G-type Main-sequence Star",
    subtitle: "The Heart of Our Solar System",
    overview: "The Sun is a yellow dwarf star that has been burning for about 4.6 billion years and contains 99.86% of the Solar System's mass.",
    keyFacts: [
      "The Sun is so massive that it could fit 1.3 million Earths inside it",
      "Every second, the Sun converts 600 million tons of hydrogen into helium",
      "The Sun's core temperature reaches 27 million degrees Fahrenheit (15 million Celsius)",
      "Light from the Sun takes 8 minutes and 20 seconds to reach Earth",
      "The Sun rotates faster at its equator (25 days) than at its poles (35 days)"
    ],
    physicalData: {
      diameter: "1.39 million km",
      mass: "1.989 × 10³⁰ kg",
      surfaceTemperature: "5,778 K (5,505°C)",
      coreTemperature: "15 million°C",
      age: "4.6 billion years",
      luminosity: "3.828 × 10²⁶ watts"
    },
    composition: {
      hydrogen: "73.46%",
      helium: "24.85%",
      oxygen: "0.77%",
      carbon: "0.29%",
      iron: "0.16%",
      other: "0.47%"
    },
    amazingFacts: [
      "The Sun produces more energy in one second than humanity has used in its entire history",
      "Solar flares can release energy equivalent to billions of hydrogen bombs",
      "The Sun's magnetic field is 10,000 times stronger than Earth's",
      "The Sun has been getting brighter by 10% every billion years",
      "The Sun's gravity is 28 times stronger than Earth's"
    ]
  },

  mercury: {
    name: "Mercury",
    type: "Terrestrial Planet",
    subtitle: "The Swift Messenger",
    overview: "Mercury is the smallest planet in our Solar System and the closest to the Sun. Despite its proximity to the Sun, it's not the hottest planet.",
    keyFacts: [
      "A day on Mercury (176 Earth days) is longer than its year (88 Earth days)",
      "Mercury has the most eccentric orbit of all planets",
      "Temperatures range from 800°F (427°C) during the day to -300°F (-184°C) at night",
      "Mercury has no atmosphere to retain heat",
      "It's only slightly larger than Earth's Moon"
    ],
    physicalData: {
      diameter: "4,879 km",
      mass: "3.301 × 10²³ kg",
      distanceFromSun: "57.9 million km",
      orbitalPeriod: "88 Earth days",
      rotationPeriod: "59 Earth days",
      moons: "0"
    },
    composition: {
      ironCore: "75%",
      silicateMantle: "25%",
      atmosphere: "Virtually none",
      magneticField: "Weak (1% of Earth's)"
    },
    amazingFacts: [
      "Mercury is shrinking as its iron core cools and contracts",
      "It has water ice in permanently shadowed craters at its poles",
      "Mercury was visited by only two spacecraft: Mariner 10 and MESSENGER",
      "The planet completes three rotations for every two orbits around the Sun",
      "Mercury's core makes up 85% of the planet's radius"
    ]
  },

  venus: {
    name: "Venus",
    type: "Terrestrial Planet",
    subtitle: "The Morning Star",
    overview: "Venus is Earth's 'evil twin' with a hellish surface hidden beneath thick, toxic clouds. It's the hottest planet in the Solar System.",
    keyFacts: [
      "Venus rotates backwards (retrograde rotation)",
      "A day on Venus is longer than its year",
      "Venus has the densest atmosphere of all terrestrial planets",
      "Surface pressure is 92 times greater than Earth's",
      "Sulfuric acid rains fall but evaporate before reaching the ground"
    ],
    physicalData: {
      diameter: "12,104 km",
      mass: "4.867 × 10²⁴ kg",
      distanceFromSun: "108.2 million km",
      orbitalPeriod: "225 Earth days",
      rotationPeriod: "243 Earth days (retrograde)",
      moons: "0"
    },
    atmosphere: {
      carbonDioxide: "96.5%",
      nitrogen: "3.5%",
      sulfuricAcid: "Trace amounts in clouds",
      pressure: "9.2 MPa (92 Earth atmospheres)",
      temperature: "462°C (864°F)"
    },
    amazingFacts: [
      "Venus is the brightest natural object in the night sky after the Moon",
      "The greenhouse effect on Venus is so extreme it could melt lead",
      "Lightning on Venus may be more frequent than on Earth",
      "Venus may have had oceans for 2 billion years",
      "The surface of Venus is younger than 500 million years due to global resurfacing"
    ]
  },

  earth: {
    name: "Earth",
    type: "Terrestrial Planet",
    subtitle: "The Blue Marble",
    overview: "Earth is the only known planet to harbor life, with a perfect balance of conditions that create a habitable environment in the cosmos.",
    keyFacts: [
      "Earth is the only planet known to have life",
      "71% of Earth's surface is covered by water",
      "Earth has the strongest magnetic field among terrestrial planets",
      "The planet completes one rotation every 23 hours 56 minutes 4 seconds",
      "Earth's atmosphere protects us from harmful cosmic radiation"
    ],
    physicalData: {
      diameter: "12,756 km",
      mass: "5.972 × 10²⁴ kg",
      distanceFromSun: "149.6 million km (1 AU)",
      orbitalPeriod: "365.26 days",
      rotationPeriod: "23h 56m 4s",
      moons: "1 (The Moon)"
    },
    atmosphere: {
      nitrogen: "78.08%",
      oxygen: "20.95%",
      argon: "0.93%",
      carbonDioxide: "0.04%",
      water: "Variable (0-4%)",
      pressure: "101.3 kPa at sea level"
    },
    amazingFacts: [
      "Earth is moving through space at 67,000 mph around the Sun",
      "The Earth's core is as hot as the Sun's surface",
      "Earth's magnetic field flips every 200,000 to 300,000 years",
      "The planet is home to over 8.7 million species",
      "Earth gains about 40,000 tons of cosmic dust every year"
    ]
  },

  mars: {
    name: "Mars",
    type: "Terrestrial Planet",
    subtitle: "The Red Planet",
    overview: "Mars is Earth's cold, desert neighbor with polar ice caps, the largest volcano in the Solar System, and evidence of ancient water flows.",
    keyFacts: [
      "Mars appears red due to iron oxide (rust) on its surface",
      "Mars has the largest volcano in the Solar System: Olympus Mons",
      "A day on Mars is very similar to Earth (24h 37m)",
      "Mars has two small moons: Phobos and Deimos",
      "Evidence suggests Mars once had flowing liquid water"
    ],
    physicalData: {
      diameter: "6,792 km",
      mass: "6.39 × 10²³ kg",
      distanceFromSun: "227.9 million km",
      orbitalPeriod: "687 Earth days",
      rotationPeriod: "24h 37m 22s",
      moons: "2 (Phobos and Deimos)"
    },
    atmosphere: {
      carbonDioxide: "95.3%",
      nitrogen: "2.7%",
      argon: "1.6%",
      oxygen: "0.13%",
      pressure: "0.6 kPa (0.6% of Earth's)"
    },
    amazingFacts: [
      "Olympus Mons is 21 km high - nearly three times taller than Mount Everest",
      "Mars has the largest dust storms in the Solar System",
      "The Curiosity rover has found evidence of ancient rivers and lakes",
      "Mars' moon Phobos is slowly spiraling toward the planet",
      "A sunset on Mars appears blue due to how light scatters in its thin atmosphere"
    ]
  },

  jupiter: {
    name: "Jupiter",
    type: "Gas Giant",
    subtitle: "The King of Planets",
    overview: "Jupiter is the largest planet in our Solar System, a gas giant with a mass greater than all other planets combined, and a powerful protector of Earth.",
    keyFacts: [
      "Jupiter is more than twice as massive as all other planets combined",
      "Jupiter's Great Red Spot is a storm larger than Earth",
      "Jupiter has at least 95 known moons",
      "Jupiter completes one rotation in less than 10 hours",
      "Jupiter acts as a 'cosmic vacuum cleaner' protecting inner planets"
    ],
    physicalData: {
      diameter: "142,984 km",
      mass: "1.898 × 10²⁷ kg",
      distanceFromSun: "778.5 million km",
      orbitalPeriod: "11.86 Earth years",
      rotationPeriod: "9h 56m",
      moons: "95+ (including 4 Galilean moons)"
    },
    atmosphere: {
      hydrogen: "89.8%",
      helium: "10.2%",
      methane: "0.3%",
      ammonia: "0.026%",
      hydrogenSulfide: "Trace amounts"
    },
    amazingFacts: [
      "Jupiter's magnetic field is 14 times stronger than Earth's",
      "The Great Red Spot has been raging for at least 350 years",
      "Jupiter has faint rings discovered in 1979",
      "Io, Jupiter's moon, is the most volcanically active body in the Solar System",
      "Jupiter emits more heat than it receives from the Sun"
    ]
  },

  saturn: {
    name: "Saturn",
    type: "Gas Giant",
    subtitle: "The Ringed Wonder",
    overview: "Saturn is famous for its spectacular ring system and is the least dense planet - it would float in water if there was an ocean large enough.",
    keyFacts: [
      "Saturn's rings are made mostly of water ice and rock particles",
      "Saturn is the least dense planet in the Solar System",
      "Saturn has at least 146 known moons",
      "Titan, Saturn's largest moon, has a thick atmosphere and lakes of methane",
      "Saturn's hexagonal storm at its north pole is larger than Earth"
    ],
    physicalData: {
      diameter: "120,536 km",
      mass: "5.683 × 10²⁶ kg",
      distanceFromSun: "1.432 billion km",
      orbitalPeriod: "29.46 Earth years",
      rotationPeriod: "10h 42m",
      moons: "146+ (including Titan and Enceladus)"
    },
    atmosphere: {
      hydrogen: "96.3%",
      helium: "3.25%",
      methane: "0.45%",
      ammonia: "0.0125%",
      hydrogenSulfide: "Trace amounts"
    },
    amazingFacts: [
      "Saturn's rings span 282,000 km but are only 10 meters thick on average",
      "Saturn's moon Enceladus shoots geysers of water into space",
      "Saturn's density is only 687 kg/m³ - less than water",
      "The Cassini spacecraft discovered that Saturn's rings are relatively young",
      "Saturn's aurora displays are some of the most spectacular in the Solar System"
    ]
  },

  uranus: {
    name: "Uranus",
    type: "Ice Giant",
    subtitle: "The Sideways Planet",
    overview: "Uranus is unique for rotating on its side and is the coldest planet in the Solar System despite not being the farthest from the Sun.",
    keyFacts: [
      "Uranus rotates on its side with an axial tilt of 98 degrees",
      "Uranus is the coldest planet in the Solar System",
      "Uranus has faint rings that were discovered in 1977",
      "A year on Uranus equals 84 Earth years",
      "Uranus has 27 known moons named after Shakespeare and Pope characters"
    ],
    physicalData: {
      diameter: "51,118 km",
      mass: "8.681 × 10²⁵ kg",
      distanceFromSun: "2.867 billion km",
      orbitalPeriod: "84.01 Earth years",
      rotationPeriod: "17h 14m (retrograde)",
      moons: "27"
    },
    atmosphere: {
      hydrogen: "82.5%",
      helium: "15.2%",
      methane: "2.3%",
      hydrogenSulfide: "Trace amounts",
      ammonia: "Trace amounts"
    },
    amazingFacts: [
      "Uranus experiences 42-year-long seasons due to its extreme tilt",
      "The methane in its atmosphere gives Uranus its blue-green color",
      "Uranus was the first planet discovered with a telescope (1781)",
      "Uranus has the most inclined magnetic field of any planet",
      "The planet's unusual rotation may be due to a massive collision"
    ]
  },

  neptune: {
    name: "Neptune",
    type: "Ice Giant",
    subtitle: "The Windy Giant",
    overview: "Neptune is the windiest planet in the Solar System and the farthest known planet from the Sun, completing one orbit every 165 Earth years.",
    keyFacts: [
      "Neptune has the fastest winds in the Solar System (up to 2,100 km/h)",
      "Neptune takes 165 Earth years to orbit the Sun",
      "Neptune was discovered through mathematical predictions",
      "Neptune has 16 known moons, with Triton being the largest",
      "Neptune appears deep blue due to methane in its atmosphere"
    ],
    physicalData: {
      diameter: "49,528 km",
      mass: "1.024 × 10²⁶ kg",
      distanceFromSun: "4.515 billion km",
      orbitalPeriod: "164.8 Earth years",
      rotationPeriod: "16h 6m",
      moons: "16 (including Triton)"
    },
    atmosphere: {
      hydrogen: "80%",
      helium: "19%",
      methane: "1%",
      hydrogenSulfide: "Trace amounts",
      ammonia: "Trace amounts"
    },
    amazingFacts: [
      "Neptune's moon Triton orbits backward and may be a captured Kuiper Belt object",
      "Neptune emits 2.6 times more energy than it receives from the Sun",
      "The Great Dark Spot on Neptune was larger than Earth",
      "Neptune completed its first full orbit since discovery in 2011",
      "Neptune's magnetic field is tilted 47 degrees from its rotational axis"
    ]
  },

  moon: {
    name: "The Moon",
    type: "Natural Satellite",
    subtitle: "Earth's Constant Companion",
    overview: "The Moon is Earth's only natural satellite and the fifth largest moon in the Solar System, playing a crucial role in Earth's stability and tides.",
    keyFacts: [
      "The Moon is moving away from Earth at 3.8 cm per year",
      "The Moon's gravity causes Earth's tides",
      "The Moon always shows the same face to Earth (tidal locking)",
      "The Moon likely formed from debris after a Mars-sized object hit Earth",
      "The Moon has no atmosphere and no weather"
    ],
    physicalData: {
      diameter: "3,474 km",
      mass: "7.342 × 10²² kg",
      distanceFromEarth: "384,400 km",
      orbitalPeriod: "27.3 days",
      rotationPeriod: "27.3 days (tidally locked)",
      surfaceGravity: "1.62 m/s² (1/6 of Earth's)"
    },
    composition: {
      crust: "Anorthosite and basalt",
      mantle: "Olivine and pyroxene",
      core: "Iron and nickel",
      atmosphere: "None (exosphere only)",
      water: "Ice in polar craters"
    },
    amazingFacts: [
      "The Moon stabilizes Earth's axial tilt, preventing extreme climate changes",
      "Moon rocks brought back by Apollo missions are 3.8 to 4.6 billion years old",
      "The Moon has moonquakes caused by Earth's gravitational pull",
      "The Moon's surface area is about the same as Africa",
      "The Moon influences many biological rhythms on Earth"
    ]
  }
};

export const DWARF_PLANETS = {
  overview: "Dwarf planets are celestial bodies that orbit the Sun and have enough mass to be roughly round, but have not cleared their orbital neighborhood of other objects.",
  
  pluto: {
    name: "Pluto",
    subtitle: "The Former Ninth Planet",
    overview: "Once considered the ninth planet, Pluto was reclassified as a dwarf planet in 2006. It's located in the Kuiper Belt and has a complex system of moons.",
    keyFacts: [
      "Pluto was discovered in 1930 and reclassified as a dwarf planet in 2006",
      "Pluto has five known moons, with Charon being the largest",
      "A day on Pluto lasts 6.4 Earth days",
      "Pluto's orbit is highly elliptical and tilted",
      "The New Horizons spacecraft flyby in 2015 revealed Pluto's complex geology"
    ],
    physicalData: {
      diameter: "2,376 km",
      mass: "1.309 × 10²² kg",
      distanceFromSun: "5.9 billion km (average)",
      orbitalPeriod: "248 Earth years",
      moons: "5 (Charon, Nix, Hydra, Styx, Kerberos)"
    }
  },

  eris: {
    name: "Eris",
    subtitle: "The Distant Wanderer",
    overview: "Eris is the most massive known dwarf planet and was the discovery that led to Pluto's reclassification. It's located in the scattered disk region.",
    keyFacts: [
      "Eris is more massive than Pluto",
      "Eris has one known moon called Dysnomia",
      "It takes 557 Earth years for Eris to orbit the Sun",
      "Eris is currently about 96 AU from the Sun",
      "The discovery of Eris sparked the debate about planet classification"
    ]
  },

  ceres: {
    name: "Ceres",
    subtitle: "The Asteroid Belt Giant",
    overview: "Ceres is the largest object in the asteroid belt between Mars and Jupiter and the only dwarf planet in the inner Solar System.",
    keyFacts: [
      "Ceres makes up about 25% of the asteroid belt's total mass",
      "Ceres may have a subsurface ocean",
      "The Dawn spacecraft orbited Ceres from 2015 to 2018",
      "Ceres has bright spots that may be salt deposits",
      "Ceres completes one orbit around the Sun every 4.6 Earth years"
    ]
  },

  makemake: {
    name: "Makemake",
    subtitle: "The Easter Discovery",
    overview: "Makemake was discovered on Easter 2005 and is named after the creation deity of the Rapa Nui people of Easter Island.",
    keyFacts: [
      "Makemake is the second brightest object in the Kuiper Belt after Pluto",
      "It has no known atmosphere",
      "Makemake has one known moon discovered in 2016",
      "It takes 305 Earth years to orbit the Sun",
      "Makemake's surface is likely covered with methane and ethane"
    ]
  },

  haumea: {
    name: "Haumea",
    subtitle: "The Fast Spinner",
    overview: "Haumea is unique for its elongated shape and extremely rapid rotation, completing one rotation every 4 hours.",
    keyFacts: [
      "Haumea rotates once every 3.9 hours, the fastest rotation of any known object in the Solar System larger than 100km",
      "Its rapid rotation gives it an elongated, football-like shape",
      "Haumea has two known moons and a ring system",
      "It's located in the Kuiper Belt",
      "Haumea takes 285 Earth years to orbit the Sun"
    ]
  }
};

export default { SOLAR_SYSTEM_DATA, DWARF_PLANETS };
