/** @type {import('tailwindcss').Config} */

export default {

  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],

  theme: {

    extend: {

      colors: {

        primary: '#087E8B',

        secondary: '#0B3954',

        danger: '#D62828',

        background: '#F4F7FA'

      }

    }

  },

  plugins: []

}