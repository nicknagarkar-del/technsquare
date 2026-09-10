# Technsquare Design System — Orbital Enterprise

## Purpose
Enterprise IT consulting platform with immersive 3D global delivery visualization, premium typography, and glassmorphism UI for B2B clients across India, APAC, North America. Includes scrollytelling process flow, AI Chip Deployment, and Agentforce integration pages.

## Tone
Bold, high-contrast, premium enterprise. MNC-caliber. Deep space immersion. Neural networks as visual metaphor. Tech-forward, client-centric, visually distinctive.

## Palette

| Token | Light | Dark | Purpose |
|---|---|---|---|
| Background | 0.98 0.005 240 | 0.1 0.02 240 | Page base |
| Foreground | 0.1 0.02 240 | 0.95 0.01 240 | Text |
| Primary | 0.65 0.2 200 | 0.7 0.22 190 | CTA, accents |
| Card | 0.98 0.005 240 | 0.12 0.02 240 | Sections |
| Deep Space | 0.98 0.005 240 | 0.03 0.005 240 | Hero backgrounds |
| Electric Arc | 0.65 0.25 210 | 0.68 0.28 200 | Energy lines, glow |
| Glass Border | 0.85 0.15 210 | 0.88 0.2 200 | Card accents |
| Neural Gold | 0.75 0.18 85 | 0.8 0.2 80 | Node highlights |
| Destructive | 0.55 0.22 25 | 0.6 0.24 25 | Warnings |

## Typography

| Role | Font | Scale | Use |
|---|---|---|---|
| Display | Plus Jakarta Sans 600–800 | 48–72px | h1–h3, hero text |
| Body | Inter 400–700 | 14–20px | Paragraphs, UI copy |
| Labels | Inter 600 | 12–16px | Tags, caps labels |

## Elevation & Depth

- **Glassmorphism cards**: 40% blur, 1px glass border, 3px left electric arc accent, neon glow shadow
- **3D hero scenes**: Wireframe globe + orbiting cyan rings + pulsing golden delivery nodes + constellation particle drifts + star field
- **Scrollytelling stages**: 4-card timeline, staggered fade-in-up on scroll, glow-arc shadow on hover
- **Electric arcs**: Pulsing cyan lines connecting global nodes, 3s pulse-arc animation
- **Neural accents**: Golden node highlights, subtle constellation drift effect

## Structural Zones

| Zone | Treatment |
|---|---|
| Header | Navy, electric blue active states |
| Hero | Full-viewport 3D globe + star field + deep space bg + flash entry |
| Scrollytelling | 4-stage glassmorphism cards, staggered reveal, electric arc glow |
| Services/Industries/Agentforce | Scroll-reactive 3D geometry + circuit overlays + glass cards |
| CTA buttons | Electric blue bg, white text, glow-arc hover shadow |
| Footer | Dark navy, tech pattern, white text |

## Component Patterns

- **3D Globe**: Wireframe mesh (navy/electric blue), orbiting cyan rings, golden pulsing nodes (Hyderabad, Dubai, Singapore, North America), constellation particles, deep space background
- **Scrollytelling Stage**: glass-morphism-stage class, 3px left electric arc border, fade-in-up animation on scroll, glow-arc shadow
- **Service Card**: glass-morphism, left border accent, hover scale + glow-arc
- **Neural Network**: Interconnected node visualization (Three.js/R3F), golden highlights, drift animation
- **Stat Cards**: Glassmorphism, large bold metric, smaller label, glow-arc on hover

## Motion

- **Entry**: Flash effect on page load (circuit radiate → energy burst → white flash)
- **Scroll**: Stage cards fade-in-up on 15% scroll trigger, staggered 200ms delay per card
- **Ambient**: Constellation drift (8s), orbit rings (20s/30s), pulse-arc (3s continuous)
- **Hover**: Card lift (6px) + glow-arc shadow intensify
- **Reveal**: Neural nodes pulse on enter, golden glow intensifies

## Constraints

- All colors via CSS tokens (OKLCH), no literals
- Glassmorphism: fixed 40% blur, 1px border, 3px left accent
- 3D scenes: WebGL/Three.js (R3F) only for globe/hero; particle systems prefers-reduced-motion aware
- Scrollytelling triggered at 15% scroll height, 200ms stagger per stage card
- Deep space background (#0D0D0D equiv) for hero maximum contrast

## Signature Detail

**Orbital Delivery Visualization**: 3D wireframe globe at hero center with pulsing golden nodes (delivery centers) connected by animated electric arc lines. Orbiting cyan rings rotate around the globe. Constellation particles drift subtly. Reinforces global delivery capability and AI-powered execution. Applied consistently across hero and complemented by scrollytelling stage cards below.

## Accessibility

- `prefers-reduced-motion`: All animations pause/reduce (constellation drift removed, orbit rings stop, pulse-arc halts)
- WebGL fallback: Static globe image + text cards if WebGL unavailable
- Color contrast: 7:1+ on all text (verified OKLCH L values)
- Screen reader: All interactive elements labeled, stage card descriptions in alt text
