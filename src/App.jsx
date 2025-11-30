import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './App.css';
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';
import AdminDashboard from './components/dashboard/AdminDashboard';
import FarmerDashboard from './components/dashboard/FarmerDashboard';
import ExpertDashboard from './components/dashboard/ExpertDashboard';
import ArticleView from './components/ArticleView';
// public dashboard removed - not supported
import Home from './components/Home';
import NavBar from './components/NavBar';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check for stored user session
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (err) {
        console.error('Error parsing stored user:', err);
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <Router>
      <div className="app">
  <NavBar user={user} setUser={setUser} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/signup" element={<Signup setUser={setUser} />} />
          <Route path="/admin" element={<AdminDashboard user={user} setUser={setUser} />} />
          <Route path="/farmer" element={<FarmerDashboard user={user} setUser={setUser} />} />
          <Route path="/expert" element={<ExpertDashboard user={user} setUser={setUser} />} />
          <Route path="/article/:id" element={<ArticleView />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;