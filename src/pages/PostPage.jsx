import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import usersJSON from '../data/users.json';
import commentsJSON from '../data/comments.json';
import articlesJSON from '../data/articles.json';
import { mergeUsersWithComments, buildCommentTree, sortCommentsRecursively } from '../utils/dataProcessor';
import Comment from '../components/comments/Comment';
import Article from '../components/Article';

const PostPage = () => {
  const { articleId } = useParams();
  const id = articleId;

  const article = articlesJSON.find(a => a.id === id);
  const poster = usersJSON.find(u => u.id === article?.userId);

  const [comments, setComments] = useState([]);
  const [newCommentText, setNewCommentText] = useState('');

  const [votes, setVotes] = useState(article?.upvotes || 0);
  const [isUpvoted, setIsUpvoted] = useState(false);
  const [isDownvoted, setIsDownvoted] = useState(false);

  useEffect(() => {
    const filteredComments = commentsJSON.filter(c =>{console.log(c.article_id+" "+id); return c.article_id === id;});
    console.log('Filtered comments:', filteredComments);

    const merged = mergeUsersWithComments(usersJSON, filteredComments);
    const tree = buildCommentTree(merged);
    const sortedTree = sortCommentsRecursively(tree);
    setComments(sortedTree);
    setVotes(article?.upvotes || 0);
  }, [id, article]);

  const handleReplyChange = (e) => {
    setNewCommentText(e.target.value);
  };

  const handleReplySubmit = () => {
    if (newCommentText.trim() === '') return;

    const newComment = {
      id: Date.now(),
      text: newCommentText,
      user: { name: 'Current User', avatar: 'https://i.pravatar.cc/150?img=68' },
      upvotes: 0,
      created_at: new Date().toISOString(),
      parent_id: null,
      children: []
    };
    setComments([newComment, ...comments]);
    setNewCommentText('');
  };

  // Article Upvote / Downvote handlers similar to comment
  const handleUpvote = () => {
    if (isUpvoted) {
      setVotes(votes - 1);
      setIsUpvoted(false);
    } else if (isDownvoted) {
      setVotes(votes + 2);
      setIsDownvoted(false);
      setIsUpvoted(true);
    } else {
      setVotes(votes + 1);
      setIsUpvoted(true);
    }
  };

  const handleDownvote = () => {
    if (isDownvoted) {
      setVotes(votes + 1);
      setIsDownvoted(false);
    } else if (isUpvoted) {
      setVotes(votes - 2);
      setIsUpvoted(false);
      setIsDownvoted(true);
    } else {
      setVotes(votes - 1);
      setIsDownvoted(true);
    }
  };

  if (!article) return <div>Article not found</div>;

 if (!article) return <div>Article not found</div>;

  return (
    <div style={{ padding: 20, maxWidth: 800, margin: 'auto' }}>
      <Article
        article={article}
        poster={poster}
        votes={votes}
        isUpvoted={isUpvoted}
        isDownvoted={isDownvoted}
        handleUpvote={handleUpvote}
        handleDownvote={handleDownvote}
      />

      {/* Comments Section */}
      <h2 style={{ marginBottom: 20, color: '#eee', borderBottom: '2px solid #007bff', paddingBottom: 6 }}>
        Comments
      </h2>

      {/* Comment input and comments list */}
      <div style={{
        width: '100%',
        position: 'relative',
        backgroundColor: "#1e1e1e",
        padding: 10,
        borderRadius: 8,
        boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
        marginBottom: 20
      }}>
        <textarea
          value={newCommentText}
          onChange={handleReplyChange}
          rows={3}
          style={{
            backgroundColor: "#1e1e1e",
            color: "white",
            width: '100%',
            resize: 'vertical',
            border: "none",
            outline: "none",
            fontSize: 14,
            borderRadius: 4
          }}
          placeholder="Write your comment..."
        />
        <button
          onClick={handleReplySubmit}
          title="Submit"
          aria-label="Submit reply"
          style={{
            position: 'absolute',
            top: 6,
            right: 10,
            width: 24,
            height: 24,
            fontSize: 18,
            color: '#007bff',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 0
          }}
        >
          ▶
        </button>
      </div>

      {/* Comments List */}
      <div>
        {comments.length === 0 && <div style={{ color: '#aaa' }}>No comments yet.</div>}
        {comments.map(comment => <Comment key={comment.id} comment={comment} />)}
      </div>
    </div>
  );
};

export default PostPage;
