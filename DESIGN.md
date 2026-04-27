# Design Brief: DriveNest

**Category**: Productivity Cloud Storage | **Tone**: Refined Minimalism | **Theme**: Light + Dark

## Purpose & Emotional Context
Personal cloud storage management with focus on file organization, nested folders, and secure uploads. User is productive, confident, seeking control and clarity.

## Palette

| Token | Light OKLCH | Dark OKLCH | Purpose |
|-------|------|------|---------|
| **primary** | 0.60 0.22 255 | 0.70 0.20 258 | Blue accent, CTAs, active states, primary navigation |
| **secondary** | 0.90 0.02 256 | 0.25 0.01 261 | Secondary backgrounds, folder cards, muted areas |
| **accent** | 0.65 0.15 180 | 0.72 0.14 182 | Teal highlights, success states, hover effects |
| **background** | 0.98 0.01 0 | 0.14 0.01 261 | Main canvas, clean white/charcoal |
| **card** | 1.0 0.01 0 | 0.18 0.01 261 | Elevated surfaces, folder cards, modals |
| **destructive** | 0.55 0.22 25 | 0.65 0.19 22 | Delete/danger actions, consistent across modes |
| **muted** | 0.92 0.01 0 | 0.25 0.01 261 | Disabled states, secondary text, placeholders |
| **border** | 0.93 0.01 0 | 0.30 0.01 261 | Dividers, subtle boundaries, input frames |

## Typography

| Role | Font | Scale | Weight | Usage |
|------|------|-------|--------|-------|
| **Display** | General Sans | 32px-48px | 700 | Page headings, section titles, folder names |
| **Body** | DM Sans | 14px-16px | 400-500 | All paragraph text, labels, descriptions |
| **Mono** | JetBrains Mono | 12px-14px | 400-600 | File paths, storage sizes, technical values |

## Elevation & Depth

- **Flat**: No shadow (backgrounds, muted areas)
- **Soft** (`shadow-soft`): 0 2px 8px rgba(0,0,0,0.08) — default card shadow
- **Elevated** (`shadow-elevated`): 0 8px 24px rgba(0,0,0,0.12) — modals, popovers, floating elements

## Structural Zones

| Zone | Background | Treatment | Interaction |
|------|-----------|-----------|-------------|
| **Header** | `bg-card` with `border-b border-border` | Elevated, search bar left, avatar right | Light hover on buttons |
| **Sidebar** | `bg-sidebar` (matches background) | Left navigation, folder tree | Active item: `bg-primary/10 text-primary` |
| **Main Content** | `bg-background` | Folder grid, breadcrumbs, content | Folder cards: `bg-card shadow-soft` |
| **Upload Zone** | `bg-muted/20` with `border-2 border-dashed border-border` | Drag-and-drop area, centered | Hover: `border-primary` |
| **Footer/Status** | `bg-muted/10` with `border-t` | Storage summary bar, minimal | Subtle divider only |

## Shape Language

- **Border Radius**: 12px (`0.75rem`) for cards, buttons, inputs
- **Card Grid**: 2-column mobile, 3-column tablet, 4-column desktop
- **Spacing**: 4px base unit (4/8/12/16/24/32px) — avoid half-sizes

## Component Patterns

| Component | Style | State |
|-----------|-------|-------|
| **Buttons** | Solid primary or ghost secondary | Hover: opacity-90, Active: `bg-primary/80` |
| **Folder Card** | Card with icon, name, size badge | Hover: `shadow-elevated`, Active: `border-2 border-primary` |
| **Input** | `bg-input border border-border` | Focus: `ring-2 ring-primary/30` |
| **Progress Bar** | `bg-gradient-primary` with rounded ends | Storage: Linear gradient blue→teal |
| **Badge** | `bg-accent/10 text-accent` for tags, labels | Sizes: small/medium |

## Motion & Interaction

- **Transitions**: `transition-smooth` (0.3s cubic-bezier) on all interactive elements
- **Folder Expand**: Accordion animation on nested folder reveal
- **Upload Progress**: Smooth fill animation on progress bar
- **Hover Effects**: Soft shadow lift, subtle scale on interactive cards
- **No bounce or playful animations** — keep momentum professional

## Differentiation & Signature

1. **Soft Shadow Hierarchy**: Refined depth via layered shadows (no harsh drop shadows)
2. **Blue + Teal Accent System**: Vibrant primary with complementary teal for confirmation/active states
3. **Breadcrumb Continuity**: Clear navigation path with folder hierarchy visualization
4. **Recursive Folder Display**: Tree view in sidebar, grid view in main area — dual representation
5. **Storage Visualization**: Color-coded progress bar with real-time updates

## Constraints & Anti-patterns

- ✅ Consistent 12px radius everywhere
- ✅ OKLCH-only colors (no hex, no rgb literals)
- ✅ Semantic tokens exclusively (no arbitrary Tailwind classes)
- ❌ No harsh shadows, gradients on text, or neon accents
- ❌ No generic Bootstrap blue, no overuse of secondary color
- ❌ No animations on non-interactive elements

## Dark Mode

Charcoal base (`0.14 0.01 261`) with lifted blues (`0.70 0.20 258`) for high contrast. Sidebar slightly elevated from background for visual separation. Accent colors remain vibrant (teal `0.72 0.14 182`) to maintain clarity.
