/**
 * Selected work: five claims, each with the one number that proves it. Server work first.
 * `metric` is the big figure; `metricLabel` says what it measures.
 */
export interface WorkItem {
  title: string;
  body: string;
  stack: string;
  metric: string;
  metricLabel: string;
}

export const WORK_CONTEXT = "JumpCloud · 2022 — 2026";

export const WORK: WorkItem[] = [
  {
    title:
      "Designed the authorization engine behind the JumpCloud admin portal",
    body: "The scope-evaluation engine that decides who can do what, including dependencies between scopes. Built custom roles on top of it end to end: API, migrations and UI, with admins holding multiple roles.",
    stack: "Go · gRPC · PostgreSQL",
    metric: "Every",
    metricLabel: "admin access decision",
  },
  {
    title:
      "Built an encrypted channel between the Password Manager's extension and desktop app",
    body: "Peer-to-peer, with key generation, exchange and rotation, using combined symmetric and asymmetric encryption.",
    stack: "Applied cryptography · TypeScript · Swift",
    metric: "E2E",
    metricLabel: "with key rotation",
  },
  {
    title: "Scaled the password vault tenfold",
    body: "Caching, lazy loading and list virtualization, plus a rebuilt peer-sync layer that removed memory leaks.",
    stack: "Performance · Manifest V3",
    metric: "10×",
    metricLabel: "5,000 → 50,000 items",
  },
  {
    title: "Rebuilt the delivery pipeline",
    body: "Gulp to Webpack, CircleCI to GitHub Actions, feature-flagged rollouts, DataDog, and owning rollbacks and root-cause analysis.",
    stack: "CI/CD · LaunchDarkly · DataDog",
    metric: "8×",
    metricLabel: "faster builds · 4 min → 30 sec",
  },
  {
    title: "Led the Password Manager extension team",
    body: "Owned the full lifecycle, from architecture to on-call, including the Manifest V3 re-architecture and a native Safari bridge. Hired and mentored engineers.",
    stack: "Leadership · Electron · Swift",
    metric: "4",
    metricLabel: "browser stores",
  },
];

export const STRENGTHS = [
  {
    title: "System design",
    body: "Authorization engines and typed contracts that other teams build on.",
  },
  {
    title: "Ownership",
    body: "Led a team through a security product's full lifecycle, from architecture to on-call. Hired and mentored engineers.",
  },
  {
    title: "Range",
    body: "From Go services to a Swift bridge. I can follow a bug through every layer.",
  },
];

export const EXPERIENCE = [
  {
    when: "2022 — 2026",
    name: "JumpCloud",
    role: "Software Engineer · Lead, Password Manager extension team",
  },
  {
    when: "2021 — 2022",
    name: "MYKI",
    role: "Software Engineer · acquired by JumpCloud",
  },
  {
    when: "2020 — 2021",
    name: "Neo Mena Technologies",
    role: "Software Engineer · fintech",
  },
  {
    when: "Education",
    name: "MSc & BSc, Computer Engineering",
    role: "Lebanese International University",
  },
];
