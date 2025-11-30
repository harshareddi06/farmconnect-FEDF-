import './Home.css';
import inspiration from '../data/inspirationArticles';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home">

      <main className="main-content">
        <section className="hero">
          <h1>Welcome to FarmConnect</h1>
          <p>Your one-stop platform for farming insights, weather updates, and agricultural expertise</p>
          <div className="cta-buttons">
            <Link to="/login" className="cta-button login-hero">Login</Link>
            <Link to="/signup" className="cta-button cta-button-secondary">Sign Up</Link>
          </div>
        </section>

        <section className="features">
          <h2>Our Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>For Farmers</h3>
              <p>Access weather forecasts, crop recommendations, and government schemes</p>
            </div>
            <div className="feature-card">
              <h3>For Experts</h3>
              <p>Share your knowledge and help farmers with expert advice</p>
            </div>
            {/* Public section removed - only Farmers and Experts supported */}
          </div>
        </section>

        <section className="features">
          <h2>Inspiring Stories</h2>
          <div className="features-grid">
            {inspiration.map(item => (
              <div key={item.id} className="feature-card">
                <h3><Link to={`/article/${item.id}`}>{item.title}</Link></h3>
                <p>{item.content.substring(0,120)}...</p>
                <Link to={`/article/${item.id}`} className="cta-button cta-button-secondary">Read</Link>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="home-footer">
        <p>&copy; 2025 FarmConnect. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;