import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { MockDB } from '../services/db';
import type { User, Notification } from '../services/db';
import { getInitialsAvatar } from '../utils/images';
import { formatRelativeTime } from '../components/formatRelativeTime';

export function Notifications({ currentUser }: { currentUser: User }) {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    setNotifications(MockDB.getNotifications(currentUser.uname));
  }, [currentUser]);

  const handleClear = (e: React.FormEvent) => {
    e.preventDefault();
    MockDB.clearNotifications(currentUser.uname);
    setNotifications(MockDB.getNotifications(currentUser.uname));
  };

  const handleNotiClick = (n: Notification) => {
    MockDB.markNotificationSeen(n.id);
    navigate(`/pics/${currentUser.uname}`);
  };

  return (
    <div className="con-card">
      <div className="back-container-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={22} />
        </button>
        <span style={{ fontSize: '22px', fontWeight: 600 }}>Notifications</span>
      </div>

      {notifications.length > 0 ? (
        notifications.map(n => {
          const uInfo = MockDB.getUser(n.ufrom);
          const relativeTime = formatRelativeTime(n.date);
          const propic = uInfo?.propic || getInitialsAvatar(n.ufrom);
          const isUnread = n.status === 'no';

          return (
            <div 
              key={n.id} 
              className={`notification-item ${isUnread ? 'unread' : ''}`}
              onClick={() => handleNotiClick(n)}
            >
              <div className="notification-item-left">
                <img 
                  src={propic} 
                  className="pimg" 
                  style={{ width: '48px', height: '48px' }} 
                  alt="" 
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = getInitialsAvatar(n.ufrom);
                  }}
                />
                <div className="result-item-info">
                  <span className={`uname-noti ${isUnread ? 'unread' : ''}`}>{n.ufrom}</span>
                  <span className="txt">
                    {n.type === 'like' ? 'Liked your photo' : 'Commented on your photo'}
                  </span>
                </div>
              </div>
              <div className="notification-item-right">{relativeTime}</div>
            </div>
          );
        })
      ) : (
        <div style={{ padding: '40px 20px', textAlign: 'center', color: 'var(--text-secondary)' }}>No new alerts.</div>
      )}

      <button className="cle" onClick={handleClear}>Clear All</button>
    </div>
  );
}
