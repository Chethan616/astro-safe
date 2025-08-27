# 🌌 AstroSafe - Space Safety Monitoring Platform

AstroSafe is a comprehensive web application for monitoring space debris, satellite safety, and space weather conditions. Built with React, Vite, CesiumJS, Three.js, and integrated with real-time space APIs.

## ✨ Features

### 🎯 Core Functionality
- **Real-time 3D Globe Visualization** - Interactive CesiumJS globe showing satellite positions, debris tracking, and ISS location
- **Space Weather Monitoring** - Live data from NOAA and NASA APIs for solar activity, geomagnetic storms, and space weather alerts
- **Mission & Launch Tracking** - Upcoming and recent launches with real-time countdown timers
- **Educational Resources** - Interactive 3D models and comprehensive learning materials about space safety

### 🚀 Pages & Components

#### Landing Page
- Animated Spline 3D satellite model embed
- Hero section with call-to-action buttons
- Feature highlights showcasing main capabilities

#### Dashboard
- **CesiumJS Globe**: Real-time satellite tracking, ISS position, orbital debris visualization
- **Live Widgets**: Space weather overview, ISS position, launch countdown
- **System Status**: Tracking network health, data streams, prediction engines

#### Space Weather
- **Three.js Solar Wind Visualization**: Animated particle system showing solar wind flow
- **Real-time Alerts**: NOAA space weather warnings and notifications
- **Risk Assessment**: Automated risk calculation with recommendations
- **Multi-source Data**: Solar activity, geomagnetic field, and solar wind data

#### Missions & Launch Tracker
- **3D Rocket Animation**: Interactive Three.js rocket model with launch platform
- **Live Launch Data**: Real-time integration with Launch Library API
- **Mission Details**: Comprehensive mission information and countdown timers
- **Launch Statistics**: Success rates, provider statistics, and historical data

#### Education
- **Interactive 3D Satellite Model**: Detailed satellite components with debris field visualization
- **Learning Topics**: Space debris, safety measures, tracking systems, and future technologies
- **Educational Resources**: Links to official space agencies and research organizations
- **Statistics Dashboard**: Real-time space debris and orbital statistics

## 🛠 Technology Stack

### Frontend Framework
- **React 19** - Modern React with hooks and concurrent features
- **Vite** - Fast build tool and development server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework

### 3D & Visualization
- **CesiumJS** - 3D globe and satellite visualization
- **Three.js** - Custom 3D animations and models
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for React Three Fiber
- **Spline** - 3D design tool integration (placeholder ready)

### APIs & Data Sources
- **NOAA SWPC** - Space weather data and alerts
- **NASA Open APIs** - Space weather and mission data
- **ISS Location API** - Real-time International Space Station position
- **Launch Library API** - Comprehensive launch and mission data
- **Celestrak** - Satellite TLE (Two-Line Element) data

## 📦 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/astro-safe.git
cd astro-safe
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up API keys** (Optional but recommended)
```bash
# Create a .env file in the root directory
echo "VITE_NASA_API_KEY=your_nasa_api_key_here" > .env
echo "VITE_CESIUM_ION_TOKEN=your_cesium_ion_token_here" >> .env
```

4. **Start the development server**
```bash
npm run dev
```

5. **Open in browser**
Navigate to `http://localhost:5173`

### Build for Production
```bash
npm run build
npm run preview
```

## 🔑 API Configuration

### NASA API Key
1. Visit [NASA API Portal](https://api.nasa.gov/)
2. Sign up for a free API key
3. Add to your `.env` file: `VITE_NASA_API_KEY=your_key_here`

### Cesium Ion Token
1. Create account at [Cesium Ion](https://cesium.com/ion/)
2. Generate access token
3. Replace the token in `src/cesium/CesiumGlobe.jsx`

### API Endpoints Used
- **NOAA SWPC**: `https://services.swpc.noaa.gov/json/`
- **NASA APIs**: `https://api.nasa.gov/`
- **ISS Location**: `http://api.open-notify.org/iss-now.json`
- **Launch Library**: `https://ll.thespacedevs.com/2.2.0/`

## 🎨 Customization

### Adding New 3D Models
1. Create components in `src/three/` directory
2. Use React Three Fiber for Three.js integration
3. Import and use in relevant pages

### Integrating Spline Models
1. Create 3D model in [Spline](https://spline.design/)
2. Export as React component or get embed URL
3. Replace placeholder in `src/spline/SplineEmbed.jsx`

### Adding New Data Sources
1. Create service functions in `src/services/`
2. Handle API calls and error states
3. Process and format data for components

## 🚀 Development Roadmap

### Phase 1 (Current - MVP)
- ✅ Landing page with Spline embed
- ✅ Dashboard with CesiumJS globe and ISS tracking
- ✅ Space weather monitoring with Three.js visualizations
- ✅ Mission tracker with rocket animations
- ✅ Educational resources and interactive models

### Phase 2 (Upcoming)
- [ ] Enhanced debris prediction algorithms
- [ ] User authentication and personalized dashboards
- [ ] Mobile-responsive design improvements
- [ ] Offline data caching
- [ ] Export and sharing capabilities

### Phase 3 (Future)
- [ ] AI-powered collision prediction
- [ ] Gamified educational simulations
- [ ] Real-time collaboration features
- [ ] Advanced data analytics dashboard
- [ ] Integration with more space agencies

## 📊 Performance Considerations

### Optimization Features
- **Lazy Loading**: Components loaded on demand
- **Memoization**: Expensive calculations cached
- **Efficient Rendering**: Three.js optimizations for smooth animations
- **Data Throttling**: API calls limited to prevent rate limiting
- **Progressive Enhancement**: Graceful degradation for older browsers

### Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

### Development Guidelines
1. Follow React best practices and hooks patterns
2. Use TypeScript for new features (migration in progress)
3. Maintain consistent code style with Prettier and ESLint
4. Write comprehensive tests for new functionality
5. Update documentation for new features

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **ESA Space Debris Office** - Research and data insights
- **NASA Orbital Debris Program** - Educational resources
- **NOAA SWPC** - Real-time space weather data
- **CesiumJS** - 3D globe visualization platform
- **Three.js** - 3D graphics library
- **Launch Library** - Comprehensive launch data

## 📞 Support

For support and questions:
- Create an issue on GitHub
- Email: support@astrosafe.space
- Documentation: [docs.astrosafe.space](https://docs.astrosafe.space)

---

**AstroSafe** - Protecting our orbital environment through advanced monitoring and education.

*Built with ❤️ for space safety and sustainability.*+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
