import tailwind from '@tailwindcss/vite'

export default {
  base: '/os-labs-a/',
  plugins: [tailwind()],
  esbuild: { jsx: 'automatic' }
}
