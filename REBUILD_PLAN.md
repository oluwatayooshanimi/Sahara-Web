# Sahara Group public site rebuild plan

## Scope and source boundary

This rebuild is based only on pages and text visible on the public WordPress preview at:

`https://babajidehassan-hgilp-studio.wp.build/`

No WordPress backend, theme source, private media library, plugins, or proprietary implementation details were used.

## Public-site audit

### Visible page inventory

| Public route | Visible purpose | Rebuild decision |
| --- | --- | --- |
| `/` | Brand overview, operations, history, foundation, newsroom, staff stories, reports | Keep the editorial flow, replace unfinished hero and test excerpts |
| `/about/` | Company overview, culture, values, mission, history | Rebuild with polished draft copy and a shorter, clearer structure |
| `/operations/` | Upstream, midstream, downstream, power, infrastructure | Keep the five-part model, remove repeated placeholder metrics and unrelated copied copy |
| `/insights/` | News listing | Rename the public-facing label to Newsroom and keep `/newsroom` as the new route |
| `/contact/` | Global contact details and location tabs | Rebuild as a focused contact page with clearly marked verification items in data |
| `/sustainability/` | Sustainability, ethics, inclusion, policies, FAQs | Not required for the first release; preserve as a future extension |

### Visible content issues

- The homepage hero contains test slides: “Thrid Slider”, “Second Slide”, and placeholder subtitles.
- News excerpts repeat test copy and one article title is “One Blog to test”.
- The Operations page repeats placeholder `0BPD` metrics and includes unrelated copied corporate copy.
- The About page repeats “Core Practices” content and includes unverified statistics.
- The Contact page repeats the same Lagos office record several times.
- The preview banner and unfinished navigation obscure the public experience.

## Rebuild approach

### Technical foundation

- Next.js App Router
- TypeScript
- Tailwind CSS
- Static, deployment-friendly routes
- Central content data file for factual review
- Reusable layout and editorial components

### Visual direction

Preserve the visible professional energy-sector tone while implementing an original interface:

- deep mineral green and graphite surfaces
- warm ivory backgrounds
- restrained orange accent inspired by energy and infrastructure
- large editorial type, structured grids, and clear spacing
- abstract CSS-based visual surfaces rather than copied WordPress assets

### Content handling

- Keep publicly visible, credible facts where useful.
- Replace test copy with professional draft language.
- Add `TODO` markers in `data/site.ts` for facts that need owner verification before launch.
- Do not expose unfinished placeholder text in rendered pages.

## Delivery checklist

- [x] Public content audit
- [x] Rebuild plan
- [x] Shared site shell and responsive navigation
- [x] Homepage
- [x] About
- [x] Operations
- [x] Newsroom
- [x] Contact
- [x] SEO metadata and 404
- [x] README setup and deployment guide
- [x] Production build verification
- [x] Desktop and mobile browser verification
