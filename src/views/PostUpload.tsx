import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { MockDB } from '../services/db';
import type { User } from '../services/db';

export function PostUpload({ currentUser }: { currentUser: User }) {
  const navigate = useNavigate();
  const [images, setImages] = useState<string[]>([]);
  const [description, setDescription] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!file.type.match('image')) continue;

      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setImages(prev => [...prev, event.target!.result as string]);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (images.length === 0) return;
    MockDB.createPost(currentUser.uname, description, images);
    navigate('/myprofile');
  };

  return (
    <div className="con-card">
      <div className="back-container-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
        </button>
        <span style={{ fontSize: '20px', fontWeight: 600 }}>Create Post</span>
      </div>

      <div className="upload-container" style={{ padding: '24px 20px' }}>
        <input 
          type="file" 
          multiple 
          accept="image/*" 
          style={{ display: 'none' }} 
          ref={fileInputRef}
          onChange={handleFileChange}
        />
        <button className="add-upload-btn" style={{ width: '100%', maxWidth: '280px', margin: '0 auto 20px auto', display: 'block' }} onClick={() => fileInputRef.current?.click()}>
          Choose Images
        </button>

        <div className="upload-preview-grid" style={{ marginBottom: '20px', minHeight: images.length > 0 ? '120px' : '0' }}>
          {images.map((img, idx) => (
            <div key={idx} className="upload-preview-item">
              <img src={img} alt="" />
              <button className="upload-remove-btn" onClick={() => setImages(prev => prev.filter((_, i) => i !== idx))}>✕</button>
            </div>
          ))}
        </div>

        <form onSubmit={handleUpload} style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
          <textarea 
            className="tare" 
            placeholder="Write a caption..."
            value={description}
            onChange={e => setDescription(e.target.value)}
            style={{ width: '100%', minHeight: '80px', borderRadius: '12px', padding: '12px', resize: 'vertical' }}
          />
          <button 
            type="submit" 
            className="logb" 
            disabled={images.length === 0}
            style={{ width: '100%', maxWidth: '280px', margin: 0, opacity: images.length === 0 ? 0.5 : 1 }}
          >
            Share Post
          </button>
        </form>
      </div>
    </div>
  );
}
