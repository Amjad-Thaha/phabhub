import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, MessageCircle } from 'lucide-react';
import { MockDB } from '../services/db';
import type { User, Post } from '../services/db';
import { getInitialsAvatar, getPostFallbackImage, splitPics } from '../utils/images';
import { formatRelativeTime } from './formatRelativeTime';

interface PostItemProps {
  post: Post;
  currentUser: User;
  onViewImage: (src: string) => void;
}

export function PostItem({ post, currentUser, onViewImage }: PostItemProps) {
  const navigate = useNavigate();
  const [likesCount, setLikesCount] = useState(MockDB.getPostLikesCount(post.id));
  const [isLiked, setIsLiked] = useState(MockDB.isPostLikedByUser(post.id, currentUser.uname));
  const commentsCount = MockDB.getCommentsCount(post.id);
  const postAuthor = MockDB.getUser(post.user);
  
  const handleLike = (e: React.FormEvent) => {
    e.preventDefault();
    MockDB.toggleLike(post.id, currentUser.uname);
    setLikesCount(MockDB.getPostLikesCount(post.id));
    setIsLiked(MockDB.isPostLikedByUser(post.id, currentUser.uname));
  };

  const images = splitPics(post.pic);
  const relativeTime = formatRelativeTime(post.date);
  const authorPic = postAuthor?.propic || getInitialsAvatar(post.user);

  return (
    <div className="post">
      <div className="post-header">
        <img 
          src={authorPic} 
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = getInitialsAvatar(post.user);
          }} 
          className="pimg" 
          alt="" 
        />
        <div className="udiv">
          <span 
            className="uname" 
            style={{ cursor: 'pointer' }}
            onClick={() => navigate(post.user === currentUser.uname ? '/myprofile' : `/profile/${post.user}`)}
          >
            {post.user}
          </span>
          <span className="udate">{relativeTime}</span>
        </div>
      </div>

      {images.length === 1 ? (
        <div className="picd">
          <img 
            src={images[0]} 
            className="pic" 
            alt="" 
            onClick={() => onViewImage(images[0])}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = getPostFallbackImage(post.id, post.des);
            }}
          />
        </div>
      ) : (
        <div className="gpicd">
          {images.map((img, i) => (
            <div key={i}>
              <img 
                src={img} 
                alt="" 
                onClick={() => onViewImage(img)}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = getPostFallbackImage(post.id + i, post.des);
                }}
              />
            </div>
          ))}
        </div>
      )}

      <div className="des">{post.des}</div>

      <div className="ctr">
        <form onSubmit={handleLike}>
          <button type="submit" className={isLiked ? 'liked' : ''}>
            <Heart size={20} fill={isLiked ? '#ff4757' : 'none'} />
            <span>{likesCount}</span>
          </button>
        </form>
        <button onClick={() => navigate(`/comments/${post.id}`)}>
          <MessageCircle size={20} />
          <span>{commentsCount}</span>
        </button>
      </div>
    </div>
  );
}
