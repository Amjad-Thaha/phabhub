import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { MockDB } from '../services/db';
import type { User } from '../services/db';

export function EditProfile({ currentUser }: { currentUser: User }) {
  const navigate = useNavigate();
  const [fname, setFname] = useState('');
  const [lname, setLname] = useState('');
  const [des, setDes] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    const about = MockDB.getAbout(currentUser.uname);
    setFname(about.fname);
    setLname(about.lname);
    setDes(about.des);
    setPhone(about.phone);
  }, [currentUser]);

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    MockDB.saveAbout(currentUser.uname, fname, lname, des, phone);
    navigate('/myprofile');
  };

  return (
    <div className="con-card">
      <div className="back-container-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={22} />
        </button>
        <span style={{ fontSize: '22px', fontWeight: 600 }}>Edit Profile</span>
      </div>

      <div style={{ padding: '24px' }}>
        <form onSubmit={handleUpdate} style={{ textAlign: 'center' }}>
          <div style={{ display: 'flex', gap: '15px' }}>
            <input 
              type="text" 
              placeholder="First Name" 
              value={fname}
              onChange={e => setFname(e.target.value)}
              className="logi" 
            />
            <input 
              type="text" 
              placeholder="Last Name" 
              value={lname}
              onChange={e => setLname(e.target.value)}
              className="logi" 
            />
          </div>
          <input 
            type="text" 
            placeholder="Bio Description" 
            value={des}
            onChange={e => setDes(e.target.value)}
            className="logi" 
          />
          <input 
            type="text" 
            placeholder="Phone Number" 
            value={phone}
            onChange={e => setPhone(e.target.value)}
            className="logi" 
            maxLength={10}
          />
          <button type="submit" className="logb">Save Profile Info</button>
        </form>

        <hr />
        <div style={{ textAlign: 'center', marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
          <button className="sinb" style={{ width: '220px' }} onClick={() => navigate('/changepass')}>Update Password</button>
          <button className="sinb" style={{ width: '220px' }} onClick={() => navigate('/crop')}>Change Avatar Photo</button>
        </div>
      </div>
    </div>
  );
}
