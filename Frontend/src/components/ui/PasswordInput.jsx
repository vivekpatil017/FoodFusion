import React, { useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";

/**
 * PasswordInput — Password field with show/hide toggle.
 *
 * @param {string}   id
 * @param {string}   label
 * @param {string}   value
 * @param {function} onChange
 * @param {string}   placeholder
 * @param {string}   error
 * @param {boolean}  required
 */
const PasswordInput = ({
  id,
  label = "Password",
  value,
  onChange,
  placeholder = "Enter your password",
  error,
  required = false,
  autoComplete = "current-password",
  className = "",
  ...rest
}) => {
  const [show, setShow] = useState(false);

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label
          htmlFor={id}
          className="text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          {label}
          {required && <span className="text-orange-500 ml-0.5">*</span>}
        </label>
      )}

      <div className="relative flex items-center">
        {/* Lock icon on the left */}
        <span className="absolute left-3 text-slate-400 dark:text-slate-500 pointer-events-none">
          <Lock size={17} strokeWidth={1.75} />
        </span>

        <input
          id={id}
          type={show ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          className={[
            "w-full py-2.5 pl-10 pr-10 text-sm rounded-xl border transition-all duration-200 outline-none",
            error
              ? "border-red-400 focus:ring-2 focus:ring-red-400/30 bg-red-50 dark:bg-red-900/10 dark:border-red-500"
              : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-orange-400/30 focus:border-orange-400",
            "placeholder:text-slate-400 dark:placeholder:text-slate-600",
            "text-slate-900 dark:text-slate-100",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          {...rest}
        />

        {/* Toggle show/hide on the right */}
        <button
          type="button"
          onClick={() => setShow((prev) => !prev)}
          className="absolute right-3 text-slate-400 dark:text-slate-500 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
          aria-label={show ? "Hide password" : "Show password"}
          tabIndex={-1}
        >
          {show ? <EyeOff size={17} strokeWidth={1.75} /> : <Eye size={17} strokeWidth={1.75} />}
        </button>
      </div>

      {error && (
        <p className="text-xs text-red-500 dark:text-red-400 mt-0.5">{error}</p>
      )}
    </div>
  );
};

export default PasswordInput;
