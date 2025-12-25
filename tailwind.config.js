/** @type {import('tailwindcss').Config} */
export default {
	content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
	theme: {
		extend: {
			container: {
				center: true,
				padding: '1rem',
			},

			colors: {
				gaming: {
					primary: '#FFD700',
					dark: '#0a0a0a',
					card: '#151515',
					accent: '#FDB931', // Metadata gold-like accent
				},
			},
			fontFamily: {
				orbitron: ['Orbitron', 'sans-serif'],
				rajdhani: ['Rajdhani', 'sans-serif'],
				montserrat: ['Montserrat', 'sans-serif'],
			},
		},
	},
	plugins: [require('@tailwindcss/typography')],
};
