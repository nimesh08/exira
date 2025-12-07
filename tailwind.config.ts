import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: "#00D158", // Vibrant Green
                    foreground: "#000000",
                },
                secondary: {
                    DEFAULT: "#000000", // Black
                    foreground: "#FFFFFF",
                },
                accent: {
                    DEFAULT: "#FFDE00", // Bright Yellow
                    foreground: "#000000",
                },
                background: "#FFFDF5", // Off-white/Cream
                foreground: "#000000",
                muted: {
                    DEFAULT: "#E5E5E5",
                    foreground: "#525252",
                },
                border: "#000000",
            },
            fontFamily: {
                sans: ["var(--font-inter)", "sans-serif"],
            },
            boxShadow: {
                'neo': '4px 4px 0px 0px #000000',
                'neo-lg': '8px 8px 0px 0px #000000',
                'neo-sm': '2px 2px 0px 0px #000000',
            },
            borderWidth: {
                '3': '3px',
            }
        },
    },
    plugins: [],
};
export default config;
