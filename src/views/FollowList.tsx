import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { MockDB } from '../services/db';
import type { User } from '../services/db';
import { getInitialsAvatar } from '../utils/images';

export function FollowList({ currentUser, type }: { currentUser: User; type: 'followers' | 'following' }) {
  const navigate = useNavigate();
  const [list, setList] = useState<string[]>([]);

  useEffect(() => {
    if (type === 'following') {
      setList(MockDB.getFollowingList(currentUser.uname));
    } else {
      setList(MockDB.getFollowersList(currentUser.uname));
    }
  }, [currentUser, type]);

  return (
    <div className="con-card">
      <div className="back-container-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={22} />
        </button>
        <span style={{ fontSize: '22px', fontWeight: 600 }}>
          {type === 'following' ? 'Following' : 'Followers'}
        </span>
      </div>

      {list.length > 0 ? (
        list.map(uname => {
          const uInfo = MockDB.getUser(uname);
          const about = MockDB.getAbout(uname);
          const fullName = `${about.fname} ${about.lname}`.trim() || 'Full Name';
          const propic = uInfo?.propic || getInitialsAvatar(uname);

          return (
            <div 
              key={uname} 
              className="notification-item"
              onClick={() => navigate(uname === currentUser.uname ? '/myprofile' : `/profile/${uname}`)}
            >
              <div className="notification-item-left">
                <img 
                  src={propic} 
                  className="pimg" 
                  style={{ width: '48px', height: '48px' }} 
                  alt="" 
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = getInitialsAvatar(uname);
                  }}
                />
                <div className="result-item-info">
                  <span className="r-uname" style={{ fontWeight: 600 }}>{uname}</span>
                  <span className="txt" style={{ fontSize: '13px' }}>{fullName}</span>
                </div>
              </div>
            </div>
          );
        })
      ) : (
        <div style={{ padding: '40px 20px', textAlign: 'center', color: 'var(--text-secondary)' }}>
          {type === 'following' ? 'You are not following anyone yet.' : 'No followers yet.'}
        </div>
      )}
    </div>
  );
}
