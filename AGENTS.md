# TinyTots Arcade — Project Guidelines

## Mobile-First, iPhone Safari First (Laptop-Ready)

Always design, build, and audit every page and game **mobile-first**, specifically targeting **iPhone Safari** (and modern mobile browsers), while remaining clean, balanced, and comfortable on laptops and desktops.

### Layout & Viewport
- Design for a `375px–430px` portrait phone screen first, then progressively enhance with `sm:` / `md:` / `lg:` breakpoints for tablets and laptops.
- Use `dvh` (`min-h-dvh`, `h-[100dvh]`) instead of `vh` / `min-h-screen` so iOS Safari's collapsing address bar never clips content or causes layout jumps.
- Never introduce horizontal overflow on mobile (`overflow-x: clip` on root, flexible grids, `min-w-0` on flex children).
- Respect iPhone safe areas (`viewport-fit=cover` in `index.html`, `env(safe-area-inset-top/right/bottom/left)`) on sticky headers, footers, fullscreen views, bottom trays, and fixed toasts.

### Touch & iPhone Safari Ergonomics
- Primary interactive controls and game tiles should meet **`>=44px` tap target height/width** (`min-h-[44px] min-w-[44px]`).
- Keep `button, [role="button"] { touch-action: manipulation; }` to avoid double-tap zoom delay on iOS.
- Put `touch-action: none` (`touch-none`) on draggable pieces, swipe grids, and pointer-driven canvases so iPhone Safari does not scroll the page mid-gesture.
- Always provide a **tap-to-place or tap fallback** alongside drag-and-drop so young kids on small screens can play effortlessly.
- Ensure all form inputs (`<input>`, `<textarea>`, `<select>`) use **`font-size >= 16px`** to prevent iOS Safari auto-zoom on focus.
- Do **not** rely on hover-only controls or tooltips — every interaction must work via tap.
- Keep zoom accessible (never set `user-scalable=no`).

### Visual & Child-Friendly Rules
- Keep UI calm, uncluttered, and easy to scan with minimal reading for ages 4–7.
- Keep labels concise (`whitespace-nowrap shrink-0` on header controls so buttons never wrap into messy stacked lines).
- Do not hardcode total game counts in hub/marketing copy.
- Use offline-safe assets (inline SVGs, local state/`localStorage`), optional sound effects with a mute toggle, and warm encouraging feedback with no harsh penalties.
