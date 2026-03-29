import React, { useState, useEffect, useRef } from 'react';
import VideoCard from './VideoCard';

const VideoFeed = ({ videos, onLikeVideo }) => {
  const [activeVideoId, setActiveVideoId] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    // Observer for detecting which video is at least 60% in view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveVideoId(entry.target.getAttribute('data-video-id'));
          }
        });
      },
      {
        root: containerRef.current,
        threshold: 0.6, // Trigger when 60% of original is visible
      }
    );

    // Get all direct children wrappers
    const cards = containerRef.current.querySelectorAll('.reel-wrapper');
    cards.forEach((card) => observer.observe(card));

    // Handle initial state
    if (cards.length > 0 && !activeVideoId) {
      setActiveVideoId(cards[0].getAttribute('data-video-id'));
    }

    return () => {
      cards.forEach((card) => observer.unobserve(card));
      observer.disconnect();
    };
  }, [videos]);

  return (
    <div 
      ref={containerRef}
      className="video-feed-container w-full h-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide bg-black"
    >
      {videos.map((item, index) => (
        <div 
          key={item._id || index}
          data-video-id={item._id}
          className="reel-wrapper w-full h-full snap-start relative"
        >
          <VideoCard 
            item={item} 
            isActive={activeVideoId === item._id} 
            onLike={onLikeVideo}
          />
        </div>
      ))}
    </div>
  );
};

export default VideoFeed;
