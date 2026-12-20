import { useEffect, useState } from "react";

function getInitialTheme(): "dark" | "light" {
  return (
    (document.documentElement.getAttribute("data-theme") as "dark" | "light") ??
    "dark"
  );
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className="theme-toggle"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <span className="tt-knob">
        <svg
          className="tt-icon tt-sun"
          viewBox="0 0 24 24"
          width="15"
          height="15"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4.6" fill="#FFC93C" />
          <g stroke="#FFC93C" strokeWidth="1.8" strokeLinecap="round">
            <line x1="12" y1="2.2" x2="12" y2="4.6" />
            <line x1="12" y1="19.4" x2="12" y2="21.8" />
            <line x1="2.2" y1="12" x2="4.6" y2="12" />
            <line x1="19.4" y1="12" x2="21.8" y2="12" />
            <line x1="5.1" y1="5.1" x2="6.8" y2="6.8" />
            <line x1="17.2" y1="17.2" x2="18.9" y2="18.9" />
            <line x1="5.1" y1="18.9" x2="6.8" y2="17.2" />
            <line x1="17.2" y1="6.8" x2="18.9" y2="5.1" />
          </g>
        </svg>
        <svg
          className="tt-icon tt-moon"
          viewBox="0 0 24 24"
          width="15"
          height="15"
          aria-hidden="true"
        >
          <path
            d="M20.2 13.9A8.2 8.2 0 0 1 10.1 3.8a8.2 8.2 0 1 0 10.1 10.1z"
            fill="#FFC93C"
          />
          <path
            d="M17.6 2.6l.55 1.5 1.5.55-1.5.55-.55 1.5-.55-1.5-1.5-.55 1.5-.55z"
            fill="#fff"
          />
          <path
            d="M20.7 7.4l.4 1.05 1.05.4-1.05.4-.4 1.05-.4-1.05-1.05-.4 1.05-.4z"
            fill="#fff"
          />
          <path
            d="M15.6 17.8l.35.9.9.35-.9.35-.35.9-.35-.9-.9-.35.9-.35z"
            fill="#fff"
          />
        </svg>
      </span>
    </button>
  );
}
