import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MockDB, sha1 } from '../services/db';
import type { User } from '../services/db';

export function Login({ setCurrentUser }: { setCurrentUser: (u: User | null) => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const hash = await sha1(password);
    const user = MockDB.getUserByEmail(email);
    
    if (user && user.pass === hash) {
      if (user.active === 'yes') {
        sessionStorage.setItem('currentUser', JSON.stringify(user));
        setCurrentUser(user);
        navigate('/discover');
      } else {
        setError('Your account is blocked.');
      }
    } else {
      setError('Invalid email or password.');
    }
  };

  return (
    <div className="cen">
      <span className="logo">PhabHub</span>
      <br /><br />
      <form onSubmit={handleLogin}>
        <input 
          type="email" 
          placeholder="Email" 
          className="logi" 
          value={email}
          onChange={e => setEmail(e.target.value)}
          required 
        />
        <br />
        <input 
          type="password" 
          placeholder="Password" 
          className="logi" 
          value={password}
          onChange={e => setPassword(e.target.value)}
          required 
        />
        <br />
        {error && <p style={{ color: '#ff4757', fontSize: '13px', margin: '5px 0' }}>{error}</p>}
        <button type="submit" className="logb">LogIn</button>
        <hr />
        <button type="button" className="sinb" onClick={() => navigate('/signup')}>SignUp</button>
      </form>
    </div>
  );
}
