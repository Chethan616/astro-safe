import { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';

// Set your Cesium Ion access token here
// You'll need to sign up at https://cesium.com/ion/ and get your own token
// For development, you can use the default token but it has limitations
Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJkYWJmMWMzNS02OTE0LTRkZGMtYWJmYS1jZWFhMTI5ZGM3ODkiLCJpZCI6OTYyMCwic2NvcGVzIjpbImFzciIsImdjIl0sImlhdCI6MTU2Mjg2NjI3M30.1FNiClUyk00YH_nWfSGpiQAjR5V2owC4AbJCqR-tbLI';

const CesiumGlobe = () => {
  const cesiumContainerRef = useRef(null);
  const viewerRef = useRef(null);

  useEffect(() => {
    if (!cesiumContainerRef.current) return;

    const initializeCesium = async () => {
      try {
        // Initialize Cesium viewer with basic settings
        const viewer = new Cesium.Viewer(cesiumContainerRef.current, {
          timeline: false,
          animation: false,
          homeButton: true,
          sceneModePicker: true,
          baseLayerPicker: false,
          navigationHelpButton: false,
          geocoder: false,
          fullscreenButton: true,
        });

        viewerRef.current = viewer;

        // Set initial view to show Earth
        viewer.camera.setView({
          destination: Cesium.Cartesian3.fromDegrees(0, 0, 20000000),
        });

        // Add ISS tracking
        const addISS = () => {
          try {
            // Create a simple ISS position (in a real app, you'd fetch TLE data)
            const issPosition = Cesium.Cartesian3.fromDegrees(-75.0, 40.0, 400000);
            
            viewer.entities.add({
              name: 'International Space Station',
              position: issPosition,
              point: {
                pixelSize: 12,
                color: Cesium.Color.YELLOW,
                outlineColor: Cesium.Color.WHITE,
                outlineWidth: 2,
              },
              label: {
                text: 'ISS',
                font: '12pt monospace',
                style: Cesium.LabelStyle.FILL_AND_OUTLINE,
                outlineWidth: 2,
                verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
                pixelOffset: new Cesium.Cartesian2(0, -32),
              },
            });

            // Add ISS orbit path
            const orbitPoints = [];
            for (let i = 0; i <= 360; i += 5) {
              const longitude = -180 + (i * 360) / 360;
              const latitude = Math.sin(i * Math.PI / 180) * 51.6; // ISS inclination
              orbitPoints.push(longitude, latitude, 400000);
            }

            viewer.entities.add({
              name: 'ISS Orbit',
              polyline: {
                positions: Cesium.Cartesian3.fromDegreesArrayHeights(orbitPoints),
                width: 2,
                material: Cesium.Color.YELLOW.withAlpha(0.7),
              },
            });

          } catch (error) {
            console.error('Error adding ISS to globe:', error);
          }
        };

        // Add sample satellites
        const addSampleSatellites = () => {
          const satellitePositions = [
            { name: 'Starlink-1234', lon: -100, lat: 35, alt: 550000, color: Cesium.Color.CYAN },
            { name: 'GPS-IIF-12', lon: 45, lat: 55, alt: 20180000, color: Cesium.Color.GREEN },
            { name: 'GOES-16', lon: -75.2, lat: 0, alt: 35786000, color: Cesium.Color.ORANGE },
            { name: 'Debris-001', lon: 120, lat: -30, alt: 800000, color: Cesium.Color.RED },
            { name: 'Debris-002', lon: -30, lat: 60, alt: 900000, color: Cesium.Color.RED },
          ];

          satellitePositions.forEach(sat => {
            viewer.entities.add({
              name: sat.name,
              position: Cesium.Cartesian3.fromDegrees(sat.lon, sat.lat, sat.alt),
              point: {
                pixelSize: 6,
                color: sat.color,
                outlineColor: Cesium.Color.WHITE,
                outlineWidth: 1,
              },
              label: {
                text: sat.name,
                font: '10pt monospace',
                style: Cesium.LabelStyle.FILL_AND_OUTLINE,
                outlineWidth: 1,
                verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
                pixelOffset: new Cesium.Cartesian2(0, -20),
                show: false, // Initially hidden
              },
            });
          });
        };

        // Initialize components
        addISS();
        addSampleSatellites();

        // Add click handler for satellite information
        viewer.cesiumWidget.screenSpaceEventHandler.setInputAction((click) => {
          const pickedObject = viewer.scene.pick(click.position);
          if (Cesium.defined(pickedObject) && Cesium.defined(pickedObject.id)) {
            const entity = pickedObject.id;
            console.log('Selected:', entity.name);
            // Show label on click
            if (entity.label) {
              entity.label.show = !entity.label.show;
            }
          }
        }, Cesium.ScreenSpaceEventType.LEFT_CLICK);

      } catch (error) {
        console.error('Error initializing Cesium:', error);
      }
    };

    initializeCesium();

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy();
      }
    };
  }, []);

  return (
    <div 
      ref={cesiumContainerRef}
      style={{ width: '100%', height: '100%' }}
      className="cesium-container"
    />
  );
};

export default CesiumGlobe;
