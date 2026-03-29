import React from "react";

/**
 * InputField — A labeled input with optional leading icon.
 *
 * @param {string}   id        - Unique id (also used as htmlFor on label)
 * @param {string}   label     - Input label text
 * @param {string}   type      - Input type (text, email, etc.)
 * @param {string}   value     - Controlled value
 * @param {function} onChange  - Change handler
 * @param {string}   placeholder
 * @param {node}     icon      - Optional lucide-react icon element
 * @param {string}   error     - Error message string
 * @param {boolean}  required
 */
const InputField = ({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder = "",
  icon: Icon,
  error,
  required = false,
  autoComplete,
  className = "",
  ...rest
}) => {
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
        {Icon && (
          <span className="absolute left-3 text-slate-400 dark:text-slate-500 pointer-events-none">
            <Icon size={17} strokeWidth={1.75} />
          </span>
        )}

        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          className={[
            "w-full py-2.5 pr-4 text-sm rounded-xl border transition-all duration-200 outline-none",
            Icon ? "pl-10" : "pl-4",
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
      </div>

      {error && (
        <p className="text-xs text-red-500 dark:text-red-400 mt-0.5">{error}</p>
      )}
    </div>
  );
};

export default InputField;
