/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            colors: {
                'rich-black': '#111827', // Uber-like text
                'charcoal': '#374151',   // Linear-like body
                'accent-blue': '#3b82f6', // Tennders blue
                'accent-lime': '#84cc16', // Tennders lime
                'accent-pink': '#d946ef', // ManyChat Pink
                'background-base': '#FFFFFF',
                'background-subtle': '#F9FAFB',
            },
            boxShadow: {
                'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
            }
        },
    },
    plugins: [],
}
