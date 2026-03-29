import React from 'react';
import { motion } from 'framer-motion';

const SkeletonFeed = () => {
  return (
    <div className="w-full h-screen bg-black relative overflow-hidden">
      {/* Shimmer overlay */}
      <motion.div 
        animate={{ x: ['-100%', '100%'] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 bg-linear-to-r from-transparent via-white/5 to-transparent z-10 pointer-events-none"
      />

      {/* Bottom Info Skeleton - Raised to match VideoCard overlay */}
      <div className="absolute bottom-24 left-0 right-0 p-6 pb-8 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-white/10" />
          <div className="flex flex-col gap-2">
            <div className="h-4 w-32 bg-white/10 rounded-md" />
            <div className="h-3 w-48 bg-white/5 rounded-md" />
          </div>
        </div>
        <div className="h-4 w-[80%] bg-white/10 rounded-md" />
        <div className="h-4 w-[60%] bg-white/5 rounded-md" />
        <div className="h-10 w-32 bg-white/10 rounded-2xl mt-2" />
      </div>

      {/* Right Side Actions Skeleton - Raised to match VideoCard actions */}
      <div className="absolute right-4 bottom-44 flex flex-col gap-7 items-center">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <div className="w-14 h-14 rounded-full bg-white/10" />
            <div className="w-8 h-2 bg-white/5 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkeletonFeed;
