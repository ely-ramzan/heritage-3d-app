📄 Product Requirements Document (PRD)
Project: Immersive 3D Heritage Experience (Wazir Khan Mosque)
Reference Inspiration: Thorgal.com (Immersive, scroll-driven, cinematic WebGL storytelling).
1. Project Overview
A single-page, highly immersive 3D landing page showcasing the Wazir Khan Mosque. The experience uses a continuous WebGL background with a fixed camera that moves dynamically through a 3D environment based on the user's scroll position. HTML text and UI elements float transparently over the 3D canvas.
2. The "Thorgal" Mechanics to Replicate
Persistent 3D Canvas: The 3D scene never reloads. It sits fixed at z-index: -1.
Scroll-Driven Camera: Scrolling does not move the 3D model; it moves the camera through the scene (zooming in, rotating around the archway).
Atmosphere: Heavy use of fog, lighting changes, and floating dust particles (Sparkles) to create a cinematic, museum-like vibe.
HTML Overlay: Sections of 100vh sit on top of the canvas. Text fades in and out smoothly using GSAP as the camera moves behind it.
The "Portal/Transition" Effect: Instead of literal portals, we will use a "Ruin to Restoration" lighting transition. As the user scrolls to Section 3, the dark, moody fog clears into a bright, golden-hour sunset to symbolize historical restoration.
3. Tech Stack (Strict Requirements)
Framework: React 19 + Vite (JavaScript / JSX only, NO TypeScript).
Styling: Tailwind CSS v4 (No tailwind.config.js, uses @import "tailwindcss"; in index.css).
3D Engine: Three.js + React Three Fiber (v9) + @react-three/drei.
Animations: GSAP (Core + ScrollTrigger).
Smooth Scroll: @studio-freight/lenis.
State Management: Zustand (for syncing scroll state between DOM and Canvas).
4. Asset Inventory
3D Model: /public/models/artifact.glb (19MB, complex geometry, pre-textured).
Lighting: /public/hdri/environment.hdr (PolyHaven sunset/dawn HDRI).
5. Storytelling & Page Structure
The DOM layer consists of 4 main 100vh sections stacked vertically:
Section	UI / Content	3D Canvas Behavior (Scroll Triggered)
0. Preloader	Minimalist loading percentage.	Pre-loads the 19MB .glb and .hdr into GPU memory.
1. Hero	Title: "Wazir Khan Mosque"<br>Subtitle: "Scroll to unearth history."	Camera is far back. Model rotates slowly. Fog is dense #050505. Lighting is dark and moody.
2. History	Text: "A masterpiece of Mughal architecture..." (aligned left/right).	Camera pushes forward and down, looking up at the archway to make it feel massive.
3. Restoration	Title: "The Golden Era"<br>Text: "Witness the glory restored."	The Thorgal Moment: Camera orbits to a new angle. Fog transitions from dark #050505 to warm #d4af37. HDRI intensity increases drastically.
4. CTA	Title: "Preserve the Heritage"<br>Button: "Explore Archives".	Camera pulls back out. Golden hour lighting remains.
6. Technical & Performance Guidelines
DPR Clamping: Canvas must use dpr={[1, 1.5]} to prevent retina displays from lagging.
Pointer Events: The DOM sections must use CSS pointer-events-none on their main wrappers, applying pointer-events-auto only to text and buttons. This allows the user to click/drag the 3D model through the transparent parts of the HTML.
Suspense: Wrap the 3D model in React.Suspense to handle loading states gracefully.
