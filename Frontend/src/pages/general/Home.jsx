import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import VideoFeed from '../../components/VideoFeed';
import BottomNav from '../../components/BottomNav';
import SkeletonFeed from '../../components/ui/SkeletonFeed';
import { UtensilsCrossed, RefreshCw } from 'lucide-react';

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch videos from API
  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/food/", { withCredentials: true });
        // The API returns an object with foodItems array
        setVideos(response.data.foodItems || response.data);
      } catch (error) {
        console.error("Error fetching videos:", error);
      } finally {
        setTimeout(() => setLoading(false), 1200); // Premium delay for skeleton shimmer
      }
    };
    fetchVideos();
  }, []);

  async function likeVideo(id) {
    try {
      const response = await axios.post("http://localhost:3000/api/food/like", { foodId: id._id }, { withCredentials: true });
      if(response.data.like) {
        setVideos((prevVideos) =>
          prevVideos.map((video) =>
            video._id === id._id ? { ...video, likesCount: video.likesCount + 1 } : video
          )
        );
      }
      else {
        setVideos((prevVideos) =>
          prevVideos.map((video) =>
            video._id === id._id ? { ...video, likesCount: video.likesCount - 1 } : video
          )
        );
      }
    } catch (err) {
      console.error("Error liking video:", err);
    }
  }

  if (loading) {
    return (
      <div className="relative w-full h-screen bg-black overflow-hidden flex justify-center">
        <div className="w-full h-full max-w-[500px] relative shadow-2xl overflow-hidden border-x border-white/5">
          <SkeletonFeed />
          <BottomNav />
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden flex justify-center">
      {/* Constraints for desktop view */}
      <div className="w-full h-full max-w-[500px] relative shadow-2xl overflow-hidden border-x border-white/5">
        {videos && videos.length > 0 ? (
          <VideoFeed videos={videos} onLikeVideo={likeVideo} />
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="h-full flex flex-col items-center justify-center text-white px-10 text-center"
          >
            <div className="w-24 h-24 rounded-[2.5rem] glass flex items-center justify-center mb-8 shadow-2xl">
               <UtensilsCrossed size={42} className="text-orange-500" strokeWidth={1.5} />
            </div>
            <h2 className="text-2xl font-black mb-3 italic uppercase tracking-wider">No flavors found</h2>
            <p className="text-gray-500 text-sm leading-relaxed font-medium mb-10">
              The kitchen is quiet right now. Check back soon for new delicious creations.
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.reload()}
              className="flex items-center gap-2 px-8 py-3 bg-white text-black rounded-full font-black text-xs uppercase tracking-widest shadow-xl"
            >
              <RefreshCw size={14} className="animate-spin-slow" />
              Refresh Feed
            </motion.button>
          </motion.div>
        )}
        
        {/* Fixed Navigation */}
        <BottomNav />
      </div>
    </div>
  );
};

export default Home;