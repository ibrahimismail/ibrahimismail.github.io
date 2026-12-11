---
name: Ibrahim Ismail
title: Senior Full-Stack Engineer
contact:
  - Beirut, Lebanon
  - +961 3 689 039
  - ibrahimismailh@gmail.com
  - ibrahimismail.dev
  - linkedin.com/in/ibrahimismailh
---

Full-stack engineer with six years of shipping production software: backend services and APIs, and the web, browser-extension and desktop clients built on them. I've led a team, owned products from architecture to on-call, and work comfortably across languages and stacks. Most recently in security software at JumpCloud. Available immediately.

---

## Experience

### JumpCloud — Software Engineer · Lead, Password Manager Extension Team

Remote (Colorado, US) · Feb 2022 – May 2026

*Unified identity and device management platform (SSO, MFA, Zero Trust) securing Windows, macOS, Linux and mobile devices.*

- Led the Password Manager extension team through the full lifecycle (architecture, testing strategy, staged rollout and on-call) for a security product shipped to 4 browser stores. Hired, onboarded and mentored engineers.
- Designed the scope-evaluation engine behind admin portal authorization, and built custom roles on it end to end: API, database migrations, multi-role support, and a metadata-driven UI so new permissions ship backend-only with zero frontend changes.
- Built an encrypted peer-to-peer channel between the extension and the desktop app, including key generation, exchange and rotation with hybrid symmetric/asymmetric encryption.
- Re-architected the extension for Manifest V3, replacing the persistent background script with a service worker and a new message-passing layer, and extended it to Safari with a native Swift IPC bridge.
- Scaled the vault 10× (5,000 → 50,000 items) with caching, lazy loading and list virtualization; rebuilt peer sync to raise throughput and remove memory leaks.
- Cut build times 8× (4 min → 30 s) by replacing Gulp with Webpack; moved CI/CD to GitHub Actions and ran feature-flagged releases with DataDog monitoring, rollbacks and root-cause analysis.
- Built JumpCloud Go, a browser extension for biometric, passwordless sign-in to the User Portal.
- Migrated the extension UI from React to Vue on a new design system without pausing releases; shipped admin portal features as independently deployed micro-frontends.
- Introduced AI-assisted development across the team (Cursor, Copilot, agent skills, MCP servers).

### MYKI — Software Engineer

Beirut, Lebanon · Sep 2021 – Feb 2022

*Password management company serving businesses and MSPs; acquired by JumpCloud.*

- Led development of the flagship password manager extension: cross-browser stability, key releases and credential autofill.

### Neo Mena Technologies — Software Engineer

Beirut, Lebanon · Dec 2020 – Sep 2021

*Fintech company building wealth management and investment apps.*

- Built responsive React views from UX designs, and took a standalone project to production alone, adding localization, dark mode and unit tests.

---

## Skills

- **Languages:** TypeScript, JavaScript, Go, Node.js, Python, Java, Swift
- **Backend:** gRPC & Protocol Buffers, GraphQL, REST, microservices, PostgreSQL, MySQL, MongoDB
- **Frontend & platform:** Vue, React, Next.js, browser extensions (Manifest V3), Electron, micro-frontends, Tailwind, SASS
- **Security:** authorization systems, applied cryptography (key exchange & rotation, hybrid encryption), passwordless auth
- **Delivery:** GitHub Actions, CircleCI, Docker, ArgoCD, Kargo, Webpack, LaunchDarkly, DataDog

---

## Education

**MSc & BSc, Computer Engineering** — Lebanese International University, Beirut · 2016 – 2021 · GPA 3.85 (MSc), 4.0 (BSc)
