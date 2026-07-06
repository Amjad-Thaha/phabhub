import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { MockDB, sha1 } from '../services/db';
import type { User } from '../services/db';

export function ChangePass({ currentUser }: { currentUser: User }) {
  const navigate = useNavigate();
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = async (e: React.FormEvent) => {
    e.preventDefault();
    const hash = await sha1(currentPass);
    if (currentUser.pass !== hash) {
      setError('Incorrect current password.');
      setSuccess('');
      return;
    }

    const newHash = await sha1(newPass);
    MockDB.updatePassword(currentUser.uname, newHash);
    
    const updatedUser = { ...currentUser, pass: newHash };
    sessionStorage.setItem('currentUser', JSON.stringify(updatedUser));
    
    setSuccess('Password updated successfully!');
    setError('');
    setTimeout(() => {
      navigate('/myprofile');
    }, 1500);
  };

  return (
    <div className="con-card">
      <div className="back-container-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={22} />
        </button>
        <span style={{ fontSize: '22px', fontWeight: 600 }}>Change Password</span>
      </div>

      <div style={{ padding: '24px', textAlign: 'center' }}>
        <form onSubmit={handleChange}>
          <input 
            type="password" 
            placeholder="Current Password" 
            className="logi" 
            value={currentPass}
            onChange={e => setCurrentPass(e.target.value)}
            required 
          />
          <br /><br />
          <input 
            type="password" 
            placeholder="New Password" 
            className="logi" 
            value={newPass}
            onChange={e => setNewPass(e.target.value)}
            required 
          />
          <br /><br />
          {error && <p style={{ color: '#ff4757', marginBottom: '10px' }}>{error}</p>}
          {success && <p style={{ color: '#2ed573', marginBottom: '10px' }}>{success}</p>}
          <button type="submit" className="logb">Change</button>
        </form>
      </div>
    </div>
  );
}
