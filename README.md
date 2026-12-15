# run3d

Create a 3D project in one command. The starter scene turns the run3d icon into a playable character with Ecctrl and Rapier.

As models like GPT-6 Astra grow more capable at building 3D experiences, the distance from an idea to a working prototype keeps shrinking. I have new ideas every day, and I want to spend that energy creating. run3d brings my go-to tools for brainstorming and experimentation into one ready-to-use starter, so I can jump straight into building, testing ideas, and discovering what works.

## Usage

Requires Node.js `>=24`, pnpm, and Git. Dependency installation also needs access to npm and GitHub.

```bash
npx @crapthings/run3d my-project
cd my-project
pnpm dev
```

The CLI creates the project and installs its dependencies automatically. To install dependencies later, add `--skip-install` to the first command and run `pnpm install` inside the generated project.

### Starter scene

Move the green cube with WASD or the arrow keys, jump with Space, and hold Shift to run. The camera follows the cube. Drag to orbit and scroll to zoom. Edit `src/scenes/index.jsx` to customize the controls and scene.

### Languages

The template initializes [react-i18next](https://react.i18next.com/latest) in `src/i18n.js`, with English and Chinese resources in `src/locales`. It detects the browser language, falls back to English, and remembers language changes in local storage. The document's `lang` attribute follows the active language.

Use `const { t, i18n } = useTranslation()` from `react-i18next` in components, render text with `t('scene.label')`, and switch languages with `i18n.changeLanguage('zh')` or `i18n.changeLanguage('en')`. Add new translation keys to both JSON files; register additional languages in `src/i18n.js`.

## Included tools

### App foundation

- [React and React DOM](https://github.com/react/react) — build and render the app UI.
- [Vite](https://github.com/vitejs/vite) and [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react) — run the development server and build the React app.
- [React Router](https://github.com/remix-run/react-router) — connects URLs to pages and handles navigation.

### Rendering, cameras, and effects

- [Three.js](https://github.com/mrdoob/three.js) — renders 3D scenes.
- [React Three Fiber](https://github.com/pmndrs/react-three-fiber) — lets you build Three.js scenes with React.
- [Drei](https://github.com/pmndrs/drei) — provides ready-made 3D helpers and controls.
- [Klipp](https://github.com/pmndrs/klipp) — provides a virtual camera toolkit for Three.js and React Three Fiber.
- [Postprocessing](https://github.com/pmndrs/postprocessing) and [@react-three/postprocessing](https://github.com/pmndrs/react-postprocessing) — add visual effects with React components.
- [Drei StatsGl](https://github.com/pmndrs/drei#statsgl) — monitors rendering performance while developing.

- [pmndrs/math](https://github.com/pmndrs/math) — provides math utilities for 3D work.

### Animation and inverse kinematics

- [GSAP](https://github.com/greensock/GSAP) and [@gsap/react](https://github.com/greensock/react) — animate scene and UI properties with timelines and the `useGSAP` React hook.
- [Closed Chain IK](https://github.com/gkjohnson/closed-chain-ik-js) — solves inverse kinematics for open and closed joint chains. Installed from a pinned GitHub commit.

### Physics and character controls

- [Ecctrl](https://github.com/pmndrs/ecctrl) — powers the default character's movement and jumping.
- [React Three Rapier](https://github.com/pmndrs/react-three-rapier) — adds physics and collisions.
- [JoltPhysics.js](https://github.com/jrouwe/JoltPhysics.js) — provides WebAssembly rigid body physics and collision detection.

### Spatial queries and navigation

- [three-mesh-bvh](https://github.com/gkjohnson/three-mesh-bvh) — accelerates raycasting and spatial queries against meshes.
- [Recast Navigation and @recast-navigation/three](https://github.com/isaac-mason/recast-navigation-js) — generate navmeshes and find paths in Three.js scenes.
- [Navcat](https://github.com/isaac-mason/navcat) — builds and queries navmeshes in pure JavaScript, with Three.js helpers.

### Geometry, procedural worlds, and materials

- [three-bvh-csg](https://github.com/gkjohnson/three-bvh-csg) — performs mesh boolean operations such as union, subtraction, and intersection.
- [FastNoiseLite](https://github.com/Auburn/FastNoiseLite) — generates procedural 2D and 3D noise.
- [Three Hex Tiling](https://github.com/Ameobea/three-hex-tiling) — reduces visible repetition in tiled textures.
- [TSL Hex Tiling](https://github.com/crapthings/tsl-hex-tiling) — reduces texture repetition with Three.js TSL for WebGPU and WebGL 2.

### State and entities

- [Zustand](https://github.com/pmndrs/zustand) — manages React app state.
- [Koota](https://github.com/pmndrs/koota) — manages game state with entities and components.

### Interface and localization

- [Tailwind CSS and @tailwindcss/vite](https://github.com/tailwindlabs/tailwindcss) — style the app and integrate Tailwind with Vite.
- [Headless UI](https://github.com/tailwindlabs/headlessui) — provides accessible, unstyled React UI components.
- [Floating UI](https://github.com/floating-ui/floating-ui) — positions menus, tooltips, and popovers.
- [React Hotkeys Hook](https://github.com/JohannesKlauss/react-hotkeys-hook) — adds declarative keyboard shortcuts with a React hook.
- [react-i18next](https://react.i18next.com/), [i18next](https://www.i18next.com/), and [i18next-browser-languagedetector](https://github.com/i18next/i18next-browser-languageDetector) — translate UI text, with browser language detection and a saved language preference.

### Visualization and creative coding

- [D3](https://github.com/d3/d3) — provides data scales, layouts, and visualizations.
- [p5.js](https://github.com/processing/p5.js) — creates interactive graphics and creative coding sketches.

### Audio and video

- [Howler.js](https://github.com/goldfire/howler.js#documentation) — plays audio with volume controls, sound sprites, and 3D spatial sound.
- [Mediabunny](https://mediabunny.dev/) — reads, writes, and converts audio and video files in the browser.
- [Elementary](https://github.com/elemaudio/elementary) — creates declarative audio DSP graphs with `@elemaudio/core` and runs them in the browser with `@elemaudio/web-renderer`.
