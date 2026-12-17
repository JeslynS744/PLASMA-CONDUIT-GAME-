# Plasma Conduit

A colourful dark-purple 2D fantasy puzzle-platformer built entirely with **HTML5**, **CSS3**, **JavaScript**, and **HTML5 Canvas** — no backend or external runtime dependencies required.

## Project Overview

**Plasma Conduit** casts you as a glowing arcane plasma sprite navigating floating sanctums suspended in a cosmic twilight realm. To unlock each exit portal, you must explore floating platforms, collect opposite-polarity energy blocks (**Positive `+`** and **Negative `-`**), match them to their designated conduit terminals, dodge moving electrical voltage surges, and cross the activated yellow plasma bridge.

## Project Goals

The main goals of Plasma Conduit are:

- Create an engaging 2D puzzle-platformer using web technologies.
- Demonstrate interactive gameplay using JavaScript.
- Explore HTML5 Canvas for custom game graphics and animations.
- Implement collision detection, player movement, and puzzle mechanics.
- Build a responsive and accessible browser-based gaming experience.

## Features

- **Dark-Purple Fantasy World**: Multi-layered Canvas sky gradients, nebula blooms, twinkling stars, an orbital arcane moon, aurora ribbons, distant spires, and drifting mana fireflies.
- **Floating Glowing Platforms**: Rounded platforms with neon borders, interior conduit traces, crystal clusters, and synchronized gentle hover bobbing.
- **Expressive Player Character**: Animated plasma sprite with blinking eyes, squash-and-stretch physics, double jump, coyote time, jump buffering, and glowing particle trails.
- **Polarity Puzzle Mechanics**:
  - Cyan/blue **Positive (`+`)** and pink/purple **Negative (`-`)** glowing energy blocks.
  - Single-block carry system with a live polarity tether beside the player.
  - Designated `+ POS` and `- NEG` terminals with clear visual feedback for correct matches and wrong-polarity rejections.
- **Animated Energy Bridge & Containment Barrier**: Matching both terminals dissolves the barrier and ignites a glowing yellow plasma bridge across the chasm.
- **Two Complete Levels**:
  - **Level 1 — Astral Conduit Sanctum**: Introduces block carrying, polarity matching, bridge activation, and portal exit.
  - **Level 2 — Voltage Nexus**: Features a redesigned multi-tier layout and moving **Electrical Voltage Surge** hazards with collision detection and safe block recovery.
- **Live HUD & Overlays**: Real-time HUD for Level, Score, Carried Polarity, Terminal States, and Bridge Status, plus Start Screen, Level 1 Completed, and Final Victory overlays.
- **Responsive Design**: 16:9 scalable stage tailored for desktop and Chrome viewports.

## Technologies Used

- **HTML5** (`index.html`, `<canvas>`)
- **CSS3** (`css/style.css` — responsive layout, glassmorphic HUD, gradient typography, keyframe animations)
- **Vanilla JavaScript (ES6+)** (`js/levels.js`, `js/player.js`, `js/game.js`)
- **HTML5 Canvas 2D API** (custom procedural rendering, particles, lighting effects, and game loop)

## Browser Compatibility

Plasma Conduit is designed to run in modern web browsers that support HTML5 Canvas and JavaScript ES6+.

Recommended browsers:
- Google Chrome
- Microsoft Edge
- Mozilla Firefox
- Safari

For the best gameplay experience, use an updated desktop browser.

## Gameplay Instructions

1. Click **Start Game** (or press `Enter` / `Space` on the Start Screen) to enter **Level 1**.
2. Locate the glowing **Positive (`+`)** and **Negative (`-`)** energy blocks on the floating platforms.
3. Stand near a block and press **`E`** to pick it up (you can carry one block at a time).
4. Bring each block to its matching terminal (`+ POS` or `- NEG`) and press **`E`** to place it.
5. Once both terminals are active, the **yellow Energy Bridge** extends across the chasm and unlocks the **Exit Portal**.
6. Cross the bridge and enter the glowing portal to complete the level, then click **Proceed to Level 2** to face **Voltage Nexus** and its patrolling electrical surges.

## Controls

| Key | Action |
| --- | --- |
| `W` / `A` / `S` / `D` or `Arrow Keys` | Move left/right, jump (`W` / `↑`), crouch or drop through one-way platforms (`S` / `↓`) |
| `Space` | Jump / mid-air double jump |
| `E` | Pick up nearby energy block, drop carried block, or place block into terminal |
| `R` | Restart the current level |

## Project Structure

```text
PLASMA_CONDUIT_GAME/
├── index.html
├── README.md
├── .gitignore
├── vercel.json
├── css/
│   └── style.css
├── js/
│   ├── game.js
│   ├── player.js
│   └── levels.js
└── assets/
    ├── plasma-conduit-emblem.svg
    └── screenshot-level1.png
```

## Installation and Running Instructions

Because **Plasma Conduit** uses pure HTML5, CSS3, and client-side JavaScript without a backend:

1. Clone or download the repository:
   ```bash
   git clone https://github.com/MIRUTHULASRI-24/PLASMA-CONDUIT-GAME-.git PLASMA_CONDUIT_GAME
   cd PLASMA_CONDUIT_GAME
   ```
2. Run locally using either method:
   - **Direct browser launch**: Open `index.html` directly in Google Chrome or any modern browser.
   - **Local static server (recommended)**:
     ```bash
     npx serve .
     ```
     or
     ```bash
     python -m http.server 4173
     ```
     Then visit `http://localhost:4173`.

## Screenshots

![Plasma Conduit Level 1 Gameplay](assets/screenshot-level1.png)

## Vercel Deployment Instructions

The project is ready to deploy as a static website on **Vercel** (`vercel.json` is already included):

1. Push the `PLASMA_CONDUIT_GAME` repository to your GitHub account.
2. Log in to [Vercel](https://vercel.com/) and click **Add New → Project**.
3. Import the `PLASMA_CONDUIT_GAME` GitHub repository.
4. Keep **Framework Preset** as **Other** (static site), **Build Command** empty, and **Output Directory** as `.` (root).
5. Click **Deploy** — Vercel will serve `index.html` and all static assets automatically.

Alternatively, deploy from the terminal with Vercel CLI:
```bash
npm i -g vercel
vercel --prod
```

## Future Enhancements

- Additional levels with moving platforms, timed plasma gates, and multi-bridge circuits.
- Optional synthesized Web Audio API sound effects and ambient cosmic soundtrack.
- On-screen touch controls for mobile and tablet play.
- Local high-score and best-time persistence via `localStorage`.

## License

This project is created for educational and portfolio purposes.

## Acknowledgements

Thanks to the open-source community and web development resources that helped inspire and support this project.

## Target Audience

This game is suitable for casual gamers, puzzle lovers, and beginners interested in browser-based games.

## Learning Outcomes

This project demonstrates practical learning in JavaScript programming, game development, animation, collision detection, and responsive web design.
