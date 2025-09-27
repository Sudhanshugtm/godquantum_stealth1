
# references.md

## 1) Standards & Guidelines
- **Accessibility:** WCAG 2.2 AA; WAI‑ARIA Authoring Practices.  
- **Performance:** Core Web Vitals (LCP, INP, CLS), HTTP/2+, image compression, font subsetting.  
- **Security:** OWASP ASVS (web), secure headers (CSP, HSTS, Referrer‑Policy, X‑Content‑Type‑Options), rate‑limiting forms.  
- **Privacy:** Consent transparency, minimal PII storage, regional compliance readiness.  
- **SEO:** HTML semantics, Open Graph/Twitter cards, JSON‑LD (Organization, Product).  

## 2) UX/Content Inspirations (for tone/structure only)
- Deep‑tech sites that balance credibility with restraint; hero clarity; clear IA; strong developer sections.  
- Academy/consortium pages for national missions; sober voice, programmatic framing.  
- Design systems: minimalist, grid‑first layouts; micro‑interactions used sparingly.  

## 3) Engineering Playbook (implementation refs)
- **Next.js** routing/metadata; file‑based routes; Edge functions.  
- **Tailwind** tokens (typography scale, spacing, radii).  
- **Framer Motion** for subtle entrance transitions with `prefers-reduced-motion` safety.  
- **Serverless forms** (Next.js Route Handlers) with anti‑abuse: honeypot field + token.  
- **Analytics**: Plausible (or similar privacy‑friendly); event goals for Waitlist.  

## 4) Content/Brand Ops
- **CMS‑less** in stealth: Markdown/JSON slices in repo.  
- **Localization‑ready** later: i18n JSON, starting with en‑IN → en‑US.  
- **Doc hygiene:** linters (ESLint), type‑safety (TS), GitHub Actions for build/links/a11y checks.  

## 5) URLs inspired from
- https://www.quantum-machines.co/ >> the color palette, overall look and feel, particularly the large footnote area below down at the end of page for including industry wide use cases showcasing tons of info in limited area.
- https://konghq.com/ > things to refer particular , with kong/without kong tab, the circle image -- taking this as templae reference we can build Quantum ecosystem with Unified Godquantum OS in centre Quantum communication, devices, network, internet, SDKs, library covered under one.
- https://smallest.ai/ > the AI stack, i thought of showing quantum layers and OS using this approach.

> Note: All external links, vendor docs, and academic references relevant to quantum computing/IP should live in private Notion/DocSend under NDA rather than on the public site.

---