import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ExpertDashboard.css';

function ExpertDashboard({ user, setUser }) {
  const navigate = useNavigate();

  const [articles, setArticles] = useState([]);
  const [newArticle, setNewArticle] = useState({
    title: '',
    url: '',
    content: '',
    category: 'climate'
  });
  const [editingId, setEditingId] = useState(null);

  // derive display name (same logic as Farmer)
  let storedUser = user;
  if (!storedUser) {
    try {
      const raw = localStorage.getItem('user');
      storedUser = raw ? JSON.parse(raw) : null;
    } catch (e) {
      storedUser = null;
    }
  }
  let displayName = 'Expert';
  if (storedUser) {
    if (typeof storedUser === 'string') displayName = storedUser;
    else if (storedUser.name) displayName = storedUser.name;
    else if (storedUser.username) displayName = storedUser.username;
    else if (storedUser.email) displayName = String(storedUser.email).split('@')[0];
  }

  useEffect(() => {
    const raw = localStorage.getItem('articles');
    try {
      const arr = raw ? JSON.parse(raw) : [];
      setArticles(Array.isArray(arr) ? arr : []);
    } catch (e) {
      setArticles([]);
    }
  }, []);

  const saveArticles = (next) => {
    setArticles(next);
    try {
      localStorage.setItem('articles', JSON.stringify(next));
    } catch (e) {
      // ignore
    }
  };

  const handleLogout = () => {
    try { localStorage.removeItem('user'); } catch (e) {}
    try { if (typeof setUser === 'function') setUser(null); } catch (e) {}
    navigate('/login');
  };

  const handlePublish = (e) => {
    e && e.preventDefault();
    if (!newArticle.title && !newArticle.url) return;
    const article = {
      id: Date.now().toString(),
      title: newArticle.title || newArticle.url,
      url: newArticle.url || '',
      content: newArticle.content || '',
      category: newArticle.category,
      author: displayName,
      timestamp: new Date().toISOString()
    };
    const next = [article, ...articles];
    saveArticles(next);
    setNewArticle({ title: '', url: '', content: '', category: 'climate' });
  };

  const handleDelete = (id) => {
    const next = articles.filter(a => a.id !== id);
    saveArticles(next);
  };

  const startEdit = (article) => {
    setEditingId(article.id);
    setNewArticle({ title: article.title, url: article.url, content: article.content, category: article.category });
  };

  const saveEdit = () => {
    if (!editingId) return;
    const next = articles.map(a => a.id === editingId ? { ...a, title: newArticle.title, url: newArticle.url, content: newArticle.content, category: newArticle.category } : a);
    saveArticles(next);
    setEditingId(null);
    setNewArticle({ title: '', url: '', content: '', category: 'climate' });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setNewArticle({ title: '', url: '', content: '', category: 'climate' });
  };

  return (
    <div className="expert-dashboard">
      <header className="dashboard-header">
        <div className="header-left">
          <h1>Welcome, {displayName}!</h1>
          <p className="subtitle">Share knowledge and publish articles</p>
        </div>
        <div className="header-right">
          <button className="home-button" onClick={() => navigate('/')} aria-label="Home">Home</button>
          <button className="logout-button" onClick={handleLogout} aria-label="Logout">Logout</button>
        </div>
      </header>

      <div className="dashboard-content">
        <section className="write-article">
          <h2>{editingId ? 'Edit Article' : 'Publish New Article'}</h2>
          <form className="article-form" onSubmit={(e) => { editingId ? (e.preventDefault(), saveEdit()) : handlePublish(e); }}>
            <div className="form-group">
              <label htmlFor="title">Title</label>
              <input
                type="text"
                id="title"
                value={newArticle.title}
                onChange={(e) => setNewArticle({...newArticle, title: e.target.value})}
              />
            </div>

            <div className="form-group">
              <label htmlFor="url">Paste Link (optional)</label>
              <input
                type="text"
                id="url"
                placeholder="https://example.com/article"
                value={newArticle.url}
                onChange={(e) => setNewArticle({...newArticle, url: e.target.value})}
              />
            </div>

            <div className="form-group">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                value={newArticle.category}
                onChange={(e) => setNewArticle({...newArticle, category: e.target.value})}
              >
                <option value="climate">Climate Change</option>
                <option value="crops">Crop Recommendations</option>
                <option value="techniques">Farming Techniques</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="content">Content (optional)</label>
              <textarea
                id="content"
                value={newArticle.content}
                onChange={(e) => setNewArticle({...newArticle, content: e.target.value})}
                rows="6"
              />
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button type="submit" className="submit-button">{editingId ? 'Save' : 'Publish'}</button>
              {editingId ? <button type="button" className="delete-button" onClick={cancelEdit}>Cancel</button> : null}
            </div>
          </form>
        </section>

        <section className="my-articles">
          <h2>My Articles</h2>
          <div className="articles-list">
            {articles.filter(a => a.author === displayName).map((article) => (
              <div key={article.id} className="article-card">
                <h3>
                  {article.url ? (
                    <a href={article.url} target="_blank" rel="noopener noreferrer">{article.title}</a>
                  ) : article.title}
                </h3>
                <span className="category">{article.category}</span>
                <p>{(article.content || '').substring(0, 150)}{(article.content || '').length > 150 ? '...' : ''}</p>
                <div className="article-actions">
                  <button className="edit-button" onClick={() => startEdit(article)}>Edit</button>
                  <button className="delete-button" onClick={() => handleDelete(article.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default ExpertDashboard;