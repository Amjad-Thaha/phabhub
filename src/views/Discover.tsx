import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, X, Trash2 } from 'lucide-react';
import { MockDB } from '../services/db';
import type { User, Post, Outlet } from '../services/db';
import { getInitialsAvatar, getPostFallbackImage, splitPics } from '../utils/images';
import { PostItem } from '../components/PostItem';

export function Discover({ currentUser }: { currentUser: User }) {
  const navigate = useNavigate();
  const [feed, setFeed] = useState<Post[]>([]);
  const [suggestions, setSuggestions] = useState<User[]>([]);
  const [viewedImg, setViewedImg] = useState<string | null>(null);

  // Stories/Outlets States
  const [outlets, setOutlets] = useState<Outlet[]>([]);
  const [activeStoryGroup, setActiveStoryGroup] = useState<number | null>(null);
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const [storyProgress, setStoryProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const pressStartTime = useRef(0);

  // Add Outlet Form Modal States
  const [showAddModal, setShowAddModal] = useState(false);
  const [newOutletName, setNewOutletName] = useState('');
  const [newOutletPics, setNewOutletPics] = useState<string[]>([]);
  const addFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setFeed(MockDB.getDiscoverFeed(currentUser.uname));
    setSuggestions(MockDB.getSuggestedUsers(currentUser.uname).slice(0, 5));
    setOutlets(MockDB.getOutlets());
  }, [currentUser]);

  // Reset slide index and progress when group changes
  useEffect(() => {
    setActiveStoryIndex(0);
    setStoryProgress(0);
  }, [activeStoryGroup]);

  // Playback timer effect
  useEffect(() => {
    if (activeStoryGroup === null || isPaused) return;

    const currentGroup = outlets[activeStoryGroup];
    if (!currentGroup) return;

    const pics = splitPics(currentGroup.pics);

    const interval = setInterval(() => {
      setStoryProgress(prev => {
        if (prev >= 100) {
          if (activeStoryIndex < pics.length - 1) {
            setActiveStoryIndex(idx => idx + 1);
            return 0;
          } else {
            if (activeStoryGroup < outlets.length - 1) {
              setActiveStoryGroup(activeStoryGroup + 1);
              setActiveStoryIndex(0);
              return 0;
            } else {
              setActiveStoryGroup(null);
              setActiveStoryIndex(0);
              return 0;
            }
          }
        }
        return prev + 2.5; // increments every 100ms => 4 seconds per slide
      });
    }, 100);

    return () => clearInterval(interval);
  }, [activeStoryGroup, activeStoryIndex, isPaused, outlets]);

  const handlePressStart = () => {
    pressStartTime.current = Date.now();
    setIsPaused(true);
  };

  const handlePressEnd = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    setIsPaused(false);
    const duration = Date.now() - pressStartTime.current;
    if (duration > 220) {
      // Long press hold, ignore transition
      return;
    }

    let clientX = 0;
    if ('changedTouches' in e) {
      const touchEv = e as React.TouchEvent;
      if (touchEv.changedTouches && touchEv.changedTouches[0]) {
        clientX = touchEv.changedTouches[0].clientX;
      }
    } else {
      clientX = (e as React.MouseEvent).clientX;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = clientX - rect.left;
    const ratio = clickX / rect.width;

    if (activeStoryGroup === null) return;
    const currentGroup = outlets[activeStoryGroup];
    const pics = splitPics(currentGroup.pics);

    if (ratio < 0.35) {
      // Navigate Left
      if (activeStoryIndex > 0) {
        setActiveStoryIndex(idx => idx - 1);
        setStoryProgress(0);
      } else if (activeStoryGroup > 0) {
        setActiveStoryGroup(activeStoryGroup - 1);
        const prevGroup = outlets[activeStoryGroup - 1];
        const prevPics = splitPics(prevGroup.pics);
        setActiveStoryIndex(prevPics.length - 1);
        setStoryProgress(0);
      } else {
        setStoryProgress(0);
      }
    } else {
      // Navigate Right
      if (activeStoryIndex < pics.length - 1) {
        setActiveStoryIndex(idx => idx + 1);
        setStoryProgress(0);
      } else if (activeStoryGroup < outlets.length - 1) {
        setActiveStoryGroup(activeStoryGroup + 1);
        setActiveStoryIndex(0);
        setStoryProgress(0);
      } else {
        setActiveStoryGroup(null);
        setActiveStoryIndex(0);
      }
    }
  };

  const handleDeleteStory = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    if (confirm('Delete this photo outlet?')) {
      MockDB.deleteOutlet(id);
      setOutlets(MockDB.getOutlets());
      setActiveStoryGroup(null);
      setActiveStoryIndex(0);
    }
  };

  const handleAddFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!file.type.match('image')) continue;

      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setNewOutletPics(prev => [...prev, event.target!.result as string]);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreateOutletSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOutletName.trim() || newOutletPics.length === 0) return;
    MockDB.createOutlet(currentUser.uname, newOutletName, newOutletPics);
    setOutlets(MockDB.getOutlets());
    setShowAddModal(false);
    setNewOutletName('');
    setNewOutletPics([]);
  };

  return (
    <>
      <div className="cpico">
        <span className="cpico-title">Outlets</span>
        <div className="cpic">
          {/* Add story circular button */}
          <button 
            className="outb"
            onClick={() => setShowAddModal(true)}
            style={{ marginRight: '5px' }}
          >
            <div className="story-circle" style={{ background: 'linear-gradient(220deg, #0077ff 0%, #00d2ff 100%)' }}>
              <div style={{ width: '68px', height: '68px', borderRadius: '50%', background: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0077ff' }}>
                <Plus size={32} />
              </div>
            </div>
          </button>

          {outlets.map((out, idx) => {
            const pics = splitPics(out.pics);
            const firstPic = pics[0];
            const author = MockDB.getUser(out.user);
            const avatar = author?.propic || getInitialsAvatar(out.user);
            
            return (
              <button 
                key={out.id} 
                className="outb" 
                onClick={() => {
                  setActiveStoryGroup(idx);
                  setActiveStoryIndex(0);
                }}
              >
                <div className="story-circle">
                  <img 
                    src={firstPic} 
                    alt={out.name}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = avatar;
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="con">
        {feed.length > 0 ? (
          feed.map(post => (
            <PostItem 
              key={post.id} 
              post={post} 
              currentUser={currentUser} 
              onViewImage={setViewedImg}
            />
          ))
        ) : (
          <div style={{ padding: '40px 30px', textAlign: 'center', background: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
            <b style={{ fontSize: '18px' }}>No Pics to show!</b>
            <p style={{ color: 'var(--text-secondary)', marginTop: '8px', fontSize: '14px' }}>Follow other creators to discover their photo outlets.</p>
            <br />
            <button className="logb" style={{ width: 'auto', margin: 0 }} onClick={() => navigate('/search')}>Search Creators</button>
          </div>
        )}
      </div>

      <div className="rcard1">
        <span className="rcard1-title">Suggested Creators</span>
        <div className="rdiv">
          {suggestions.length > 0 ? (
            suggestions.map(sUser => {
              const pic = sUser.propic || getInitialsAvatar(sUser.uname);
              return (
                <div key={sUser.uname} className="suggested-item">
                  <div className="suggested-user-info" onClick={() => navigate(`/profile/${sUser.uname}`)}>
                    <span className="stob">
                      <img 
                        src={pic} 
                        alt="" 
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = getInitialsAvatar(sUser.uname);
                        }}
                      />
                    </span>
                    <span className="sname">{sUser.uname}</span>
                  </div>
                  <button 
                    className="suggested-follow-btn"
                    onClick={() => {
                      MockDB.toggleFollow(currentUser.uname, sUser.uname);
                      setFeed(MockDB.getDiscoverFeed(currentUser.uname));
                      setSuggestions(MockDB.getSuggestedUsers(currentUser.uname).slice(0, 5));
                    }}
                  >
                    Follow
                  </button>
                </div>
              );
            })
          ) : (
            <div style={{ color: 'grey', fontSize: '13px', textAlign: 'center' }}>No new suggestions.</div>
          )}
        </div>
      </div>

      {viewedImg && (
        <div className="view-overlay" onClick={() => setViewedImg(null)}>
          <button className="view-close" onClick={() => setViewedImg(null)}><X size={26} /></button>
          <img src={viewedImg} className="view-img" alt="" onClick={e => e.stopPropagation()} />
        </div>
      )}

      {/* Outlets Stories Fullscreen Player Modal */}
      {activeStoryGroup !== null && outlets[activeStoryGroup] && (
        <div className="story-viewer-overlay" onClick={() => setActiveStoryGroup(null)}>
          <div 
            className="story-container" 
            onClick={e => e.stopPropagation()}
            onMouseDown={handlePressStart}
            onMouseUp={handlePressEnd}
            onTouchStart={handlePressStart}
            onTouchEnd={handlePressEnd}
          >
            {/* Progress segment header */}
            <div className="story-progress-bar-container">
              {splitPics(outlets[activeStoryGroup].pics).map((_, i) => {
                let fillWidth = '0%';
                if (i < activeStoryIndex) fillWidth = '100%';
                else if (i === activeStoryIndex) fillWidth = `${storyProgress}%`;
                
                return (
                  <div key={i} className="story-progress-bg">
                    <div 
                      className="story-progress-fill" 
                      style={{ width: fillWidth }}
                    />
                  </div>
                );
              })}
            </div>

            {/* Title / Avatar / Delete / Close */}
            <div 
              className="story-header" 
              onClick={e => e.stopPropagation()}
              onMouseDown={e => e.stopPropagation()}
              onMouseUp={e => e.stopPropagation()}
              onTouchStart={e => e.stopPropagation()}
              onTouchEnd={e => e.stopPropagation()}
            >
              <div className="story-user-info">
                <span style={{ fontWeight: 700 }}>{outlets[activeStoryGroup].name}</span>
                <span style={{ fontSize: '11px', opacity: 0.8, marginLeft: '6px' }}>by {outlets[activeStoryGroup].user}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }} onClick={e => e.stopPropagation()}>
                <button 
                  className="story-close-btn" 
                  style={{ color: 'var(--liked-color)' }}
                  onClick={(e) => handleDeleteStory(e, outlets[activeStoryGroup!].id)}
                  title="Delete Outlet"
                >
                  <Trash2 size={18} />
                </button>
                <button className="story-close-btn" onClick={() => setActiveStoryGroup(null)}>
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Output Slide Cover Photo */}
            <img 
              src={splitPics(outlets[activeStoryGroup].pics)[activeStoryIndex]} 
              className="story-image" 
              alt="" 
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = getPostFallbackImage(activeStoryGroup + activeStoryIndex, 'Story Image');
              }}
            />
          </div>
        </div>
      )}

      {/* Add Story / Outlet Form Modal */}
      {showAddModal && (
        <div className="story-viewer-overlay" onClick={() => setShowAddModal(false)}>
          <div className="story-container" onClick={e => e.stopPropagation()} style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', padding: '24px 20px', justifyContent: 'flex-start', borderRadius: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginBottom: '20px' }}>
              <span style={{ fontSize: '18px', fontWeight: 700 }}>Add Photo Outlet</span>
              <button className="story-close-btn" style={{ color: 'var(--text-primary)' }} onClick={() => setShowAddModal(false)}>
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleCreateOutletSubmit} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>Outlet Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Vacation, Foodie, Portfolio" 
                  className="logi"
                  value={newOutletName}
                  onChange={e => setNewOutletName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>Photos</label>
                <input 
                  type="file" 
                  multiple 
                  accept="image/*" 
                  style={{ display: 'none' }}
                  ref={addFileInputRef}
                  onChange={handleAddFileChange}
                />
                <button 
                  type="button" 
                  className="add-upload-btn" 
                  style={{ width: '100%', margin: '0 auto 10px auto', display: 'block' }}
                  onClick={() => addFileInputRef.current?.click()}
                >
                  Choose Images
                </button>

                <div className="upload-preview-grid" style={{ minHeight: newOutletPics.length > 0 ? '100px' : '0', maxHeight: '180px', overflowY: 'auto' }}>
                  {newOutletPics.map((img, idx) => (
                    <div key={idx} className="upload-preview-item" style={{ width: '80px', height: '80px' }}>
                      <img src={img} alt="" />
                      <button type="button" className="upload-remove-btn" onClick={() => setNewOutletPics(prev => prev.filter((_, i) => i !== idx))}>✕</button>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
                <button 
                  type="submit" 
                  className="logb" 
                  disabled={!newOutletName.trim() || newOutletPics.length === 0}
                  style={{ flexGrow: 1, margin: 0, opacity: (!newOutletName.trim() || newOutletPics.length === 0) ? 0.5 : 1 }}
                >
                  Create
                </button>
                <button 
                  type="button" 
                  className="sinb" 
                  style={{ flexGrow: 1, margin: 0 }}
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
