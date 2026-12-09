/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
                body: ['Inter', 'Roboto', 'sans-serif'],
            },
            colors: {
                'primary-navy': 'var(--primary-navy)',
                'primary-blue': 'var(--primary-blue)',
                'accent-blue': 'var(--accent-blue)',
                'accent-light': 'var(--accent-light)',
                'heading': 'var(--heading)',
                'body-text': 'var(--text)',
                'muted': 'var(--text-muted)',
                'bg-light': {
                    DEFAULT: 'var(--background-soft)',
                    100: 'var(--background-soft)',
                    200: 'var(--background-blue)',
                    300: 'var(--border)',
                },
                'surface': 'var(--surface)',
                'border-light': 'var(--border)',
            },
        },
        container: {
            center: true,
            padding: {
                DEFAULT: '1rem',
                sm: '2rem',
                lg: '4rem',
                xl: '5rem',
                '2xl': '6rem',
            },
            screens: {
                sm: "640px",
                md: "768px",
                lg: "1024px",
                xl: "1280px",
                "2xl": "1536px",
            }
        },
    },
    plugins: [],
}
