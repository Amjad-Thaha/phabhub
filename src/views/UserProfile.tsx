import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Heart, MessageCircle, MoreHorizontal } from 'lucide-react';
import { MockDB } from '../services/db';
import type { User, Post } from '../services/db';
import { getInitialsAvatar, getPostFallbackImage, splitPics } from '../utils/images';

export function UserProfile({ currentUser }: { currentUser: User }) {
  const { uname } = useParams<{ uname: string }>();
  const navigate = useNavigate();
  const [isFollowing, setIsFollowing] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);
  const [showMenu, setShowMenu] = useState(false);

  const targetUser = MockDB.getUser(uname || '');
  
  useEffect(() => {
    if (!uname) return;
    if (MockDB.isBlocked(uname, currentUser.uname)) {
      navigate('/blocked-screen');
      return;
    }

    setIsFollowing(MockDB.isFollowing(currentUser.uname, uname));
    setPosts(MockDB.getUserPosts(uname));
  }, [uname, currentUser, navigate]);

  if (!targetUser) {
    return <div style={{ marginTop: '100px', textAlign: 'center' }}>User not found.</div>;
  }

  const about = MockDB.getAbout(targetUser.uname);
  const followersCount = MockDB.getFollowersCount(targetUser.uname);
  const followingCount = MockDB.getFollowingCount(targetUser.uname);
  const profilePic = targetUser.propic || getInitialsAvatar(targetUser.uname);
  const fullName = `${about.fname} ${about.lname}`.trim() || 'Full Name';
  const isBlockedByMe = MockDB.isBlocked(currentUser.uname, targetUser.uname);

  const handleFollowToggle = () => {
    MockDB.toggleFollow(currentUser.uname, targetUser.uname);
    setIsFollowing(MockDB.isFollowing(currentUser.uname, targetUser.uname));
  };

  const handleBlockToggle = () => {
    MockDB.toggleBlock(currentUser.uname, targetUser.uname);
    setShowMenu(false);
    if (MockDB.isBlocked(currentUser.uname, targetUser.uname)) {
      navigate('/discover');
    }
  };

  return (
    <div className="profile-container">
      <div className="det">
        <span className="prop">
          <img 
            src={profilePic} 
            alt="" 
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = getInitialsAvatar(targetUser.uname);
            }}
          />
        </span>
        <div className="profile-info">
          <div className="profile-header-top">
            <span className="profile-username">{targetUser.uname}</span>
            <button 
              className={`ffb ${isFollowing ? 'unfollow' : ''}`}
              onClick={handleFollowToggle}
            >
              {isFollowing ? 'Unfollow' : 'Follow'}
            </button>
            
            <div className="profile-menu-container">
              <button className="menu-btn" onClick={() => setShowMenu(!showMenu)}>
                <MoreHorizontal size={20} />
              </button>
              {showMenu && (
                <div className="dropdown-content">
                  <button onClick={handleBlockToggle}>
                    {isBlockedByMe ? 'Unblock User' : 'Block User'}
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="num">
            <div><span>{posts.length}</span> posts</div>
            <div><span>{followersCount}</span> followers</div>
            <div><span>{followingCount}</span> following</div>
          </div>
          <div className="pdes">
            <strong>{fullName}</strong>
            <br />
            {about.des || 'No description.'}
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
                onClick={() => navigate(`/pics/${targetUser.uname}`)}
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
