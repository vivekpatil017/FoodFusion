import React from "react";

/**
 * FormCard — White card container with shadow and rounded corners.
 * Wraps the form content in a centered padded card.
 *
 * @param {node} children
 * @param {string} className
 */
const FormCard = ({ children, className = "" }) => {
  return (
    <div
      className={[
        "w-full max-w-md",
        "bg-white dark:bg-slate-900",
        "rounded-2xl",
        "shadow-xl shadow-slate-200/60 dark:shadow-slate-900/80",
        "border border-slate-100 dark:border-slate-800",
        "px-8 py-10",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
};

export default FormCard;
