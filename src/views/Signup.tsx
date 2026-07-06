import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MockDB, sha1 } from '../services/db';
import type { User } from '../services/db';

export function Signup({ setCurrentUser }: { setCurrentUser: (u: User | null) => void }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    const hash = await sha1(password);
    const success = MockDB.createUser(username, email, hash, dob, gender);
    if (success) {
      sessionStorage.setItem('currentUser', JSON.stringify(success));
      setCurrentUser(success);
      navigate('/crop');
    } else {
      setError('Username or Email already exists.');
    }
  };

  return (
    <div className="cen">
      <span className="logo">PhabHub</span>
      <br /><br />
      <form onSubmit={handleSignup}>
        <input 
          type="text" 
          placeholder="Username" 
          className="logi" 
          value={username}
          onChange={e => setUsername(e.target.value)}
          required 
        />
        <br />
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
        <input 
          type="date" 
          className="logi" 
          value={dob}
          onChange={e => setDob(e.target.value)}
          required 
        />
        <br />
        <select 
          className="logi" 
          value={gender}
          onChange={e => setGender(e.target.value as 'male' | 'female')}
          required
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        {error && <p style={{ color: '#ff4757', fontSize: '13px', margin: '5px 0' }}>{error}</p>}
        <button type="submit" className="sinb">SignUp</button>
        <hr />
        <button type="button" className="logb" onClick={() => navigate('/login')}>LogIn</button>
      </form>
    </div>
  );
}
