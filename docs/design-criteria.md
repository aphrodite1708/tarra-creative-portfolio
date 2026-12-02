# Tarra portfolio: visual decision criteria

Identity (fixed, from existing site): scrapbook. Ivory/beige paper, burgundy ink, dusty-pink, espresso text. Cabinet Grotesk + Satoshi + Caveat handwriting. Binder clip, paper clips, ruled-paper tint, folder tabs, polaroid photo, custom cursor, hover-expanding folders.
`ui-ux-pro-max` supplies rules only (a/11 below). It returned Brutalism/E-Ink for the raw brief, which are rejected as identity.

## Palette contrast (computed, WCAG)
| Pair | Ratio | Verdict |
|---|---|---|
| burgundy on ivory / beige | 10.45 / 9.1 | OK all sizes |
| espresso on ivory / beige / dusty-pink | 13.5 / 11.7 / 7.6 | OK, default body |
| burgundy on dusty-pink | 5.92 | OK |
| ivory/beige on burgundy | 10.45 / 9.1 | OK |
| dusty-pink on burgundy | 5.92 | OK (large + small) |
| **muted-rose on ivory / beige** | **2.7 / 2.35** | FAIL: reviewer's "gray on tan" |
| **soft-taupe on ivory / beige** | **2.4 / 2.1** | FAIL: same; decoration only |
| **ivory/white on dusty-pink** | **1.76** | FAIL: reviewer's "white on pink"; use espresso or burgundy |
| muted-rose on burgundy | 3.87 | large text only |
| taupe on burgundy | 4.3 | large text only (>=18px or 14px bold) |
Rule: muted-rose and taupe are decoration (rules, borders, icons with text label), never text on paper. Secondary text = a darkened taupe token (target >= 4.5:1, e.g. espresso at 70% mix) added as a new token; verify with the audit scanner.

## Decision rules (priority order)
1. Accessibility: text >= 4.5:1 (3:1 only for >=24px or >=18.66px bold). Visible focus ring in burgundy on every control; modal moves focus in, traps Tab, Esc closes, returns focus to opener.
2. Touch/interaction: targets >= 44px on touch with 8px spacing; no hover-only meaning (hover is flourish; tap/click carries the action); loading feedback on every async open.
3. Performance/layout: reserve the final aspect ratio for every tile and modal before content loads (CLS < 0.1); lazy-load below-fold; WebP/AVIF images; poster before video; skeleton shaped like the final content.
4. Scrapbook consistency: every new element must be a physical-paper idea (tape, clip, stamp, tab, polaroid frame, ruled paper, torn/straight-cut edge), not a generic card. No emoji as icons; SVG in the existing line style.
5. Layout: mobile-first, no horizontal page scroll; evidence-first order (video, then numbers, then documents, then prose).
6. Typography: Cabinet Grotesk headings, Satoshi body >= 16px/1.5, Caveat only for short labels and annotations (<= 6 words, >= 20px), never paragraphs.
7. Motion: 150-300ms ease-out for UI; 1-2 playful elements per view (clip wiggle, tilt on hover, folder expand); animate transform/opacity only; honour prefers-reduced-motion by removing tilt/wiggle and keeping state changes; modal open/close is a fade+scale, never a jump.
8. Feedback: skeleton -> content; error states say what failed and offer the next step; never show a Google sign-in wall.
9. Navigation: predictable back; prev/next brand buttons; deep-linkable brand via hash; no overloaded nav.
10. Data display: numbers have a label and a source/period; draft figures are flagged until signed off.

## Anti-AI-mannerism checklist (reject a mockup that fails any)
- No purple/blue gradients, glassmorphism, glow shadows, or gradient text.
- No grid of identical rounded cards with identical shadows; vary scale (dominant 9:16 video + smaller supporting tiles), rotation (+-0.5 to 2deg), and edge treatment.
- No stock hero pattern (big headline + two pills + abstract blob). Keep the existing folder-and-clip hero.
- No filler copy ("seamlessly", "elevate", "unlock", "passionate"); copy states a fact: a number, a brand, a task I did.
- No decorative emoji, no sparkle icons, no pill-chip soup; chips only when they filter or label real data.
- No uniform spacing everywhere; use a 4/8 scale but let the hero and tile unit breathe differently.
- Every flourish is tied to a paper object and has a function (grouping, emphasis, state).
- Playful behaviour is kept: custom cursor, folder expansion, clip/tab details, slight tilts. These are brand, not decoration to strip.

## Reviewer-impact gate (per mockup)
Does a time-poor hiring reviewer see within 5s: (a) scale numbers, (b) real brands, (c) what Tarra personally did, (d) a playable video? If not, redesign.

## Per-item criteria map
F1/F2 hero: rules 1,4,5,10. F3-F5 slots: 4,6, empty-safe. F6 logos: 1,3,4 (uniform paper card, fixed box, object-fit contain, no blend-mode). F7-F9 tile unit: 3,4,5,7. F10 blurb: 6 and the stamp/annotation idea. F11-F14 nav: 2,9. F16 contrast: table above. B1 modal: 1,2,3,7,8.
