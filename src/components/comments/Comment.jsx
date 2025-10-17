import React, { useState } from 'react';
import { formatDate } from '../../utils/dateHelpers';


// Reply icon as before (can be replaced by SVG)
const ReplyIcon = () => (
  <span style={{ fontSize: 18, fontWeight: 'bold', lineHeight: 1 }}>↩</span>
);

const Comment = ({ comment }) => {
  const [votes, setVotes] = useState(comment.upvotes);
  const [isUpvoted, setIsUpvoted] = useState(false);
  const [isDownvoted, setIsDownvoted] = useState(false);
  const [showReplies, setShowReplies] = useState(false);
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [children, setChildren] = useState(comment.children || []);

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

  const handleReplyToggle = () => {
    setShowReplyForm(!showReplyForm);
  };

  const handleReplyChange = (e) => {
    setReplyText(e.target.value);
  };

  const handleReplySubmit = () => {
    if (replyText.trim() === '') return;

    const newReply = {
      id: Date.now(),
      text: replyText,
      user: {
        name: 'Current User',
        avatar: 'https://i.pravatar.cc/150?img=68'
      },
      upvotes: 0,
      created_at: new Date().toISOString(),
      parent_id: comment.id,
      children: []
    };

    setChildren([...children, newReply]);
    setReplyText('');
    setShowReplyForm(false);
    setShowReplies(true);
  };

  return (
    <div style={{ marginLeft: comment.parent_id ? 30 : 0, marginTop: 15, borderLeft: '2px solid #ccc', paddingLeft: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 5 }}>
        <img
          src={comment.user.avatar}
          alt="avatar"
          style={{ width: 32, height: 32, borderRadius: '50%', marginRight: 8 }}
        />
        <div>
          <strong>{comment.user.name}</strong>
          <span style={{ color: '#777', marginLeft: 6 }}>{formatDate(comment.created_at)}</span>
        </div>
      </div>

      <p>{comment.text}</p>

      <div style={{ display: 'flex', justifyContent: 'start', alignItems: 'center', width: 100, userSelect: 'none', gap: 8 }}>
        <button
          onClick={handleUpvote}
          style={{
            cursor: 'pointer',
            border: 'none',
            background: 'none',
            fontSize: 24,
            lineHeight: 1,
            color: isUpvoted ? 'orange' : '#888',
          }}
          aria-label="Upvote"
          title={isUpvoted ? 'Already upvoted' : 'Upvote'}
        >
          ▲
        </button>
        <span style={{ fontWeight: 'bold' }}>{votes}</span>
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
          aria-label="Downvote"
          title={isDownvoted ? 'Already downvoted' : 'Downvote'}
        >
          ▼
        </button>
        <button
          onClick={handleReplyToggle}
          style={{
            cursor: 'pointer',
            border: 'none',
            background: 'none',
            color: '#7c7c7cff',
            fontSize: 18,
            padding: 0,
            marginTop: '0.5vh',
            display: 'flex',
            alignItems: 'center',
          }}
          aria-label="Reply"
          title="Reply"
        >
          <ReplyIcon />
        </button>
      </div>

      {showReplyForm && (
        <div style={{slider:'none', width: '70%', marginTop: 8, display: 'flex', position: 'relative' }}>
          <textarea
            value={replyText}
            onChange={handleReplyChange}
            rows={3}
            style={{
              backgroundColor: "#1e1e1e",
              color: "white",
              width: '100%',
              resize: 'vertical',
            }}
            placeholder="Write your reply..."
          />
          <button
            onClick={handleReplySubmit}
            title="Submit"
            aria-label="Submit reply"
            style={{
              position: 'absolute',
              top: 6,           // place near the top
              right: 10,
              width: 24,
              height: 24,
              fontSize: 18,     // small, like reply button
              color: '#007bff', // matches reply button color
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
      )}


      {children.length > 0 && (
        <div>
          <button
            onClick={() => setShowReplies(!showReplies)}
            style={{
              cursor: 'pointer',
              background: 'none',
              border: 'none',
              color: '#007bff',
              padding: 0,
              marginBottom: 8,
            }}
          >
            {showReplies ? 'Hide replies' : `View replies (${children.length})`}
          </button>

          {showReplies &&
            children.map(child => <Comment key={child.id} comment={child} />)}
        </div>
      )}
    </div>
  );
};

export default Comment;
