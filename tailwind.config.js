/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary:          "#5c3fee",
        secondary:        "#262a33",
        "secondary-text": "#757c8d",
        "primary-text":   "#262a33",
        "bg-1":           "#f4f2ff",
        "bg-2":           "#f9f9ff",
        "textfield-bg":   "#f7f5ff",
        "line-1":         "#e3e5e8",
        "line-2":         "#eeeeec",
        error:            "#e03b3b",
        success:          "#15b001",
        "accent-blue":    "#2754f5",
      },
      fontFamily: {
        sans: ["Space Grotesk", "system-ui", "sans-serif"],
        mono: ["Space Mono", "Fira Code", "monospace"],
      },
      fontSize: {
        display: ["40px", { lineHeight: "1.1", fontWeight: "700" }],
        heading: ["18px", { lineHeight: "1.4", fontWeight: "600" }],
        body:    ["16px", { lineHeight: "1.5", fontWeight: "400" }],
        caption: ["14px", { lineHeight: "1.5", fontWeight: "400" }],
      },
      spacing: {
        "1":  "2px",
        "2":  "4px",
        "3":  "8px",
        "4":  "12px",
        "5":  "16px",
        "6":  "20px",
        "7":  "24px",
        "8":  "32px",
        "9":  "40px",
        "10": "48px",
        "11": "64px",
        "12": "80px",
        "13": "96px",
      },
      borderRadius: {
        sm: "4px",
        md: "8px",
        lg: "24px",
      },
    },
  },
  plugins: [],
};

