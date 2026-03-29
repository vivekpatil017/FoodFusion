import React from "react";

/**
 * Button — Versatile button with primary / outline variants.
 *
 * @param {string}   variant  - "primary" | "outline"
 * @param {string}   size     - "sm" | "md" | "lg"
 * @param {boolean}  fullWidth
 * @param {boolean}  loading
 * @param {node}     children
 */
const Button = ({
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  children,
  className = "",
  disabled,
  ...rest
}) => {
  const sizeClasses = {
    sm: "text-xs px-4 py-2",
    md: "text-sm px-5 py-2.5",
    lg: "text-base px-6 py-3",
  };

  const variantClasses = {
    primary: [
      "bg-orange-500 text-white font-semibold",
      "hover:bg-orange-600 active:bg-orange-700",
      "shadow-sm shadow-orange-200 dark:shadow-orange-900/30",
      "disabled:opacity-50 disabled:cursor-not-allowed",
    ].join(" "),
    outline: [
      "bg-transparent text-orange-500 dark:text-orange-400 font-semibold border border-orange-500 dark:border-orange-400",
      "hover:bg-orange-50 dark:hover:bg-orange-900/20 active:bg-orange-100",
      "disabled:opacity-50 disabled:cursor-not-allowed",
    ].join(" "),
  };

  return (
    <button
      disabled={disabled || loading}
      className={[
        "inline-flex items-center justify-center gap-2 rounded-xl transition-all duration-200 cursor-pointer",
        sizeClasses[size] || sizeClasses.md,
        variantClasses[variant] || variantClasses.primary,
        fullWidth ? "w-full" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {loading && (
        <svg
          className="animate-spin h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v8H4z"
          />
        </svg>
      )}
      {children}
    </button>
  );
};

export default Button;
