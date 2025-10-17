function Article({ article, poster, votes, isUpvoted, isDownvoted, handleUpvote, handleDownvote }) {
  return (
    <div style={{
      border: '1px solid #444',
      borderRadius: 10,
      padding: 20,
      marginBottom: 30,
      backgroundColor: '#1f1f1f'
    }}>
      {poster && (
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 15 }}>
          <img src={poster.avatar} alt="poster avatar" style={{ width: 50, height: 50, borderRadius: '50%', marginRight: 12 }} />
          <div style={{ fontWeight: 'bold', fontSize: 16, color: '#ccc' }}>{poster.name}</div>
        </div>
      )}

      <h1 style={{ fontSize: '1.7rem', marginBottom: 12, color: 'white' }}>{article.title}</h1>

      <p style={{ fontSize: '1rem', lineHeight: 1.6, color: '#ddd' }}>{article.description}</p>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 10, userSelect: 'none' }}>
        <button
          onClick={handleUpvote}
          style={{
            cursor: 'pointer',
            border: 'none',
            background: 'none',
            fontSize: 24,
            color: isUpvoted ? 'orange' : '#888',
            lineHeight: 1
          }}
        >▲</button>
        <span style={{ fontWeight: 'bold', color: '#ddd' }}>{votes}</span>
        <button
          onClick={handleDownvote}
          style={{
            cursor: 'pointer',
            border: 'none',
            background: 'none',
            fontSize: 24,
            lineHeight: 1,
            color: isDownvoted ? 'blue' : '#888',
          }}
        >▼</button>
      </div>
    </div>
  );
}

export default Article;
