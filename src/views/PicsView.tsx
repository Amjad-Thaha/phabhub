import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, X } from 'lucide-react';
import { MockDB } from '../services/db';
import type { User, Post } from '../services/db';
import { PostItem } from '../components/PostItem';

export function PicsView({ currentUser }: { currentUser: User }) {
  const { uname } = useParams<{ uname: string }>();
  const navigate = useNavigate();
  const [posts, setPosts] = useState<Post[]>([]);
  const [viewedImg, setViewedImg] = useState<string | null>(null);

  const viewUser = uname || currentUser.uname;

  useEffect(() => {
    setPosts(MockDB.getUserPosts(viewUser));
  }, [viewUser]);

  return (
    <div className="con-card">
      <div className="back-container-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={22} />
        </button>
        <span style={{ fontSize: '22px', fontWeight: 600 }}>Photos Stream</span>
      </div>

      <div style={{ padding: '0 15px' }}>
        {posts.length > 0 ? (
          posts.map(post => (
            <PostItem 
              key={post.id} 
              post={post} 
              currentUser={currentUser} 
              onViewImage={setViewedImg}
            />
          ))
        ) : (
          <div style={{ padding: '40px 20px', textAlign: 'center', color: 'var(--text-secondary)' }}>No posts to display.</div>
        )}
      </div>

      {viewedImg && (
        <div className="view-overlay" onClick={() => setViewedImg(null)}>
          <button className="view-close" onClick={() => setViewedImg(null)}><X size={26} /></button>
          <img src={viewedImg} className="view-img" alt="" onClick={e => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
}
