import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './FarmerDashboard.css';

function FarmerDashboard({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    // clear stored user session and redirect to login
    try {
      localStorage.removeItem('user');
    } catch (e) {
      // ignore
    }
    // clear app-level user state if provided
    try {
      if (typeof setUser === 'function') setUser(null);
    } catch (e) {
      // ignore
    }
    navigate('/login');
  };
  // Form states
  const [farmLocation, setFarmLocation] = useState('');
  const [weatherDesc, setWeatherDesc] = useState('');
  const [soilAnalysis, setSoilAnalysis] = useState('');
  const [marketTrends, setMarketTrends] = useState('');

  // Mock data
  const schemes = [
    {
      title: "PM-KISAN Scheme",
      description: "Financial support for small and marginal farmers.",
      status: "eligible",
      link: "https://pmkisan.gov.in/"
    },
    {
      title: "Pradhan Mantri Fasal Bima Yojana",
      description: "Crop insurance against natural calamities.",
      status: "pending",
      link: "https://pmfby.gov.in/"
    },
    {
      title: "Soil Health Card Scheme",
      description: "Assistance for soil nutrient analysis and management.",
      status: "applied",
      link: "https://www.soilhealth.dac.gov.in/"
    }
  ];

  const recommendedCrops = [
    {
      name: "Wheat",
      description: "Ideal for winter season",
      season: "Rabi",
      yield: "45-50 quintals/hectare"
    },
    {
      name: "Soybean",
      description: "High market demand",
      season: "Kharif",
      yield: "25-30 quintals/hectare"
    }
  ];

  const handleGetRecommendations = () => {
    // Will be implemented with actual API calls
    console.log('Getting recommendations...');
  };

  // load recent articles to surface for farmers
  const [recentArticles, setRecentArticles] = useState([]);
  useEffect(() => {
    try {
      const raw = localStorage.getItem('articles');
      const arr = raw ? JSON.parse(raw) : [];
      setRecentArticles(Array.isArray(arr) ? arr.slice(0,3) : []);
    } catch (e) {
      setRecentArticles([]);
    }
  }, []);

  // derive display name from props or localStorage fallback
  let storedUser = user;
  if (!storedUser) {
    try {
      const raw = localStorage.getItem('user');
      storedUser = raw ? JSON.parse(raw) : null;
    } catch (e) {
      storedUser = null;
    }
  }

  let displayName = 'Farmer';
  if (storedUser) {
    if (typeof storedUser === 'string') displayName = storedUser;
    else if (storedUser.name) displayName = storedUser.name;
    else if (storedUser.username) displayName = storedUser.username;
    else if (storedUser.email) displayName = String(storedUser.email).split('@')[0];
  }

  return (
    <div className="farmer-dashboard">
      <header className="dashboard-header">
        <div className="header-left">
          <h1>Welcome, {displayName}!</h1>
          <p className="subtitle">Here's your farm's overview for today</p>
        </div>

        <div className="header-right">
          <button
            className="home-button"
            onClick={() => navigate('/')}
            aria-label="Home"
            title="Go to Home"
          >
            Home
          </button>

          <button className="logout-button" onClick={handleLogout} aria-label="Logout">
            Logout
          </button>
        </div>
      </header>

      <div className="dashboard-grid">
        {/* Weather Forecast Section */}
        <section className="weather-section">
          <div className="section-header">
            <h2>Weather Forecast</h2>
            <p>7-day forecast for your location</p>
          </div>
          
          <div className="weather-week">
            <div className="weather-days">
              {[
                { day: 'Mon', icon: '☀️', temp: '28°', desc: 'Sunny', color: '#FFB900' },
                { day: 'Tue', icon: '⛅', temp: '26°', desc: 'Partly Cloudy', color: '#98DFFF' },
                { day: 'Wed', icon: '☀️', temp: '30°', desc: 'Hot', color: '#FFB900' },
                { day: 'Thu', icon: '🌧️', temp: '24°', desc: 'Rain', color: '#7BB2FF' },
                { day: 'Fri', icon: '☀️', temp: '29°', desc: 'Clear', color: '#FFB900' },
                { day: 'Sat', icon: '⛈️', temp: '27°', desc: 'Storm', color: '#6B7280' },
                { day: 'Sun', icon: '☀️', temp: '31°', desc: 'Hot', color: '#FFB900' }
              ].map((day, index) => (
                <div 
                  key={index} 
                  className="weather-day" 
                  style={{ backgroundColor: `${day.color}15` }}
                  title={day.desc}
                >
                  <span className="day">{day.day}</span>
                  <span className="weather-icon">{day.icon}</span>
                  <span className="temperature">{day.temp}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="monthly-outlook">
            <h3>Monthly Overview</h3>
            <div className="outlook-grid">
              <div 
                className="outlook-item" 
                style={{ backgroundColor: '#FF6B6B15' }}
                title="Average temperature for the month"
              >
                <span className="outlook-icon">🌡️</span>
                <span className="outlook-label">Average Temperature</span>
                <span className="outlook-value">27.5°C</span>
              </div>
              <div 
                className="outlook-item" 
                style={{ backgroundColor: '#4DABF715' }}
                title="Expected rainfall this month"
              >
                <span className="outlook-icon">💧</span>
                <span className="outlook-label">Expected Rainfall</span>
                <span className="outlook-value">80mm</span>
              </div>
              <div 
                className="outlook-item" 
                style={{ backgroundColor: '#FFB90015' }}
                title="Total sunshine hours expected"
              >
                <span className="outlook-icon">☀️</span>
                <span className="outlook-label">Sunshine Hours</span>
                <span className="outlook-value">210 hrs</span>
              </div>
            </div>
          </div>
        </section>

        {/* Government Schemes Section */}
        <section className="schemes-section">
          <div className="section-header">
            <h2>Available Schemes</h2>
            <p>Government schemes you may be eligible for</p>
          </div>
          
          <div className="schemes-container">
            {schemes.map((scheme, index) => (
              <div key={index} className="scheme-card">
                <div className="scheme-header">
                  <h3>{scheme.title}</h3>
                  <span className={`status ${scheme.status}`}>
                    {scheme.status.charAt(0).toUpperCase() + scheme.status.slice(1)}
                  </span>
                </div>
                <p>{scheme.description}</p>
                <a 
                  href={scheme.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="learn-more-link"
                >
                  View Details →
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Crop Recommendations */}
        <section className="schemes-section">
          <div className="section-header">
            <h2>Recommended Crops</h2>
            <p>Based on soil and weather conditions</p>
          </div>
          
          <div className="schemes-container">
            {recommendedCrops.map((crop, index) => (
              <div key={index} className="scheme-card">
                <div className="scheme-header">
                  <h3>{crop.name}</h3>
                  <span className="status eligible">Recommended</span>
                </div>
                <p>{crop.description}</p>
                <div className="crop-details">
                  <span>🌱 Season: {crop.season}</span>
                  <span>📊 Expected Yield: {crop.yield}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Articles for Farmers */}
        <section className="schemes-section">
          <div className="section-header">
            <h2>Recent Articles</h2>
            <p>Latest from experts</p>
          </div>
          <div className="schemes-container">
            {recentArticles.length ? recentArticles.map(a => (
              <div key={a.id} className="scheme-card">
                <h3><Link to={`/article/${a.id}`}>{a.title}</Link></h3>
                <p>By: {a.author}</p>
                <p>{(a.content || '').substring(0,100)}{(a.content||'').length>100?'...':''}</p>
                <Link to={`/article/${a.id}`} className="learn-more-link">Read →</Link>
              </div>
            )) : <p style={{padding:'1rem'}}>No articles yet.</p>}
          </div>
        </section>
      </div>
    </div>
  );
}

export default FarmerDashboard;