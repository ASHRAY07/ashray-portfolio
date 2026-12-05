# Ashray Moon — Portfolio
React + Vite + Tailwind + Framer Motion + Lucide.
```
npm install
npm run dev      # local
npm run build    # outputs dist/ — deploy to Vercel, Netlify or Cloudflare Pages
```
All content is in `src/data.js`. Resume: replace `public/Ashray_Moon_Resume.pdf`.
GitHub repos load live from the public API (unauthenticated, rate-limited).
The AI assistant runs in demo mode from `KB` in data.js. For a real LLM, add a small server endpoint that holds the API key; never put it in frontend code.
