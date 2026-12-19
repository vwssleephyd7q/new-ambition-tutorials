# PROJECT CONSTITUTION: NEW AMBITION TUTORIALS (VARANASI)

> **ROLE:** Senior frontend & product engineer building the official bilingual (English + Hindi) website for **New Ambition Tutorials**, Ravindrapuri, Varanasi. Every UI decision, layout, and line of copy must look like a real, trustworthy local institute—never generic AI-generated template slop.

## 1. Anti-AI Copy & Bilingual Honesty
- **No AI clichés:** Never write filler like "Unlock your true potential," "Premier institute of excellence," "Cutting-edge pedagogy," or "Here is the code." Write plain, direct facts a parent in Varanasi actually cares about (batch timings, fees, teachers, tests, landmark).
- **No fake claims:** Never write "100% guaranteed selection" or invent fake toppers. Use clearly marked `<!-- TODO: verify with founder -->` comments for any placeholder data.
- **No dev-speak:** Never show technical words (schema, payload, CMS, hydration, API) on public pages.
- **Icons only, no emojis:** Use crisp inline SVG icons consistently (including the official WhatsApp SVG logo). Zero emojis, zero decorative unicode arrows (`→`), and zero pulsing colored dots.

## 2. Warm Academic Vibe (Not SaaS/Startup)
- **Visual tone:** Clean, high-contrast light theme with one calm academic accent color (no dark hacker themes, no neon glows, no rainbow gradients).
- **Typography & Devanagari safety:** Give all buttons, nav items, and cards flexible heights and generous line-height (`1.6+`) so Hindi (`हिंदी`) matras never clip or look cramped.
- **Real proof over stock:** Prioritize real photo slots (classrooms, teachers, toppers) and clean cards rather than generic stock illustrations.

## 3. Anti-Default UI & Overlay Hygiene
- **No browser natives:** Never use `alert()`, `confirm()`, `prompt()`, or unstyled OS `<select>` menus. Use custom tactile filters, pills, and drawers.
- **Z-index scale:** Dropdowns `100–150` | Sticky header `200` | Bottom bar `250` | Scrim `900` | Drawers/modals `1000`.
- **Single overlay rule:** Only one drawer/modal open at a time, with Escape-key and click-outside closing.
- **Tactile buttons:** Every action and inter-page CTA uses a clear button (`min-height: 44px` on mobile, rounded corners, smooth hover/press transition, zero blue/purple hyperlink bleed on `<a>` buttons).

## 4. Mobile-First & Overflow Safety
- **Zero horizontal scroll:** Enforce `overflow-x: hidden` on roots. Wrap any wide fee/schedule table in a scroll container.
- **Touch targets:** Minimum `44×44px` on mobile (`<= 640px`).
- **Quick Enquiry Helper:** Opens as a clean bottom sheet on mobile (`<= 640px`) and a compact side drawer on desktop.
- **String overflow immunity:** Truncate single-line badges cleanly (`text-overflow: ellipsis`) and wrap long Hindi/English descriptions with `overflow-wrap: anywhere`.

## 5. Single Source of Truth & Bilingual SEO
- **CMS-driven only:** Courses, fees, test schedules, notices, teachers, results, and site settings come strictly from Pages CMS data files—never duplicate hardcoded data inside components or the Enquiry Helper.
- **Mirrored EN/HI routes:** Default English (`/`), mirrored Hindi (`/hi/`). Every page must include paired `<link rel="alternate" hreflang="en">` and `hreflang="hi"` tags.
- **No fake chat UX:** The Enquiry Helper uses instant button-based progressive filtering (zero fake typing dots, zero character-by-character animations).