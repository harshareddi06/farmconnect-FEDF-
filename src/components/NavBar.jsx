import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './NavBar.css';

export default function NavBar({ user, setUser }) {
  const [expanded, setExpanded] = useState(false);
  const navigate = useNavigate();

  const displayName = (() => {
    if (!user) return null;
    if (typeof user === 'string') return user;
    if (user.name) return user.name;
    if (user.username) return user.username;
    if (user.email) return String(user.email).split('@')[0];
    return null;
  })();

  const goTo = (path) => {
    // Always allow navigating to home
    if (path === '/') {
      navigate('/');
      setExpanded(false);
      return;
    }

    // For other pages require login (redirect to /login if not authenticated)
    if (!user) {
      navigate('/login');
      setExpanded(false);
      return;
    }

    navigate(path);
    setExpanded(false);
  };

  const handleLogout = () => {
    try { localStorage.removeItem('user'); } catch (e) {}
    if (typeof setUser === 'function') setUser(null);
    navigate('/login');
    setExpanded(false);
  };

  return (
    <>
      {/* Left dock button (collapsed state) */}
      <div className="left-dock">
        <button className="menu-button" aria-label="Toggle menu" onClick={() => setExpanded(s => !s)}>
          ☰
        </button>
      </div>

      {/* Side navigation panel */}
      <aside className={`side-nav ${expanded ? 'open' : ''}`} aria-hidden={!expanded}>
        <div className="side-nav-header">
          <div className="logo">FarmConnect</div>
          <button className="close-button" aria-label="Close menu" onClick={() => setExpanded(false)}>✕</button>
        </div>

        <nav className="side-links">
          <button className="side-link" onClick={() => goTo('/')}>Home</button>
          <button className="side-link" onClick={() => goTo('/farmer')}>Farmer</button>
          <button className="side-link" onClick={() => goTo('/expert')}>Expert</button>
          <button className="side-link" onClick={() => goTo('/admin')}>Admin</button>
        </nav>

        <div className="side-actions">
          {displayName ? (
            <>
              <div className="nav-user">{displayName}</div>
              <button className="login-link" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <button className="login-link" onClick={() => goTo('/login')}>Login</button>
              <button className="signup-link" onClick={() => goTo('/signup')}>Sign Up</button>
            </>
          )}
        </div>
      </aside>

      {/* Top header for branding on wide screens */}
      <header className="site-header top-header">
        <nav className="nav-menu container">
          <div />
          <button className="logo-button" onClick={() => goTo('/')}>FarmConnect</button>
          <div />
        </nav>
      </header>
    </>
  );
}
