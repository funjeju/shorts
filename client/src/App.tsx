import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import Contests from './pages/Contests';
import Results from './pages/Results';
import Profile from './pages/Profile';
import SubmitVideo from './pages/SubmitVideo';
import './index.css';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contests" element={<Contests />} />
            <Route path="/results" element={<Results />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/submit/:contestId" element={<SubmitVideo />} />
          </Routes>
          <BottomNav />
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;
