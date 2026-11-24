---
trigger: always_on
description: "Material 3 Classic palette, typography, layout grammar, and anti-AI rules for linuxonandroid.com."
---

# LinuxOnAndroid Website Design System Rules

You are redesigning **linuxonandroid.com**, the official website for **LinuxOnAndroid (Complete Linux Installer)**, an open-source Android app for running full Linux distributions on non-rooted Android devices via PRoot.

The website must visually match the Android app's **LinuxOnAndroid Classic** Material 3 Expressive theme. Every page must feel calm, tactile, warm, and authentic to an open-source Linux project, never like a generic AI SaaS landing page.

## 1. Exact Color Tokens (CSS Custom Properties)
Define and strictly use these semantic variables across the entire site. Never use arbitrary Tailwind blue, indigo, slate, or pure black (`#000000`) colors.

### Dark Mode (Default)
* `--surface`: `#1A120E` (main page canvas)
* `--surface-container-lowest`: `#140D09` (code blocks, terminal previews)
* `--surface-container-low`: `#221A16` (segmented list items, subtle sections)
* `--surface-container`: `#271E1A` (header, footer, standard containers)
* `--surface-container-high`: `#322824` (hero feature blocks, elevated bento cards)
* `--surface-container-highest`: `#3D322E` (monospace spec pills, inactive badges)
* `--on-surface`: `#F0DFD9` (primary text)
* `--on-surface-variant`: `#D8C2BA` (secondary descriptions)
* `--outline`: `#A08D85`
* `--outline-variant`: `#53443D` (hairline borders, dividers)
* `--primary`: `#FFB596` (primary full-pill CTA background)
* `--on-primary`: `#5A1C00` (primary CTA text)
* `--primary-container`: `#7F2A00` (active tabs, warm highlights)
* `--on-primary-container`: `#FFDBCC`
* `--secondary`: `#B3D278` (accent text, live dots)
* `--secondary-container`: `#364E02` (secondary CTA pills, active status badges)
* `--on-secondary-container`: `#CFEF91`
* `--tertiary`: `#F5BF48` (subtle warning/highlight accents)

### Light Mode (Optional Theme Toggle / `prefers-color-scheme: light`)
* `--surface`: `#FFF8F6`
* `--surface-container-low`: `#FFF1EC`
* `--surface-container`: `#FAEBE6`
* `--surface-container-high`: `#F4E5E0`
* `--surface-container-highest`: `#EEDFD9`
* `--on-surface`: `#221A16`
* `--on-surface-variant`: `#53443D`
* `--outline-variant`: `#D8C2BA`
* `--primary`: `#A63A00`
* `--on-primary`: `#FFFFFF`
* `--secondary-container`: `#CFEF91`
* `--on-secondary-container`: `#141F00`

## 2. Typography
* **Headings:** `Plus Jakarta Sans` (weights 600, 700), tight negative letter spacing (`-0.02em`) on hero titles.
* **Body:** Clean system sans-serif or `Plus Jakarta Sans` (weight 400/500), comfortable `1.6` line height, max width `65ch` for readability.
* **Technical Metadata:** `JetBrains Mono` strictly for architectures (`arm64`, `aarch64`), package managers (`apt`, `dnf`, `apk`), commands, version tags, RAM/storage specs, and status pills.

## 3. Shapes, Surfaces & Layout Grammar
* **Expressive Radii:** Hero and bento containers use `28px` border radius with generous internal padding (`24px` to `32px`). Buttons and status badges use full pill radii (`9999px`). Monospace spec chips use `8px` radius.
* **Segmented Grouped Lists:** For FAQs, distro lists, changelog/history items, and download links, stack rows with `2px` gaps on `--surface-container-low`:
  * Top item: `20px 20px 4px 4px`
  * Middle items: `4px`
  * Bottom item: `4px 4px 20px 20px`
* **Tonal Depth Over Drop Shadows:** Use surface contrast (`--surface` vs `--surface-container-low` vs `--surface-container-high`) and optional `1px solid var(--outline-variant)` hairlines. Avoid blurry drop shadows.
* **Real App Imagery:** Display the real app screenshots from the assets directory inside clean, minimal phone frames (`28px` radius, subtle `1px` `--outline-variant` border). Never invent fake UI mockups or macOS traffic-light window bars.

## 4. Hard Anti-AI Website Rules (STRICTLY FORBIDDEN)
1. **NO glowing radial background blobs, mesh gradients, or glassmorphism.**
2. **NO neon borders, pure black hacker themes, or matrix gimmicks.**
3. **NO emojis anywhere in copy, buttons, or headings.** Use clean rounded line/filled SVG icons (Material Symbols Rounded or Lucide).
4. **NO generic 3-column SaaS buzzword grids** ("Blazing Fast", "Seamless Workflow", "Unlock Your Potential"). Write direct, grounded technical copy explaining what the app actually does (PRoot containers, full CLI and desktop sessions, local resource monitoring, open-source builds).
5. **NO competing primary buttons:** Keep one clear `--primary` pill CTA above the fold (Download / Get the App) paired with at most one `--secondary-container` tonal button (View on GitHub).
