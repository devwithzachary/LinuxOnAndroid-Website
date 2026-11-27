---
trigger: always_on
description: "Material 3 Botanical Green Classic palette, typography, layout grammar, and anti-AI rules for linuxonandroid.com."
---

# LinuxOnAndroid Website Design System Rules

You are designing and building **linuxonandroid.com**, the official website for **LinuxOnAndroid (Complete Linux Installer)**, an open-source Android app for running full Linux distributions on non-rooted Android devices via PRoot.

The website must visually match the Android app's **LinuxOnAndroid Classic** Material 3 Expressive theme, seeded primarily from Android Green with balanced sage-green secondary accents, warm Tux amber tertiary accents, and crisp botanical/forest-charcoal surfaces. Every page must feel calm, tactile, and authentic to an open-source Linux project, never like a generic AI SaaS landing page.

## 1. Exact Color Tokens (CSS Custom Properties)
Define and strictly use these semantic variables across the entire site. Never use arbitrary Tailwind blue, indigo, slate, peach, chocolate-brown, or pure black (`#000000`) colors.

### Light Mode (Default on First Visit)
* `--surface`: `#F8FAF2` (main page canvas)
* `--surface-container-lowest`: `#FFFFFF` (elevated cards inside low-surface bands)
* `--surface-container-low`: `#F2F5EC` (alternating bands, showcase stage, segmented list items)
* `--surface-container`: `#ECEFE6` (stage headers, tab strips)
* `--surface-container-high`: `#E7EAE1` (secondary action surfaces, elevated cards)
* `--surface-container-highest`: `#E1E4DB` (monospace spec pills, inactive badges)
* `--on-surface`: `#191D16` (primary text)
* `--on-surface-variant`: `#44483D` (secondary descriptions)
* `--outline`: `#74796C`
* `--outline-variant`: `#C4C8BA` (hairline borders, dividers)
* `--primary`: `#3E6814` (primary CTA background, key accent text)
* `--on-primary`: `#FFFFFF` (primary CTA text)
* `--primary-container`: `#C8EF9A` (active tabs, highlights)
* `--on-primary-container`: `#0F2000`
* `--secondary-container`: `#DAE7CA` (tonal buttons, active status badges)
* `--on-secondary-container`: `#141E0C`
* `--tertiary`: `#825500` (warm Tux amber accents)
* `--tertiary-container`: `#FFDDB3`
* `--on-tertiary-container`: `#291800`

### Dark Mode (Available via Header Toggle)
* `--surface`: `#11140E` (main page canvas)
* `--surface-container-lowest`: `#0C0F09`
* `--surface-container-low`: `#191D16` (alternating bands, showcase stage, segmented list items)
* `--surface-container`: `#1D211A` (stage headers, cards on alt bands)
* `--surface-container-high`: `#282B24` (secondary action surfaces, elevated cards)
* `--surface-container-highest`: `#32362E` (monospace spec pills, inactive badges)
* `--on-surface`: `#E1E4D9` (primary text)
* `--on-surface-variant`: `#C4C8BA` (secondary descriptions)
* `--outline`: `#8E9285`
* `--outline-variant`: `#44483D` (hairline borders, dividers)
* `--primary`: `#B1D17A` (primary CTA background, key accent text)
* `--on-primary`: `#1F3700` (primary CTA text)
* `--primary-container`: `#334E09` (active tabs, highlights)
* `--on-primary-container`: `#CDEDA3`
* `--secondary-container`: `#424A35` (tonal buttons, active status badges)
* `--on-secondary-container`: `#DEE7CB`
* `--tertiary`: `#F2BC6E` (warm Tux amber accents)
* `--tertiary-container`: `#633F00`
* `--on-tertiary-container`: `#FFDDB3`

### Terminal & Code Previews (Both Light & Dark Modes)
* Keep code blocks and CLI command previews on a crisp dark charcoal terminal surface (`#11140E` surface, `#191D16` header, `#44483D` border, `#E1E4D9` command/body text, `#B1D17A` prompt/accent text) regardless of page theme.

## 2. Typography
* **Headings:** `Plus Jakarta Sans` (weights 600, 700), tight negative letter spacing (`-0.02em` to `-0.025em`) on hero titles.
* **Body:** `Plus Jakarta Sans` (weight 400/500) or clean system sans-serif, comfortable `1.6` line height, max width `65ch` for readability.
* **Technical Metadata:** `JetBrains Mono` strictly for architectures (`aarch64`, `armv7`, `x86_64`), package managers (`apt`, `dnf`, `apk`), commands, version tags, RAM/storage specs, and status pills.

## 3. Shapes, Surfaces & Layout Grammar
* **Navbar:** Left-aligned navigation links (`Architecture`, `Distributions`, `Software`, `History`) separated from the app icon + wordmark by a `1px` vertical divider. Right-aligned controls group the Light/Dark toggle, GitHub icon link, and a sturdy `12px` rounded-rectangle `Download` button (not a `9999px` pill), with a `1px solid var(--outline-variant)` bottom border.
* **Editorial Hero + Wide Showcase Stage:** Top centered editorial block (`max-width: 760px`) with a monospace heritage line (no pill background), bold `Plus Jakarta Sans` headline, 2-line technical description, `14px` rounded-rectangle Material 3 Expressive CTAs, and a 3-item segmented channel strip (`F-Droid`, `Google Play`, `GitHub APK`), followed by a full-width `28px` rounded `--surface-container-low` showcase stage with `1px solid var(--outline-variant)` border.
* **Alternating Surface Bands:** Alternate full-width `--surface` and `--surface-container-low` bands separated by `1px solid var(--outline-variant)` hairlines.
* **Segmented Grouped Lists:** For FAQs, distro lists, changelog/history items, and download links, stack rows with `2px` gaps:
  * Top item: `20px 20px 4px 4px`
  * Middle items: `4px`
  * Bottom item: `4px 4px 20px 20px`
* **Tonal Depth Over Drop Shadows:** Use surface contrast and `1px solid var(--outline-variant)` hairlines. Avoid blurry drop shadows.
* **Real App Imagery:** Display the real app screenshots from the assets directory inside clean, minimal phone frames (`28px` radius, `1px` `--outline-variant` border). Never invent fake UI mockups or macOS traffic-light window bars.

## 4. Hard Anti-AI Website Rules (STRICTLY FORBIDDEN)
1. **NO glowing radial background blobs, mesh gradients, or glassmorphism.**
2. **NO neon borders, pure black hacker themes, or matrix gimmicks.**
3. **NO emojis anywhere in copy, buttons, or headings.** Use clean rounded SVG icons.
4. **NO generic 3-column SaaS buzzword grids** ("Blazing Fast", "Seamless Workflow", "Unlock Your Potential"). Write direct, grounded technical copy explaining what the app actually does.
5. **NO competing primary buttons:** Keep one clear `--primary` CTA above the fold paired with at most one `--surface-container-high` secondary button.
