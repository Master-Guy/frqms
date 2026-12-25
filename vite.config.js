import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import svgr from 'vite-plugin-svgr'

export default defineConfig({
    plugins: [react(), svgr()],
    resolve: {
        // The UI uses React Native components, rendered on the web by react-native-web
        alias: { 'react-native': 'react-native-web' },
        extensions: ['.web.jsx', '.web.js', '.jsx', '.js', '.json'],
    },
    define: {
        // react-native-web expects these globals
        __DEV__: JSON.stringify(process.env.NODE_ENV !== 'production'),
        global: 'globalThis',
    },
    server: { port: 3000 },
})
