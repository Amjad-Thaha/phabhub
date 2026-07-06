
import { useNavigate } from 'react-router-dom';
import { Ban } from 'lucide-react';

export function BlockedScreen() {
  const navigate = useNavigate();
  return (
    <div style={{ marginTop: '120px', textAlign: 'center', padding: '20px' }}>
      <Ban size={64} color="#ff4757" style={{ marginBottom: '20px' }} />
      <h2>Access Denied</h2>
      <p style={{ color: 'var(--text-secondary)', marginTop: '10px' }}>You have blocked this user or they have blocked you.</p>
      <button className="logb" style={{ width: 'auto', marginTop: '25px' }} onClick={() => navigate('/discover')}>Go Home</button>
    </div>
  );
}
