import React from 'react';
import { Link } from 'react-router-dom';
import articlesJSON from '../data/articles.json';
import usersJSON from '../data/users.json';

const truncateWords = (text, wordLimit) => {
  const words = text.split(' ');
  if (words.length <= wordLimit) return text;
  return words.slice(0, wordLimit).join(' ') + '...';
};

const ArticlesPage = () => {
  return (
    <div>
      <h1 style={{ marginLeft: 16 }}>Articles</h1>
      {articlesJSON.map(article => {
        const poster = usersJSON.find(u => u.id === article.userId);
        return (
          <Link key={article.id} to={`/post/${article.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            <div style={{ background: '#222', color: '#eee', margin: 16, padding: 16, borderRadius: 8, position: 'relative' }}>
              {poster && (
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                  <img 
                    src={poster.avatar}
                    alt={poster.name}
                    style={{ width: 40, height: 40, borderRadius: '50%', marginRight: 8 }}
                  />
                  <div style={{ fontWeight: 'bold' }}>{poster.name}</div>
                </div>
              )}
              <h2>{article.title}</h2>
              <p>{truncateWords(article.description, 10)}</p>
              <div style={{ marginTop: 12, fontWeight: 'bold', color: '#007bff' }}>
                → View full post
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default ArticlesPage;
