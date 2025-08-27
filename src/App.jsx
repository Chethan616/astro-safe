import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { SidebarProvider } from './contexts/SidebarContext';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Weather from './pages/Weather';
import Missions from './pages/Missions';
import Education from './pages/Education';
import './App.css';

function App() {
  return (
    <SidebarProvider>
      <Router>
        <div className="min-h-screen bg-black text-white">
          <Navbar />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/weather" element={<Weather />} />
            <Route path="/missions" element={<Missions />} />
            <Route path="/education" element={<Education />} />
          </Routes>
        </div>
      </Router>
    </SidebarProvider>
  );
}

export default App;
