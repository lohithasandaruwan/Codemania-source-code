# DESIGN.md: reference analysis

Based on desktop screenshots taken 24 Dec 2026. Colours were sampled from the images; fonts, sizes and animations are estimates.

## Visual identity
Dark, futuristic "AI" look: black backgrounds, blue-to-cyan gradients, soft glows, faint grids and rounded cards.

## Colours
| Token | Value (approx.) | Used for |
|---|---|---|
| bg | #000000 | Page background |
| bg-navy | #02080F | Sponsors, contact areas |
| surface | #09090B | Cards |
| blue | #2C82FF | Gradient start |
| cyan | #51EBFC | Gradient end, dates, badges |
| button-blue | #165EFC | "Partner with us" |
| text | #FFFFFF | Headings |
| muted | grey (match by eye) | Body text |

## Typography
- Sans-serif that looks like Segoe UI. Headings are very heavy with tight letter spacing.
- Italic serif accent (similar to Georgia) in numbered section headings: "AI Stack.", "Challenge."
- Small spaced monospace labels: "03 / WORKSHOP SERIES".

## Page order
1. Floating pill navbar: logo, Timeline, Workshops, Rewards, Sponsors, Contact button
2. Hero: owl eyes, two-line headline, text, Register and Delegate Guide, grid floor
3. Three highlights and organiser line
4. "Six editions" tracker, I to VII
5. Four statistics card: 03, 25+, 200+, 600+
6. "Ready to Go Agentic?" timeline, 6 steps alternating left and right
7. Rewards: prize pool card with "?" tiles
8. "Push the Boundaries" text and "Code. Compete. Conquer."
9. Workshops (03): three cards
10. Merchandise (04): T-shirt, "Coming soon"
11. Sponsors (05): two rows of logos, radar "partners coming soon"
12. Partner card: Plan, Code, Test, Ship
13. FAQ (06)
14. Contact (07): four team cards
15. Footer: logo, links, call-to-action card, copyright, Back to top

## Layout
- Content is centred. Hero navbar and timeline are about 1024px wide in the screenshots; numbered sections about 1240px. Screen scaling can make CSS values smaller.
- Large vertical space between sections.

## Reusable components
Navbar, Button (white, outline, gradient, blue), SectionHeading, Card, Tag pill, NumberBadge, TimelineItem, TeamCard, SponsorTile, Footer.

## Motion
| Effect | Evidence |
|---|---|
| Plan/Code/Test/Ship highlight moves | Seen changing between screenshots |
| Timeline audio bars move | Seen changing |
| Sponsor rows scroll | Likely: tiles fade at the edges |
| Radar sweeps | Likely |
| Timeline line fills on scroll | Likely: step 6 is dim before it is reached |
| Owl eyes, hover effects | Unknown |

## Still needed
- Phone view, including the menu
- FAQ section
- Timeline step 3 and the bottom of the prize card
- /contact page, and where Register and Delegate Guide lead
- Screen recording or description of the animations

## For our version
- Use our own name, logo, owl artwork and sponsor names.
- Use made-up team names, phone numbers and emails; the originals belong to real people.
