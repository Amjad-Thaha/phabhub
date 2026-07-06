import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Camera } from 'lucide-react';
import { MockDB } from '../services/db';
import type { User } from '../services/db';

export function CropDP({ currentUser, setCurrentUser }: { currentUser: User; setCurrentUser: (u: User | null) => void }) {
  const navigate = useNavigate();
  const [imgSrc, setImgSrc] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const imgRef = useRef<HTMLImageElement>(null);
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setImgSrc(event.target.result as string);
          setZoom(1);
          setPosition({ x: 0, y: 0 });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (!imgRef.current) return;
    
    const canvas = document.createElement('canvas');
    canvas.width = 200;
    canvas.height = 200;
    const ctx = canvas.getContext('2d');
    
    if (ctx) {
      ctx.beginPath();
      ctx.arc(100, 100, 100, 0, Math.PI * 2);
      ctx.clip();
      
      const img = imgRef.current;
      const naturalWidth = img.naturalWidth;
      const naturalHeight = img.naturalHeight;
      const size = Math.min(naturalWidth, naturalHeight);
      const scale = (300 / size) * zoom;
      
      const dx = (100 - (naturalWidth / 2) * scale) + position.x;
      const dy = (100 - (naturalHeight / 2) * scale) + position.y;
      
      ctx.drawImage(img, dx, dy, naturalWidth * scale, naturalHeight * scale);
      
      const base64 = canvas.toDataURL('image/png');
      MockDB.updateProfilePic(currentUser.uname, base64);
      
      const updatedUser = { ...currentUser, propic: base64 };
      sessionStorage.setItem('currentUser', JSON.stringify(updatedUser));
      setCurrentUser(updatedUser);
      
      sessionStorage.removeItem('currentUser');
      setCurrentUser(null);
      alert('Avatar picture updated successfully! Please log in again.');
      navigate('/login');
    }
  };

  return (
    <div className="con-card">
      <div className="back-container-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
        </button>
        <span style={{ fontSize: '20px', fontWeight: 600 }}>Upload Avatar</span>
      </div>

      <div className="cropper-container" style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '14px', textAlign: 'center' }}>
          Select and drag to position your new profile photo
        </p>
        
        <input 
          type="file" 
          id="upload_image" 
          accept="image/*" 
          onChange={handleFileChange} 
          style={{ display: 'none' }}
        />
        
        {!imgSrc ? (
          <button 
            className="ubut" 
            onClick={() => document.getElementById('upload_image')?.click()}
            style={{ width: '200px', height: '200px', borderRadius: '50%', border: '2px dashed var(--accent-color)', color: 'var(--accent-color)', background: 'rgba(0, 119, 255, 0.03)', margin: '30px auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px', justifyContent: 'center' }}
          >
            <Camera size={38} />
            <span style={{ fontWeight: 600, fontSize: '15px' }}>Choose Photo</span>
          </button>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', alignSelf: 'stretch' }}>
            <div 
              className="crop-preview-box"
              onMouseDown={e => {
                setIsDragging(true);
                dragStart.current = { x: e.clientX - position.x, y: e.clientY - position.y };
              }}
              onMouseMove={e => {
                if (!isDragging) return;
                setPosition({ x: e.clientX - dragStart.current.x, y: e.clientY - dragStart.current.y });
              }}
              onMouseUp={() => setIsDragging(false)}
              onMouseLeave={() => setIsDragging(false)}
              style={{ cursor: 'move', userSelect: 'none', margin: '15px 0' }}
            >
              <img 
                ref={imgRef}
                src={imgSrc} 
                alt=""
                style={{
                  transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
                  transformOrigin: 'center center',
                  top: '50%',
                  left: '50%',
                  marginTop: '-150px',
                  marginLeft: '-150px',
                  width: '300px',
                  height: '300px',
                  objectFit: 'contain'
                }}
              />
            </div>
            
            <div style={{ width: '300px', margin: '20px 0' }}>
              <label style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px', textAlign: 'center' }}>Zoom Control</label>
              <input 
                type="range" 
                min="1" 
                max="3" 
                step="0.1" 
                value={zoom}
                onChange={e => setZoom(parseFloat(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--accent-color)' }}
              />
            </div>
            
            <div style={{ display: 'flex', gap: '15px', width: '300px', justifyContent: 'center', marginBottom: '15px' }}>
              <button className="logb" style={{ width: '130px', margin: 0 }} onClick={handleSave}>Upload</button>
              <button className="sinb" style={{ width: '130px', margin: 0 }} onClick={() => setImgSrc(null)}>Cancel</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
