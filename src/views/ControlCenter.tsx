
import { useNavigate } from 'react-router-dom';
import { 
  PlusSquare, 
  Search as SearchIcon, 
  User as UserIcon, 
  Bell, 
  Compass, 
  Plus, 
  Ban, 
  LogOut 
} from 'lucide-react';
import type { User } from '../services/db';

export function ControlCenter({ setCurrentUser }: { setCurrentUser: (u: User | null) => void }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem('currentUser');
    setCurrentUser(null);
    navigate('/login');
  };

  const buttons = [
    { label: 'Upload Post', icon: <PlusSquare size={32} color="var(--accent-color)" />, action: () => navigate('/post') },
    { label: 'Search Users', icon: <SearchIcon size={32} color="var(--accent-color)" />, action: () => navigate('/search') },
    { label: 'My Profile', icon: <UserIcon size={32} color="var(--accent-color)" />, action: () => navigate('/myprofile') },
    { label: 'Notifications', icon: <Bell size={32} color="var(--accent-color)" />, action: () => navigate('/notifications') },
    { label: 'Discover Feed', icon: <Compass size={32} color="var(--accent-color)" />, action: () => navigate('/discover') },
    { label: 'Following List', icon: <Plus size={32} color="var(--accent-color)" />, action: () => navigate('/following') },
    { label: 'Blocked List', icon: <Ban size={32} color="var(--accent-color)" />, action: () => navigate('/blocked') },
    { label: 'Edit Profile', icon: <PlusSquare size={32} color="var(--accent-color)" />, action: () => navigate('/edit') },
    { label: 'Log Out', icon: <LogOut size={32} color="#ff4757" />, action: handleLogout }
  ];

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h2 style={{ marginTop: '90px', fontSize: '28px' }}>Control Center</h2>
      <div className="control-center-grid">
        {buttons.map((btn, idx) => (
          <button key={idx} className="cbut" onClick={btn.action}>
            {btn.icon}
            <span className="cbut-label">{btn.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
