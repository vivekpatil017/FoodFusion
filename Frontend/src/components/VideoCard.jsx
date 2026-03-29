import React, { useState, useRef, useEffect } from 'react';
import { Heart, MessageCircle, Bookmark, Share2, MoreVertical, Music2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const VideoCard = ({ item, isActive, onLike }) => {
  const videoRef = useRef(null);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showHeart, setShowHeart] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const lastTap = useRef(0);

  // Auto-play/pause logic
  useEffect(() => {
    if (isActive && videoRef.current) {
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.log("Autoplay blocked:", err));
    } else if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  }, [isActive]);

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const currentProgress = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(currentProgress);
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const handleLike = async () => {
    if (onLike) {
      await onLike(item);
      setLiked(!liked);
    }
  };

  const handleSave = async () => {
    try {
      const newSavedState = !saved;
      setSaved(newSavedState);
      await axios.post("http://localhost:3000/api/food/save", { foodId: item._id }, { withCredentials: true });
      
      const savedVideos = JSON.parse(localStorage.getItem('savedVideos') || '[]');
      if (newSavedState) {
        if (!savedVideos.find(v => v._id === item._id)) {
          localStorage.setItem('savedVideos', JSON.stringify([...savedVideos, item]));
        }
      } else {
        localStorage.setItem('savedVideos', JSON.stringify(savedVideos.filter(v => v._id !== item._id)));
      }
    } catch (err) {
      console.error("Error saving:", err);
      setSaved(saved);
    }
  };

  const handleDoubleTap = (e) => {
    const now = Date.now();
    if (now - lastTap.current < 300) {
      if (!liked) handleLike();
      setShowHeart(true);
      setTimeout(() => setShowHeart(false), 1000);
    }
    lastTap.current = now;
  };

  return (
    <div 
      className="w-full h-full relative overflow-hidden bg-black"
      onClick={handleDoubleTap}
    >
      {/* Video with subtle scale animation when active */}
      <motion.video
        ref={videoRef}
        src={item.video}
        className="w-full h-full object-cover"
        loop
        muted
        playsInline
        onTimeUpdate={handleTimeUpdate}
        onClick={(e) => { e.stopPropagation(); togglePlay(); }}
        animate={{ scale: isActive ? 1.05 : 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
      
      {/* Premium Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

      {/* Double tap heart animation */}
      <AnimatePresence>
        {showHeart && (
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1.5, opacity: 1 }}
            exit={{ scale: 2, opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none"
          >
            <Heart size={120} fill="#f43f5e" color="#f43f5e" className="drop-shadow-[0_0_20px_rgba(244,63,94,0.6)]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Right Side Actions - Raised to avoid BottomNav overlap */}
      <div className="absolute right-4 bottom-36 flex flex-col items-center gap-5 z-20">
        <ActionButton 
          icon={Heart} 
          count={item.likesCount} 
          active={liked} 
          activeColor="text-rose-500" 
          onClick={handleLike}
          activeFill="currentColor"
        />
        
        <ActionButton 
          icon={MessageCircle} 
          count={item.commentsCount} 
          onClick={() => {}} 
        />

        <ActionButton 
          icon={Bookmark} 
          count={null} 
          label={saved ? "Saved" : "Save"}
          active={saved} 
          activeColor="text-yellow-400" 
          onClick={handleSave}
          activeFill="currentColor"
        />

        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="p-2 rounded-full glass-dark text-white/80"
        >
          <Share2 size={26} strokeWidth={2.2} />
        </motion.button>
        
        <button className="p-1 rounded-full text-white/60">
          <MoreVertical size={20} />
        </button>
      </div>

      {/* Bottom Overlay Info - Raised and padded to avoid BottomNav and ActionButtons overlap */}
      <div className="absolute bottom-24 left-0 right-0 p-5 pr-20 pb-8 z-10 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="w-11 h-11 rounded-full bg-linear-to-tr from-orange-500 via-rose-500 to-purple-600 p-0.5 shadow-lg"
          >
            <div className="w-full h-full rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center overflow-hidden border border-white/10">
                <span className="text-white text-sm font-black uppercase tracking-tighter">
                  {item.seller?.name?.[0] || 'S'}
                </span>
            </div>
          </motion.div>
          <div className="flex flex-col min-w-0 flex-1">
            <div className="flex items-center gap-3 w-full">
              <h3 className="text-white font-bold tracking-wide text-[0.95rem] drop-shadow-md truncate flex-1">
                {item.seller?.name || "Awesome Store"}
              </h3>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="shrink-0 px-4 py-1.5 glass text-[10px] font-bold text-white uppercase tracking-widest rounded-full border border-white/20 ml-auto"
              >
                Follow
              </motion.button>
            </div>
            <div className="flex items-center gap-1.5 opacity-80 mt-1">
               <Music2 size={12} className="text-white animate-pulse" />
               <span className="text-white/80 text-[10px] font-medium tracking-wide truncate">Original Sound • {item.seller?.name}</span>
            </div>
          </div>
        </div>
        
        <p className="text-white/90 text-sm leading-relaxed max-w-[85%] drop-shadow-sm font-medium">
          {item.description}
        </p>
        
        {item.seller?._id && (
          <motion.a 
            href={`/storeProfile/${item.seller._id}`}
            whileHover={{ scale: 1.02, x: 5 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 text-white w-fit group"
          >
            <div className="px-6 py-2.5 bg-linear-to-r from-orange-500 to-rose-600 rounded-2xl font-black text-xs uppercase tracking-widest shadow-[0_8px_25px_-5px_rgba(249,115,22,0.5)] flex items-center gap-2">
               Visit Store
               <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>→</motion.span>
            </div>
          </motion.a>
        )}
      </div>

      {/* Subtle Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-white/10 z-30">
        <motion.div 
          className="h-full bg-linear-to-r from-orange-500 via-rose-500 to-orange-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

const ActionButton = ({ icon: Icon, count, active, activeColor, onClick, label, activeFill = "none" }) => (
  <div className="flex flex-col items-center gap-1.5 group">
    <motion.button 
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.85 }}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      className={`p-3 rounded-full glass-dark transition-all duration-300 ${active ? `${activeColor} shadow-[0_0_20px_rgba(244,63,94,0.3)]` : 'text-white/90'}`}
    >
      <Icon size={28} fill={active ? activeFill : "none"} strokeWidth={active ? 2.5 : 2.2} />
    </motion.button>
    <span className="text-white/90 text-[11px] font-black tracking-wider drop-shadow-md uppercase">
      {label || count || 0}
    </span>
  </div>
);

export default VideoCard;
