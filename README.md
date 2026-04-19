# Space Intruders

A faithful browser-based remake of the 1978 Space Invaders arcade game. Built with TypeScript, HTML Canvas, and Vite. No game framework — just pure code.

**[Play it live →](https://space-intruders.vercel.app)**

## Features

- Classic 5×11 invader grid with 3 invader types (squid, crab, octopus)
- Destructible shields — pixel-level damage map per bunker
- UFO mystery saucer with random point values
- Infinite waves — speed and bomb rate increase each wave
- Synthesized audio via Web Audio API (no audio files)
- localStorage leaderboard — top 10 scores with initials entry
- Keyboard (Arrow keys + Space) and touch controls (mobile)

## Controls

| Action | Keyboard | Touch |
|---|---|---|
| Move left | `←` | Left button |
| Move right | `→` | Right button |
| Fire | `Space` | Fire button |

## Tech Stack

- TypeScript + Vite
- HTML Canvas 2D API
- Tailwind CSS
- Web Audio API
- Vitest (unit tests)

## Development

```bash
npm install
npm run dev      # dev server at localhost:5173
npm test         # run unit tests
npm run build    # production build → dist/
```

## Deployment

Deployed as a static site on Vercel. Push to `main` → auto-deploy.
