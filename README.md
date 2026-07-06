# CabinetOS

The CabinetOS web app — built with Next.js, React, Tailwind CSS, and react-three-fiber (Three.js) for the 3D/2D cabinet viewer.

## Running this locally

1. Open a terminal (Command Prompt or the terminal inside VS Code) in this `cabinetos` folder.
2. Run `npm install` — this downloads all the packages the project needs. Only needed once (or again later if dependencies change).
3. Run `npm run dev` — this starts the app on your own computer.
4. Open a browser and go to `http://localhost:3000`.
5. Click "Open the design tool (preview)" to see the first 3D test render — a placeholder base cabinet (720mm x 600mm x 560mm) drawn with react-three-fiber. If you see a 3D box you can rotate/zoom with your mouse, the whole pipeline (Next.js + React + Three.js) is working end to end.

## Project structure

- `src/app/page.tsx` — the home page.
- `src/app/design/page.tsx` — the first test 3D scene (placeholder for the real cabinet/room designer).
- `src/app/globals.css` — global styles and Tailwind setup.
