import { useState, useEffect } from 'react';
import './AdminDashboard.css';

function AdminDashboard({ user, setUser }) {
  const [stats, setStats] = useState({
    totalFarmers: 0,
    totalExperts: 0,
    totalArticles: 0
  });
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('articles');
      const arr = raw ? JSON.parse(raw) : [];
      setArticles(Array.isArray(arr) ? arr : []);
      setStats(s => ({ ...s, totalArticles: Array.isArray(arr) ? arr.length : 0 }));
    } catch (e) {
      setArticles([]);
    }
  }, []);

  const removeArticle = (id) => {
    const next = articles.filter(a => a.id !== id);
    setArticles(next);
    try { localStorage.setItem('articles', JSON.stringify(next)); } catch (e) {}
    setStats(s => ({ ...s, totalArticles: next.length }));
  };

  // derive display name
  let storedUser = user;
  if (!storedUser) {
    try { const raw = localStorage.getItem('user'); storedUser = raw ? JSON.parse(raw) : null; } catch(e) { storedUser = null; }
  }
  let displayName = 'Admin';
  if (storedUser) {
    if (typeof storedUser === 'string') displayName = storedUser;
    else if (storedUser.name) displayName = storedUser.name;
    else if (storedUser.username) displayName = storedUser.username;
    else if (storedUser.email) displayName = String(storedUser.email).split('@')[0];
  }

  const handleLogout = () => {
    try { localStorage.removeItem('user'); } catch(e){}
    try { if (typeof setUser === 'function') setUser(null); } catch(e){}
    window.location.href = '/login';
  };

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <div className="header-left">
          <h1>Welcome, {displayName}!</h1>
        </div>
        <div className="header-right">
          <button className="home-button" onClick={() => window.location.href = '/'}>Home</button>
          <button className="logout-button" onClick={handleLogout}>Logout</button>
        </div>
      </header>
      
      <div className="dashboard-content">
        <div className="stats-container">
          <div className="stat-card">
            <h3>Total Farmers</h3>
            <p>{stats.totalFarmers}</p>
          </div>
          <div className="stat-card">
            <h3>Total Experts</h3>
            <p>{stats.totalExperts}</p>
          </div>
          <div className="stat-card">
            <h3>Total Articles</h3>
            <p>{stats.totalArticles}</p>
          </div>
        </div>

        <div className="admin-actions">
          <section className="user-management">
            <h2>User Management</h2>
            {/* Add user management controls here */}
          </section>

          <section className="content-management">
            <h2>Content Management</h2>
            <div className="articles-admin">
              {articles.map(a => (
                <div key={a.id} className="article-card">
                  <h3>{a.title}</h3>
                  <p>By: {a.author || 'Unknown'}</p>
                  <div style={{display:'flex',gap:'0.5rem',marginTop:'0.5rem'}}>
                    {a.url ? <a href={a.url} target="_blank" rel="noreferrer">Open</a> : null}
                    <button onClick={() => removeArticle(a.id)} className="delete-button">Remove</button>
                  </div>
                </div>
              ))}
              {!articles.length ? <p>No articles published yet.</p> : null}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;