import React from 'react';
import axios from 'axios';
import { useState } from 'react';
import { data } from 'react-router-dom';

const Create = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [video, setVideo] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();


    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    if (video) formData.append("video", video);

    try {
      const response = await axios.post("http://localhost:3000/api/food", formData, {
        withCredentials: true,
      });
      console.log(response.data);
      alert("Food created successfully!");
    } catch (error) {
      console.error("Failed to create food", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black p-4 font-sans relative overflow-hidden">
      
      {/* Decorative Subtle Glow Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] max-w-3xl bg-red-600/10 blur-[100px] rounded-full pointer-events-none"></div>

      {/* Card Container */}
      <div className="w-full max-w-sm sm:max-w-md bg-gray-900/80 backdrop-blur-xl border border-gray-800 rounded-2xl shadow-2xl p-5 sm:p-7 relative z-10">
        
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-extrabold text-white tracking-tight mb-1.5">Create New Food</h2>
          <p className="text-gray-400 text-xs sm:text-sm">Fill in the details to add a delicious new item.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-sm">
          {/* Video Upload Field */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1.5">Upload Video</label>
            <input 
              type="file" 
              accept="video/*" 
              onChange={(e) => setVideo(e.target.files[0])}
              className="w-full bg-black/50 border border-gray-700 text-gray-300 rounded-xl p-2 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all 
              file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-gray-800 file:text-white hover:file:bg-gray-700 file:cursor-pointer file:transition-colors cursor-pointer" 
            />
          </div>

          {/* Food Name Field */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1.5">Food Name</label>
            <input 
              type="text" 
              placeholder="e.g. Spicy Chicken Burger" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-black/50 border border-gray-700 text-white placeholder-gray-600 rounded-xl p-2.5 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all" 
            />
          </div>

          {/* Description Field */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1.5">Description</label>
            <textarea 
              placeholder="Describe what makes this food special..." 
              rows="3" 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-black/50 border border-gray-700 text-white placeholder-gray-600 rounded-xl p-2.5 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all resize-none" 
            ></textarea>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            className="w-full bg-white text-black font-bold text-base py-2.5 mt-2 rounded-xl hover:bg-gray-200 active:scale-[0.98] transition-all outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 shadow-[0_0_20px_rgba(255,255,255,0.05)]"
          >
            Create Food
          </button>
        </form>

      </div>
    </div>
  );
};

export default Create;
