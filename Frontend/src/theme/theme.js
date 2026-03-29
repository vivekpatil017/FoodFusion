/**
 * Centralized Design Tokens
 * These mirror the CSS custom properties defined in index.css (@theme).
 * Use these in JS contexts (e.g., dynamic styles, className builders).
 */

const theme = {
  colors: {
    primary: {
      DEFAULT: "#f97316",    // orange-500
      light: "#fb923c",      // orange-400
      dark: "#ea580c",       // orange-600
    },
    secondary: {
      DEFAULT: "#0f172a",    // slate-900
      muted: "#1e293b",      // slate-800
    },
    background: {
      light: "#f8fafc",      // slate-50
      dark: "#0f172a",       // slate-900
    },
    surface: {
      light: "#ffffff",
      dark: "#1e293b",       // slate-800
    },
    text: {
      primary: {
        light: "#0f172a",    // slate-900
        dark: "#f1f5f9",     // slate-100
      },
      secondary: {
        light: "#64748b",    // slate-500
        dark: "#94a3b8",     // slate-400
      },
    },
    border: {
      light: "#e2e8f0",      // slate-200
      dark: "#334155",       // slate-700
    },
    error: "#ef4444",        // red-500
  },

  borderRadius: {
    sm: "0.375rem",   // 6px
    md: "0.75rem",    // 12px
    lg: "1rem",       // 16px
    xl: "1.5rem",     // 24px
    full: "9999px",
  },

  spacing: {
    xs: "0.25rem",
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
    "2xl": "3rem",
  },

  fontFamily: {
    sans: "'Inter', system-ui, -apple-system, sans-serif",
  },

  shadow: {
    card: "0 4px 24px -2px rgba(0,0,0,0.09), 0 2px 8px -2px rgba(0,0,0,0.06)",
    cardDark: "0 4px 24px -2px rgba(0,0,0,0.4)",
  },
};

export default theme;
