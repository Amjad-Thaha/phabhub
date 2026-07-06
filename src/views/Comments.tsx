import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { MockDB } from '../services/db';
import type { User, Comment } from '../services/db';
import { getInitialsAvatar } from '../utils/images';

export function Comments({ currentUser }: { currentUser: User }) {
  const { pid } = useParams<{ pid: string }>();
  const navigate = useNavigate();
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');

  const postId = Number(pid);

  useEffect(() => {
    setComments(MockDB.getComments(postId));
  }, [postId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    MockDB.addComment(postId, currentUser.uname, newComment);
    setNewComment('');
    setComments(MockDB.getComments(postId));
  };

  return (
    <div className="con-card">
      <div className="back-container-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={22} />
        </button>
        <span style={{ fontSize: '22px', fontWeight: 600 }}>Comments</span>
      </div>

      <div className="comment-list">
        {comments.length > 0 ? (
          comments.map(c => {
            const author = MockDB.getUser(c.user);
            const propic = author?.propic || getInitialsAvatar(c.user);
            return (
              <div key={c.id} className="comment-item">
                <img 
                  src={propic} 
                  className="pimg" 
                  style={{ width: '42px', height: '42px' }} 
                  alt="" 
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = getInitialsAvatar(c.user);
                  }}
                />
                <div style={{ flexGrow: 1 }}>
                  <span 
                    style={{ fontWeight: 600, color: '#818cf8', cursor: 'pointer', marginRight: '10px' }}
                    onClick={() => navigate(c.user === currentUser.uname ? '/myprofile' : `/profile/${c.user}`)}
                  >
                    {c.user}
                  </span>
                  <p style={{ marginTop: '4px', color: '#e2e8f0', fontSize: '14px', wordBreak: 'break-all' }}>{c.comment}</p>
                </div>
              </div>
            );
          })
        ) : (
          <div style={{ padding: '40px 20px', textAlign: 'center', color: 'var(--text-secondary)' }}>No comments yet. Be the first to leave one!</div>
        )}
      </div>

      <form className="comment-input-form" onSubmit={handleSubmit}>
        <input 
          type="text" 
          className="tare" 
          placeholder="Write a comment..." 
          value={newComment}
          onChange={e => setNewComment(e.target.value)}
        />
        <button type="submit" className="comment-btn">Comment</button>
      </form>
    </div>
  );
}
