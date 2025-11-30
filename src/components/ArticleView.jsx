import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import inspiration from '../data/inspirationArticles';
import './ArticleView.css';

function ArticleView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    // check local articles first
    try {
      const raw = localStorage.getItem('articles');
      const arr = raw ? JSON.parse(raw) : [];
      const found = arr.find(a => a.id === id);
      if (found) { setArticle(found); return; }
    } catch (e) {
      // ignore
    }
    // fallback to inspirations
    const insp = inspiration.find(a => a.id === id);
    if (insp) setArticle(insp);
  }, [id]);

  if (!article) {
    return (
      <div className="article-view">
        <div className="article-container">
          <p>Article not found.</p>
          <button onClick={() => navigate(-1)}>Go back</button>
        </div>
      </div>
    );
  }

  return (
    <div className="article-view">
      <div className="article-container">
        <button className="back" onClick={() => navigate(-1)}>← Back</button>
        <h1>{article.title}</h1>
        <p className="meta">By {article.author || article.author || 'Unknown'} • {article.timestamp ? new Date(article.timestamp).toLocaleString() : ''}</p>
        <div className="article-body">
          {article.url ? (
            <p>Original link: <a href={article.url} target="_blank" rel="noopener noreferrer">Open source</a></p>
          ) : null}
          <pre>{article.content}</pre>
        </div>
      </div>
    </div>
  );
}

export default ArticleView;