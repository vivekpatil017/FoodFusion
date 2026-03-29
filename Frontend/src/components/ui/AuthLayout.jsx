import React from "react";

/**
 * AuthLayout — Full-viewport centered layout with a subtle gradient background.
 * Wraps all auth pages uniformly.
 *
 * @param {node}   children
 * @param {string} className
 */
const AuthLayout = ({ children, className = "" }) => {
  return (
    <div
      className={[
        "min-h-screen flex items-center justify-center px-4 py-12",
        /* Light mode: warm off-white with a subtle gradient */
        "bg-linear-to-br from-slate-50 via-orange-50/30 to-slate-100",
        /* Dark mode: deep slate */
        "dark:from-slate-950 dark:via-slate-900 dark:to-slate-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="w-full flex flex-col items-center">{children}</div>
    </div>
  );
}; 
export default AuthLayout;
