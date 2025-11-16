# Peak Web Studio

Precision web experience built with Vite + React + TypeScript for the Peak Web Studio brand. The project mirrors the engineering discipline, layout, and structure defined in the DarkPeakLandscapingAndMaintenance reference while adopting a space-grey, metallic aesthetic inspired by Apple, Tesla, and OpenAI.

## Tech stack

- **Frontend:** React 19, TypeScript, Vite, React Router, CSS Modules
- **Styling system:** Custom tokenised variables, frosted glass UI, motion-ready animations
- **Backend:** Express API with Resend for contact submissions
- **Tooling:** ESLint, TSX, Node 20+, npm 10+

## Getting started

```bash
npm install
npm run dev        # Frontend development server
npm run dev:server # Express API with TSX watcher
```

### Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Starts the Vite dev server (frontend). |
| `npm run dev:server` | Runs the Express contact API via TSX with live reload. |
| `npm run dev:all` | Starts both the frontend and API concurrently. |
| `npm run build` | Type-checks and builds the React app for production. |
| `npm run build:server` | Compiles the Express server to `server/dist`. |
| `npm run build:full` | Builds the frontend and compiles the server in sequence. |
| `npm start` / `npm run start:server` | Runs the compiled server (`node server/dist/index.js`). |
| `npm run preview` | Serves the built frontend locally. |

## Structure

```
PeakWebStudio/
|-- public/                # Icons and social previews
|-- src/
|   |-- assets/            # Logos, imagery, iconography
|   |-- components/        # Layout, UI, and shared sections
|   |-- context/           # Theme context
|   |-- hooks/             # Custom hooks (e.g. scroll reset)
|   |-- pages/             # Route-level screens
|   |-- styles/            # Resets, tokens, globals, animations
|   `-- utils/             # Client-side validators
`-- server/
    |-- routes/            # `/api/contact` endpoint
    |-- dist/              # Compiled server output
    |-- index.ts           # Express entry point
    `-- loadEnv.ts         # Loads environment variables
```
## Styling system

- Modular scale (4 / 8 / 16px) spacing tokens.
- CSS variables for colours, gradients, blur radii, and shadows.
- All layout + UI components use CSS Modules for scoped styles (no inline styles).
- Animations defined once in `styles/animations.css` and referenced with utility classes.

## Backend API

The Express server exposes a single POST endpoint:

- `POST /api/contact` — validates payloads, sends via Resend, and returns `{ ok: true }` or `{ ok: false, error }`.

Environment variables:

```
PORT=5000
RESEND_API_KEY=re_xxx
CONTACT_FROM_EMAIL="Peak Web Studio <no-reply@resend.dev>"
CONTACT_TO_EMAIL=levicurrington@outlook.com
ALLOWED_ORIGINS=https://peakwebstudio.com,https://www.peakwebstudio.com
```
## Deployment guide

### Single-service deployment (Render, Railway, Fly, etc.)

1. Build command: `npm install && npm run build:full`.
2. Start command: `npm start`.
3. Set the env vars listed above plus `VITE_API_BASE_URL` (set to your production URL or leave blank for same-origin).
4. Ensure the platform exposes the port provided by `PORT` (defaults to 5000).
5. The Express server serves the `dist/` folder in production, so one service handles both API + static files.

### Split deployment (Vercel frontend + Render backend)

**Frontend (Vercel)**
- Build command: `npm run build`
- Output directory: `dist`
- Env: `VITE_API_BASE_URL=https://your-api.onrender.com`

**Backend (Render)**
- Build command: `npm install && npm run build:server`
- Start command: `npm run start:server`
- Env: the Resend variables + `ALLOWED_ORIGINS` for the Vercel domain

### Custom domain

1. Point your DNS to the hosting platform (Vercel or your single-service provider).
2. Update `ALLOWED_ORIGINS` to include the production domain.
3. Optionally enforce apex vs `www` via redirects.
## Contact workflow

- Frontend contact form validates inputs client-side with `validateContactForm`.
- Submissions are sent to `${import.meta.env.VITE_API_BASE_URL ?? ''}/api/contact`.
- Server validates again, sends via Resend, and responds with JSON for success/error states.

## License

All rights reserved Â© Peak Web Studio.
