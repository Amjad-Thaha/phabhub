import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, MessageCircle } from 'lucide-react';
import { MockDB } from '../services/db';
import type { User, Post } from '../services/db';
import { getInitialsAvatar, getPostFallbackImage, splitPics } from '../utils/images';

export function MyProfile({ currentUser }: { currentUser: User }) {
  const navigate = useNavigate();
  const [posts, setPosts] = useState<Post[]>([]);
  const about = MockDB.getAbout(currentUser.uname);
  const followersCount = MockDB.getFollowersCount(currentUser.uname);
  const followingCount = MockDB.getFollowingCount(currentUser.uname);

  useEffect(() => {
    setPosts(MockDB.getUserPosts(currentUser.uname));
  }, [currentUser]);

  const profilePic = currentUser.propic || getInitialsAvatar(currentUser.uname);
  const fullName = `${about.fname} ${about.lname}`.trim() || 'Full Name';

  return (
    <div className="profile-container">
      <div className="det">
        <button className="prop" onClick={() => navigate('/crop')}>
          <img 
            src={profilePic} 
            alt="" 
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = getInitialsAvatar(currentUser.uname);
            }}
          />
        </button>
        <div className="profile-info">
          <div className="profile-header-top">
            <span className="profile-username">{currentUser.uname}</span>
            <button className="ffb unfollow" onClick={() => navigate('/edit')}>Edit Profile</button>
          </div>
          <div className="num">
            <div><span>{posts.length}</span> posts</div>
            <div style={{ cursor: 'pointer' }} onClick={() => navigate('/followers')}>
              <span>{followersCount}</span> followers
            </div>
            <div style={{ cursor: 'pointer' }} onClick={() => navigate('/following')}>
              <span>{followingCount}</span> following
            </div>
          </div>
          <div className="pdes">
            <strong>{fullName}</strong>
            <br />
            {about.des || 'No bio description yet.'}
          </div>
        </div>
      </div>

      <div className="container-profile-grid">
        <div className="gallery">
          {posts.map(post => {
            const firstImg = splitPics(post.pic)[0];
            const likes = MockDB.getPostLikesCount(post.id);
            const comments = MockDB.getCommentsCount(post.id);
            return (
              <div 
                key={post.id} 
                className="gallery-item"
                onClick={() => navigate(`/pics/${currentUser.uname}`)}
              >
                <img 
                  src={firstImg} 
                  alt="" 
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = getPostFallbackImage(post.id, post.des);
                  }}
                />
                <div className="gallery-item-info">
                  <span><Heart size={20} fill="white" /> {likes}</span>
                  <span><MessageCircle size={20} fill="white" /> {comments}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
