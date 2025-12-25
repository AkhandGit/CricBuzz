import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import MatchDetails from './pages/MatchDetails';
import Series from './pages/Series';
import SeriesDetails from './pages/SeriesDetails';
import Teams from './pages/Teams';
import TeamDetails from './pages/TeamDetails';
import NotFound from './pages/NotFound';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          
          <Route path="/" element={<Home />} />
          
          
          <Route path="/match/:id" element={<MatchDetails />} />
          
          
          <Route path="/series" element={<Series />} />
          <Route path="/series/:id" element={<SeriesDetails />} />
          
          
          <Route path="/teams" element={<Teams />} />
          <Route path="/team/:name" element={<TeamDetails />} />
          
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;