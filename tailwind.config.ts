import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				/* Design System Colors */
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				
				/* Surface Colors */
				surface: {
					DEFAULT: 'hsl(var(--surface))',
					elevated: 'hsl(var(--surface-elevated))',
					glass: 'hsl(var(--surface-glass))',
				},
				
				/* Text Colors */
				text: {
					primary: 'hsl(var(--text-primary))',
					secondary: 'hsl(var(--text-secondary))',
					tertiary: 'hsl(var(--text-tertiary))',
					inverse: 'hsl(var(--text-inverse))',
				},
				
				/* Brand Colors */
				brand: {
					primary: 'hsl(var(--brand-primary))',
					secondary: 'hsl(var(--brand-secondary))',
					accent: 'hsl(var(--brand-accent))',
				},
				
				/* Interactive Colors */
				interactive: {
					primary: {
						DEFAULT: 'hsl(var(--interactive-primary))',
						hover: 'hsl(var(--interactive-primary-hover))',
					},
					secondary: {
						DEFAULT: 'hsl(var(--interactive-secondary))',
						hover: 'hsl(var(--interactive-secondary-hover))',
					},
				},
				
				/* Border Colors */
				border: {
					DEFAULT: 'hsl(var(--border-subtle))',
					subtle: 'hsl(var(--border-subtle))',
					medium: 'hsl(var(--border-medium))',
					strong: 'hsl(var(--border-strong))',
				},
				
				/* Status Colors */
				success: 'hsl(var(--success))',
				error: 'hsl(var(--error))',
				warning: 'hsl(var(--warning))',
				
				/* Glass Colors */
				glass: {
					bg: 'hsl(var(--glass-bg))',
					border: 'hsl(var(--glass-border))',
				},

				/* Legacy shadcn compatibility */
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
			},
			
			spacing: {
				'3xs': 'var(--space-3xs)',
				'2xs': 'var(--space-2xs)',
				'xs': 'var(--space-xs)',
				'sm': 'var(--space-sm)',
				'md': 'var(--space-md)',
				'lg': 'var(--space-lg)',
				'xl': 'var(--space-xl)',
				'2xl': 'var(--space-2xl)',
				'3xl': 'var(--space-3xl)',
				'4xl': 'var(--space-4xl)',
				'5xl': 'var(--space-5xl)',
			},
			
			fontFamily: {
				sans: ['Inter', 'system-ui', 'sans-serif'],
			},
			
			fontSize: {
				'display': 'clamp(3rem, 8vw, 8rem)',
				'headline': 'clamp(2rem, 5vw, 4rem)',
				'title': 'clamp(1.5rem, 3vw, 2.5rem)',
				'body-large': '1.125rem',
				'caption': '0.875rem',
			},
			
			fontWeight: {
				'ultra-light': '100',
				'extra-light': '200',
				'light': '300',
			},
			
			borderRadius: {
				'2xl': '1rem',
				'3xl': '1.5rem',
				'4xl': '2rem',
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			
			boxShadow: {
				'subtle': '0 4px 24px -4px hsl(var(--shadow-subtle))',
				'medium': '0 8px 32px -8px hsl(var(--shadow-medium))',
				'strong': '0 16px 48px -12px hsl(var(--shadow-strong))',
				'glow': '0 0 30px hsl(var(--shadow-glow))',
				'glass': '0 4px 24px -4px hsl(var(--shadow-subtle)), 0 0 0 1px hsl(var(--glass-border))',
			},
			
			backdropBlur: {
				'xs': '2px',
				'sm': '4px',
				'md': '8px',
				'lg': '12px',
				'xl': '16px',
				'2xl': '24px',
				'3xl': '40px',
			},

			keyframes: {
				/* Existing animations */
				'accordion-down': {
					from: { height: '0' },
					to: { height: 'var(--radix-accordion-content-height)' }
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: '0' }
				},
				
				/* Premium animations */
				'fade-in': {
					'0%': { opacity: '0', transform: 'translateY(30px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				'slide-up': {
					'0%': { opacity: '0', transform: 'translateY(50px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				'slide-in-right': {
					'0%': { opacity: '0', transform: 'translateX(50px)' },
					'100%': { opacity: '1', transform: 'translateX(0)' }
				},
				'scale-in': {
					'0%': { opacity: '0', transform: 'scale(0.9)' },
					'100%': { opacity: '1', transform: 'scale(1)' }
				},
				'float': {
					'0%, 100%': { transform: 'translateY(0px)' },
					'50%': { transform: 'translateY(-10px)' }
				},
				'glow': {
					'0%, 100%': { boxShadow: '0 0 20px hsl(var(--shadow-glow))' },
					'50%': { boxShadow: '0 0 40px hsl(var(--shadow-glow)), 0 0 60px hsl(var(--shadow-glow))' }
				},
				'shimmer': {
					'0%': { transform: 'translateX(-100%)' },
					'100%': { transform: 'translateX(100%)' }
				}
			},
			
			animation: {
				/* Existing */
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				
				/* Premium animations */
				'fade-in': 'fade-in 0.8s ease-out forwards',
				'slide-up': 'slide-up 0.6s ease-out forwards',
				'slide-in-right': 'slide-in-right 0.6s ease-out forwards',
				'scale-in': 'scale-in 0.4s ease-out forwards',
				'float': 'float 6s ease-in-out infinite',
				'glow': 'glow 2s ease-in-out infinite',
				'shimmer': 'shimmer 2s ease-in-out infinite',
			},
			
			transitionTimingFunction: {
				'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
				'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
