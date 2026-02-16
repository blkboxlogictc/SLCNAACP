import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        // NAACP Primary Brand Colors (must anchor the design)
        'naacp-blue': '#002F6C',
        'naacp-yellow': '#F5CB08',
        
        // NAACP Complementary Colors (sparingly as accents)
        'caramel': '#F3BA16',
        'grey': '#90A2BF',
        'azure': '#0081C8',
        'sky-blue': '#51BAE8',
        'purple': '#845FA1',
        'grass': '#98C13D',
        'garnet': '#AC2B37',
        'tangerine': '#ED8B00',
        
        // Legacy colors for compatibility
        'atlantic-blue': '#002F6C', // Map to NAACP Blue
        'coastal-teal': '#0081C8',  // Map to Azure
        'golden-sun': '#F5CB08',    // Map to NAACP Yellow
        'coral-red': '#AC2B37',     // Map to Garnet
        'light-sand': '#FAF3E0',
        'soft-white': '#FFFFFF',
        'naacp-navy': '#002F6C',    // Updated to proper NAACP Blue
        'naacp-gold': '#F5CB08',    // Updated to proper NAACP Yellow
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        chart: {
          "1": "var(--chart-1)",
          "2": "var(--chart-2)",
          "3": "var(--chart-3)",
          "4": "var(--chart-4)",
          "5": "var(--chart-5)",
        },
        sidebar: {
          DEFAULT: "var(--sidebar-background)",
          foreground: "var(--sidebar-foreground)",
          primary: "var(--sidebar-primary)",
          "primary-foreground": "var(--sidebar-primary-foreground)",
          accent: "var(--sidebar-accent)",
          "accent-foreground": "var(--sidebar-accent-foreground)",
          border: "var(--sidebar-border)",
          ring: "var(--sidebar-ring)",
        },
      },
      backgroundImage: {
        // NAACP brand-compliant gradients
        'hero-gradient': 'linear-gradient(135deg, #002F6C 0%, #0081C8 35%, #51BAE8 60%, #F5CB08 100%)',
        'coastal-radial': 'radial-gradient(circle at top left, #51BAE8 0%, #0081C8 45%, #002F6C 100%)',
        'community-gradient': 'linear-gradient(120deg, #98C13D 0%, #51BAE8 50%, #FFFFFF 100%)',
        'cta-gold-gradient': 'linear-gradient(90deg, #F5CB08 0%, #F3BA16 60%, #ED8B00 100%)',
        'section-divider': 'linear-gradient(90deg, #002F6C 0%, #51BAE8 50%, #002F6C 100%)',
        'card-accent': 'linear-gradient(45deg, #002F6C 0%, #0081C8 100%)',
        // Legacy gradients (updated with NAACP colors)
        'coastal-gradient': 'linear-gradient(135deg, #002F6C 0%, #0081C8 50%, #F5CB08 100%)',
        'warm-sand': 'linear-gradient(180deg, #FAF3E0 0%, #F5F0E6 100%)',
        'ocean-wave': 'linear-gradient(90deg, #002F6C 0%, #0081C8 100%)',
      },
      fontFamily: {
        'heading': ['"Gothic CG No3"', '"Arial Black"', 'sans-serif'],
        'body': ['"Verlag"', '"Inter"', 'sans-serif'],
        'serif': ['"Adobe Garamond Pro"', '"Georgia"', 'serif'],
      },
      boxShadow: {
        'naacp-subtle': '0 10px 30px rgba(0, 47, 108, 0.08)',
        'naacp-medium': '0 15px 40px rgba(0, 47, 108, 0.12)',
        'naacp-strong': '0 20px 50px rgba(0, 47, 108, 0.16)',
        'naacp-glow': '0 0 20px rgba(245, 203, 8, 0.3)',
        'naacp-hover': '0 20px 60px rgba(0, 47, 108, 0.15)',
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;
