import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import BottomNav from '../../components/BottomNav';
import { Bookmark, Play, Sparkles, ArrowLeft } from 'lucide-react';

const Saved = () => {
  const [savedVideos, setSavedVideos] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('savedVideos') || '[]');
    setSavedVideos(saved);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div className="min-h-screen bg-black text-white flex justify-center pb-32 px-4 overflow-y-auto w-full scrollbar-hide">
      <div className="w-full max-w-[500px]">
        {/* Header */}
        <header className="py-10 flex flex-col gap-2">
           <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center border border-white/10 shadow-xl">
                <Bookmark size={24} className="text-orange-500" fill="currentColor" />
              </div>
              <div className="flex flex-col">
                <h1 className="text-3xl font-black tracking-tight uppercase italic">Collections</h1>
                <p className="text-gray-500 text-[10px] font-black tracking-[0.2em] uppercase">
                  {savedVideos.length} {savedVideos.length === 1 ? 'Item' : 'Items'} Saved
                </p>
              </div>
           </div>
        </header>

        {/* Content */}
        <AnimatePresence mode="wait">
          {savedVideos.length > 0 ? (
            <motion.div 
              key="grid"
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-2 gap-4"
            >
              {savedVideos.map((video) => (
                <motion.div key={video._id} variants={itemVariants}>
                  <Link 
                    to="/" 
                    className="group relative aspect-9/16 rounded-[2.5rem] overflow-hidden bg-white/5 border border-white/10 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                  >
                    <video 
                      src={video.video} 
                      className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" 
                      preload="metadata"
                    />
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/90 via-transparent to-transparent flex flex-col justify-end p-5">
                       <div className="flex items-center gap-2 mb-1">
                          <div className="w-6 h-6 rounded-full glass flex items-center justify-center">
                            <Play size={10} fill="white" className="ml-0.5" />
                          </div>
                          <span className="text-[10px] font-black uppercase tracking-widest drop-shadow-md truncate">{video.name || 'Untitled'}</span>
                       </div>
                    </div>

                    {/* Badge */}
                    <div className="absolute top-4 right-4">
                       <div className="glass px-2 py-1 rounded-full border border-white/20">
                          <Sparkles size={10} className="text-orange-400" />
                       </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="empty"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center h-[50vh] text-center px-10"
            >
              <div className="w-28 h-28 rounded-[3rem] glass flex items-center justify-center mb-8 relative">
                  <Bookmark size={48} className="text-white/10" />
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 border-2 border-dashed border-orange-500/30 rounded-[3rem]"
                  />
              </div>
              <h2 className="text-2xl font-black mb-3 italic uppercase">Your vault is empty</h2>
              <p className="text-gray-500 text-sm leading-relaxed font-medium mb-8">
                Save your favorite recipes and food moments here to access them anytime.
              </p>
              <Link to="/" className="px-8 py-3 bg-white text-black rounded-full font-black text-xs uppercase tracking-widest hover:bg-orange-500 hover:text-white transition-all shadow-xl">
                Explore Feed
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <BottomNav />
    </div>
  );
};

export default Saved;
