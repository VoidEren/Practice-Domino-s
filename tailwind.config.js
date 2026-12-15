import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.{js,jsx}',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Nunito', ...defaultTheme.fontFamily.sans],
                display: ['Fredoka', 'Nunito', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                // Masa / crema: fondos cálidos
                cream: {
                    50: '#FFFDF8',
                    100: '#FFF8EC',
                    200: '#FDEFD7',
                    300: '#F8E0B8',
                    400: '#F0CB8C',
                    500: '#E4B266',
                },
                // Salsa de tomate: color principal
                tomato: {
                    50: '#FFF3F1',
                    100: '#FFE3DF',
                    200: '#FFC9C2',
                    300: '#FDA196',
                    400: '#F66B5C',
                    500: '#E63E2E',
                    600: '#CB2A1C',
                    700: '#A82117',
                    800: '#851D16',
                    900: '#5E150F',
                },
                // Queso: acentos amarillos
                cheese: {
                    50: '#FFFBEA',
                    100: '#FFF3C4',
                    200: '#FFE68A',
                    300: '#FFD54F',
                    400: '#FDC125',
                    500: '#F2A60C',
                    600: '#D18207',
                    700: '#A85F0A',
                },
                // Albahaca: estados de éxito
                basil: {
                    50: '#F0F9F1',
                    100: '#DCF1DF',
                    500: '#3F9150',
                    600: '#2F7541',
                    700: '#255C34',
                },
                // Corteza horneada: textos
                crust: {
                    500: '#9A6B43',
                    600: '#7E5432',
                    700: '#653F23',
                    800: '#4B2E19',
                    900: '#2F1C0F',
                },
            },
            boxShadow: {
                warm: '0 10px 30px -12px rgba(168, 33, 23, 0.25)',
                card: '0 4px 20px -8px rgba(75, 46, 25, 0.18)',
            },
            backgroundImage: {
                'pizza-dots':
                    'radial-gradient(circle at 1px 1px, rgba(203, 42, 28, 0.08) 1px, transparent 0)',
            },
            backgroundSize: {
                dots: '22px 22px',
            },
        },
    },

    plugins: [forms],
};
