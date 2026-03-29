import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Play, Users, Utensils, ArrowLeft, MoreHorizontal, Share2 } from 'lucide-react';
import BottomNav from '../../components/BottomNav';

const StoreProfile = () => {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/api/seller/${id}`, {withCredentials: true});
        setProfile({
          ...response.data.seller,
          foodItems: response.data.foodItems
        });
      } catch (err) {
        console.error("Error fetching profile:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-orange-500/20 border-t-orange-500 rounded-full animate-spin" />
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1 }
  };

  return (
    <div className="w-full min-h-screen bg-black flex justify-center pb-32">
      <div className="w-full max-w-[500px] relative">
        
        {/* Top Navigation / Back Button */}
        <div className="absolute top-6 left-6 z-20">
           <Link to="/" className="w-11 h-11 rounded-2xl glass flex items-center justify-center border border-white/10 text-white shadow-xl hover:bg-white/10 transition-colors">
              <ArrowLeft size={20} />
           </Link>
        </div>
        <div className="absolute top-6 right-6 z-20 flex gap-3">
           <button className="w-11 h-11 rounded-2xl glass flex items-center justify-center border border-white/10 text-white shadow-xl">
              <Share2 size={18} />
           </button>
           <button className="w-11 h-11 rounded-2xl glass flex items-center justify-center border border-white/10 text-white shadow-xl">
              <MoreHorizontal size={18} />
           </button>
        </div>

        {/* --- Profile Header Section --- */}
        <div className="pt-24 px-6 pb-8">
          <div className="flex flex-col items-center text-center">
            {/* Profile Image with Ring */}
            <div className="relative mb-6">
              <div className="w-32 h-32 rounded-[3.5rem] bg-linear-to-tr from-orange-500 via-rose-500 to-purple-600 p-1 shadow-[0_15px_35px_-10px_rgba(244,63,94,0.4)]">
                <div className="w-full h-full rounded-[3.2rem] bg-black p-1">
                  <div className="w-full h-full rounded-[3rem] overflow-hidden bg-gray-900 border border-white/10 flex items-center justify-center">
                    {profile?.fullName ? (
                       <span className="text-4xl font-black text-white italic">{profile.fullName[0]}</span>
                    ) : (
                       <Users size={40} className="text-white/20" />
                    )}
                  </div>
                </div>
              </div>
              <div className="absolute bottom-1 right-1 w-8 h-8 bg-orange-500 rounded-2xl flex items-center justify-center border-4 border-black text-white shadow-lg">
                 <span className="text-[10px] font-black">✓</span>
              </div>
            </div>

            <h1 className="text-3xl font-black tracking-tight text-white mb-1 uppercase italic">
              {profile?.fullName || "The Master Chef"}
            </h1>
            <p className="text-gray-500 text-xs font-black tracking-[0.2em] mb-8 uppercase">
              {profile?.address || "Culinary Studio • Downtown"}
            </p>

            {/* Stats Bar */}
            <div className="w-full glass rounded-[2.5rem] p-6 mb-8 flex justify-around border border-white/10 shadow-2xl">
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1.5 text-orange-500 mb-1">
                  <Utensils size={14} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Meals</span>
                </div>
                <span className="text-2xl font-black text-white leading-none">{profile?.foodItems?.length || 0}</span>
              </div>
              <div className="w-px h-10 bg-white/10 self-center" />
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1.5 text-orange-500 mb-1">
                  <Users size={14} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Served</span>
                </div>
                <span className="text-2xl font-black text-white leading-none">15K+</span>
              </div>
              <div className="w-px h-10 bg-white/10 self-center" />
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1.5 text-orange-500 mb-1">
                  <Play size={14} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Views</span>
                </div>
                <span className="text-2xl font-black text-white leading-none">2.4M</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 w-full px-4">
               <button className="flex-1 h-14 bg-white text-black rounded-3xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-orange-500 hover:text-white transition-all">
                  Follow
               </button>
               <button className="flex-1 h-14 glass text-white rounded-3xl font-black text-xs uppercase tracking-widest border border-white/10 hover:bg-white/5 transition-all">
                  Message
               </button>
            </div>
          </div>
        </div>

        {/* --- Content Grid --- */}
        <div className="px-4 pb-12">
           <div className="flex items-center justify-between mb-6 px-2">
              <h2 className="text-xs font-black uppercase tracking-[0.3em] text-gray-500">Creations Grid</h2>
              <div className="h-px flex-1 bg-white/5 mx-4" />
           </div>

           <motion.div 
             variants={containerVariants}
             initial="hidden"
             animate="show"
             className="grid grid-cols-3 gap-3"
           >
             {profile?.foodItems?.map((item, idx) => (
               <motion.div 
                 key={idx} 
                 variants={itemVariants}
                 className="aspect-square rounded-3xl overflow-hidden bg-white/5 border border-white/5 relative group cursor-pointer shadow-lg"
               >
                 {item?.video ? (
                    <video 
                      src={item.video} 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" 
                      muted 
                    />
                 ) : (
                    <div className="w-full h-full flex items-center justify-center">
                       <Play size={20} className="text-white/10" />
                    </div>
                 )}
                 <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2">
                    <span className="text-[8px] font-black uppercase text-white truncate">{item.name}</span>
                 </div>
               </motion.div>
             ))}
           </motion.div>
        </div>

        <BottomNav />
      </div>
    </div>
  );
};

export default StoreProfile;