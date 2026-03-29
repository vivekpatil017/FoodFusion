import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Search, PlusSquare, Bookmark, User } from 'lucide-react';
import { motion } from 'framer-motion';

const BottomNav = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/explore', icon: Search, label: 'Explore' },
    { path: '/create', icon: PlusSquare, label: 'Create', isSpecial: true },
    { path: '/saved', icon: Bookmark, label: 'Saved' },
    { path: '/profile', icon: User, label: 'Profile' }
  ];

  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-6 pointer-events-none">
      <nav className="glass-pill h-16 w-full max-w-[400px] flex items-center justify-around px-4 pointer-events-auto relative overflow-hidden">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className="relative flex flex-col items-center justify-center w-12 h-12 transition-all duration-300 group"
            >
              {isActive && (
                <motion.div
                  layoutId="nav-active"
                  className="absolute inset-0 bg-white/10 rounded-xl -z-10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              
              <div className={`relative transition-transform duration-300 group-active:scale-90 ${item.isSpecial ? 'bg-linear-to-tr from-orange-500 to-red-600 p-2 rounded-xl shadow-lg -mt-1' : ''}`}>
                <Icon 
                  size={item.isSpecial ? 24 : 22} 
                  className={`${isActive ? 'text-orange-400' : 'text-gray-400 opacity-60 group-hover:opacity-100'} transition-colors`}
                  strokeWidth={isActive ? 2.5 : 2}
                  fill={isActive && !item.isSpecial ? "currentColor" : "none"}
                />
              </div>

              {!item.isSpecial && (
                <span className={`text-[9px] font-bold uppercase tracking-[0.1em] mt-1 transition-all duration-300 ${isActive ? 'text-orange-400 scale-100' : 'text-gray-400 opacity-0 -translate-y-1'}`}>
                  {item.label}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
};

export default BottomNav;
