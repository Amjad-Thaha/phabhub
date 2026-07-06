import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { MockDB } from '../services/db';
import type { User } from '../services/db';
import { getInitialsAvatar } from '../utils/images';

export function BlockedUsers({ currentUser }: { currentUser: User }) {
  const navigate = useNavigate();
  const [blocked, setBlocked] = useState<string[]>([]);

  useEffect(() => {
    setBlocked(MockDB.getBlockedList(currentUser.uname));
  }, [currentUser]);

  const handleUnblock = (target: string) => {
    MockDB.toggleBlock(currentUser.uname, target);
    setBlocked(MockDB.getBlockedList(currentUser.uname));
  };

  return (
    <div className="con-card">
      <div className="back-container-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={22} />
        </button>
        <span style={{ fontSize: '22px', fontWeight: 600 }}>Blocked Users</span>
      </div>

      {blocked.length > 0 ? (
        blocked.map(uname => {
          const uInfo = MockDB.getUser(uname);
          const about = MockDB.getAbout(uname);
          const fullName = `${about.fname} ${about.lname}`.trim() || 'Full Name';
          const propic = uInfo?.propic || getInitialsAvatar(uname);

          return (
            <div key={uname} className="notification-item">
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
              <button 
                className="ffb unfollow"
                style={{ fontSize: '12px', padding: '6px 16px' }}
                onClick={() => handleUnblock(uname)}
              >
                Unblock
              </button>
            </div>
          );
        })
      ) : (
        <div style={{ padding: '40px 20px', textAlign: 'center', color: 'var(--text-secondary)' }}>No blocked users.</div>
      )}
    </div>
  );
}
