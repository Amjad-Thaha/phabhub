import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, Compass, Bell, User as UserIcon } from 'lucide-react';
import type { User } from '../services/db';

interface LayoutProps {
  children: React.ReactNode;
  currentUser: User | null;
}

export function Layout({ children, currentUser }: LayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();

  if (!currentUser) return <>{children}</>;

  const activePath = location.pathname;

  return (
    <div>
      {/* Top Header Bar */}
      <div className="top">
        <span className="logo" onClick={() => navigate('/discover')}>PhabHub</span>
        <span className="tbar">
          <button 
            className={`tbut-icon ${activePath === '/ccenter' ? 'active' : ''}`} 
            onClick={() => navigate('/ccenter')}
            title="Control Center"
          >
            <Menu size={24} />
          </button>
          <button 
            className={`tbut-icon ${activePath === '/discover' ? 'active' : ''}`} 
            onClick={() => navigate('/discover')}
            title="Discover Feed"
          >
            <Compass size={24} />
          </button>
          <button 
            className={`tbut-icon ${activePath === '/notifications' ? 'active' : ''}`} 
            onClick={() => navigate('/notifications')}
            title="Notifications"
          >
            <Bell size={24} />
          </button>
          <button 
            className={`tbut-icon ${activePath === '/myprofile' ? 'active' : ''}`} 
            onClick={() => navigate('/myprofile')}
            title="My Profile"
          >
            <UserIcon size={24} />
          </button>
        </span>
      </div>

      {/* Main Page Content */}
      {children}

      {/* Bottom Nav Bar (Mobile Layout) */}
      <div className="bobar">
        <button 
          className={`tbut-icon ${activePath === '/ccenter' ? 'active' : ''}`} 
          onClick={() => navigate('/ccenter')}
        >
          <Menu size={24} />
        </button>
        <button 
          className={`tbut-icon ${activePath === '/discover' ? 'active' : ''}`} 
          onClick={() => navigate('/discover')}
        >
          <Compass size={24} />
        </button>
        <button 
          className={`tbut-icon ${activePath === '/notifications' ? 'active' : ''}`} 
          onClick={() => navigate('/notifications')}
        >
          <Bell size={24} />
        </button>
        <button 
          className={`tbut-icon ${activePath === '/myprofile' ? 'active' : ''}`} 
          onClick={() => navigate('/myprofile')}
        >
          <UserIcon size={24} />
        </button>
      </div>
    </div>
  );
}
