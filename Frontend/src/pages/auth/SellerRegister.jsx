import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Store, User, Phone, MapPin, Mail, Lock, ArrowRight, Utensils } from "lucide-react";
import { motion } from "framer-motion";
import axios from "axios";

const SellerRegister = () => {
  const navigate = useNavigate();

  const sellerRegister = async (e) => {
    e.preventDefault();
    try {
      const businessName = e.target.businessName.value;
      const contactName = e.target.contactName.value;
      const phone = e.target.phone.value;
      const email = e.target.email.value;
      const address = e.target.address.value;
      const password = e.target.password.value;

      const response = await axios.post("http://localhost:3000/api/auth/seller/register", {
        fullName: businessName,
        contactName,
        phone,
        email,
        address,
        password
      }, {
        withCredentials: true
      });

      console.log(response.data);
      navigate("/seller/login");
    } catch (err) {
      console.error("Seller registration failed:", err);
    }
  }

  const InputWrapper = ({ label, icon: Icon, children }) => (
    <div className="flex flex-col gap-2">
      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">
        {label}
      </label>
      <div className="relative group">
        <div className="absolute top-1/2 -translate-y-1/2 left-4 text-gray-500 group-focus-within:text-orange-500 transition-colors duration-300">
          <Icon size={18} />
        </div>
        {children}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 font-sans relative overflow-hidden py-20">
      {/* Background Decorative Gradient */}
      <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-orange-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-rose-500/10 rounded-full blur-[120px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-[650px] relative z-10"
      >
        {/* Header Block */}
        <div className="text-center mb-10">
          <motion.div 
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-[2.5rem] bg-linear-to-tr from-orange-500 via-rose-500 to-orange-500 p-0.5 shadow-[0_15px_35px_-5px_rgba(249,115,22,0.4)] mb-8"
          >
            <div className="w-full h-full rounded-[2.3rem] bg-black flex items-center justify-center">
               <Store size={32} className="text-white" />
            </div>
          </motion.div>
          <h1 className="text-4xl font-black text-white italic uppercase tracking-tighter mb-2">Partner Portal</h1>
          <p className="text-gray-500 text-xs font-black tracking-[0.2em] uppercase">Scale your business with Taste Hunt</p>
        </div>

        {/* Register Form Card */}
        <div className="glass-dark rounded-[3.5rem] p-8 sm:p-12 border border-white/10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-white/20 to-transparent" />
          
          <form onSubmit={sellerRegister} className="space-y-8 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <InputWrapper label="Business Title" icon={Store}>
                <input
                  type="text"
                  name="businessName"
                  required
                  className="block w-full pl-12 pr-4 h-14 rounded-2xl bg-white/5 border border-white/5 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500/40 transition-all duration-300 sm:text-sm"
                  placeholder="Spice Garden Boutique"
                />
              </InputWrapper>

              <InputWrapper label="Owner Identity" icon={User}>
                <input
                  type="text"
                  name="contactName"
                  required
                  className="block w-full pl-12 pr-4 h-14 rounded-2xl bg-white/5 border border-white/5 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500/40 transition-all duration-300 sm:text-sm"
                  placeholder="Chef Marco"
                />
              </InputWrapper>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <InputWrapper label="Direct Line" icon={Phone}>
                <input
                  type="tel"
                  name="phone"
                  required
                  className="block w-full pl-12 pr-4 h-14 rounded-2xl bg-white/5 border border-white/5 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500/40 transition-all duration-300 sm:text-sm"
                  placeholder="+1 234 567 890"
                />
              </InputWrapper>

              <InputWrapper label="Business Identity" icon={Mail}>
                <input
                  type="email"
                  name="email"
                  required
                  className="block w-full pl-12 pr-4 h-14 rounded-2xl bg-white/5 border border-white/5 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500/40 transition-all duration-300 sm:text-sm"
                  placeholder="owner@spicegarden.com"
                />
              </InputWrapper>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">
                Establishment Location
              </label>
              <div className="relative group">
                <div className="absolute top-4 left-4 text-gray-500 group-focus-within:text-orange-500 transition-colors duration-300">
                  <MapPin size={18} />
                </div>
                <textarea
                  name="address"
                  required
                  rows="3"
                  className="block w-full pl-12 pr-4 py-4 rounded-3xl bg-white/5 border border-white/5 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500/40 transition-all duration-300 sm:text-sm resize-none"
                  placeholder="Full street address and landmark..."
                />
              </div>
            </div>

            <InputWrapper label="Security Key" icon={Lock}>
              <input
                type="password"
                name="password"
                required
                className="block w-full pl-12 pr-4 h-14 rounded-2xl bg-white/5 border border-white/5 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500/40 transition-all duration-300 sm:text-sm"
                placeholder="••••••••"
              />
            </InputWrapper>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full h-16 flex justify-center items-center gap-2 rounded-2xl bg-linear-to-r from-orange-500 to-rose-600 text-sm font-black text-white uppercase tracking-[0.2em] shadow-[0_10px_30px_-5px_rgba(249,115,22,0.5)] group overflow-hidden relative mt-4"
            >
              <span className="relative z-10">Register Business</span>
              <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.button>
          </form>

          {/* Footer Links */}
          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col gap-6 items-center">
            <div className="text-[11px] font-black uppercase tracking-widest text-gray-500">
              Already have a partner account?{" "}
              <Link to="/seller/login" className="text-orange-500 hover:text-white transition-all ml-2 underline underline-offset-4 decoration-orange-500/30">
                Log In
              </Link>
            </div>
            
            <Link to="/user/login" className="glass px-6 py-2.5 rounded-xl border border-white/10 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-white hover:bg-white/5 transition-all shadow-xl">
              Switch to Customer Portal
            </Link>
          </div>
        </div>
        
        {/* Footer Brand */}
        <div className="text-center mt-12 mb-10">
            <p className="text-[10px] font-black text-gray-700 uppercase tracking-[0.4em]">Designed for digital chefs</p>
        </div>
      </motion.div>
    </div>
  );
};

export default SellerRegister;
