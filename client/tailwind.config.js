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
                'primary-navy': '#001C48',
                'primary-blue': '#075AC8',
                'accent-blue': '#087FF5',
                'accent-light': '#38A4FF',
                'heading': '#071A33',
                'body-text': '#475569',
                'muted': '#7C8A9F',
                'bg-light': {
                    DEFAULT: '#F5F9FF',
                    100: '#F5F9FF',
                    200: '#EBF2FF',
                    300: '#DCE7F5',
                },
                'surface': '#FFFFFF',
                'border-light': '#DCE7F5',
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
