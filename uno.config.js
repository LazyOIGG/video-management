import {defineConfig, presetUno, presetIcons} from 'unocss'

export default defineConfig({
    presets: [
        presetUno(),
        presetIcons({
            scale: 1.2,
            warn: true,
            extraProperties: {
                'display': 'inline-block',
                'vertical-align': 'middle',
            },
        }),
    ],

    rules: [
        [/^h-(\d+)px$/, ([_, d]) => ({height: `${d}px`})],
        [/^w-(\d+)px$/, ([_, d]) => ({width: `${d}px`})],
        [/^rounded-(\d+)px$/, ([_, d]) => ({'border-radius': `${d}px`})],
        [/^shadow-(\w+)$/, ([_, type]) => {
            const shadows = {
                'sm': '0 1px 2px 0 rgba(0,0,0,0.05)',
                'md': '0 4px 6px -1px rgba(0,0,0,0.1)',
                'lg': '0 10px 15px -3px rgba(0,0,0,0.1)'
            }
            return {'box-shadow': shadows[type] || shadows['sm']}
        }]
    ],

    shortcuts: [
        ['flex-center', 'flex justify-center items-center'],
        ['flex-col-center', 'flex flex-col justify-center items-center'],
        ['flex-between', 'flex justify-between items-center'],
        ['flex-start', 'flex justify-start items-center'],

        ['bg-primary', 'bg-[#409eff]'],
        ['bg-secondary', 'bg-[#67c23a]'],
        ['text-primary', 'text-[#409eff]'],
        ['text-secondary', 'text-[#67c23a]'],

        ['border-b-1px', 'border-b border-solid border-gray-200'],
        ['border-t-1px', 'border-t border-solid border-gray-200'],

        ['card-container', 'rounded-8px p-16px bg-white shadow-sm'],
    ],

    theme: {
        colors: {
            'primary': '#409eff',
            'secondary': '#67c23a',
            'gray-100': '#f5f5f5',
            'gray-200': '#eeeeee',
            'gray-300': '#cccccc',
            'gray-400': '#aaaaaa',
            'gray-500': '#888888',
            'gray-600': '#666666',
            'gray-700': '#555555',
            'gray-800': '#333333',
        }
    },

    safelist: [
        'flex', 'flex-col', 'flex-wrap', 'items-center', 'justify-center', 'justify-between', 'justify-around',
        'w-full', 'h-full', 'w-95%', 'w-90%',
        'mx-auto', 'my-auto',
        'text-white', 'bg-white',
        'fixed', 'static',
    ],
})
