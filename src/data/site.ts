// Everything about you lives here. The pages read from this file.

export const site = {
  name: 'Nizam Ahamad',
  role: 'Full-stack developer',
  location: 'Ghaziabad',
  timezone: 'Asia/Kolkata',
  email: 'Tonizamahamad@gmail.com',
  available: true,
  intro: 'I build full-stack web applications from the database to the last pixel. Final-year computer science student, and the developer behind CloudGuard, a secure cloud storage platform that is live in production.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/nizam-ahamad' },
  ],
  marquee: ['Full-stack development', 'React', 'Node.js', 'Python', 'WebRTC', 'Cloud storage', 'Security'],
}

export interface Project {
  slug: string
  title: string
  client: string
  category: string
  year: string
  cover: string
  detail?: string
  tint: string
  summary: string
  role: string[]
  deliverables: string[]
  link?: string
  demo?: string
  body: string[]
  size: 'large' | 'small'
}

export const projects: Project[] = [
  {
    slug: 'cloudguard',
    title: 'CloudGuard',
    client: 'Personal project',
    category: 'Full-stack platform',
    year: '2026',
    cover: '/images/cloudguard-live.png',
    detail: '/images/cloudguard-detail.png',
    tint: '#dde4f2',
    summary: 'A privacy-first cloud file vault that sends uploads straight to object storage and scans every file for malware before it is kept.',
    role: ['Product design', 'Front-end', 'Back-end', 'AI service', 'Deployment'],
    deliverables: ['React 19 SPA', 'Express API', 'FastAPI malware classifier', 'Backblaze B2 and Cloudflare edge'],
    link: 'https://github.com/nizam-ahamad/CloudGuard',
    demo: 'https://cloudguard.site',
    body: [
      'Cloud storage usually trusts you the moment you sign in. CloudGuard does not. Every upload is hashed and analysed before it reaches the bucket, and anything that looks malicious is purged before it can use up a byte of the user\'s quota.',
      'The platform is three services. A React 19 front end handles drag-and-drop uploads, folder trees and in-browser previews. An Express gateway owns sessions, metadata and presigned URLs, so files stream directly from the browser to Backblaze B2 and downloads are served through a Cloudflare Worker edge proxy. A Python and FastAPI service does the static analysis, extracting features from Windows executables and scoring them with a random forest trained on the PE format.',
      'Getting the details right took the longest. HEIC photos are decoded off the main thread with WASM, Word documents render in memory, PDFs get real thumbnails, and video starts on its first frame. Auth is hardened with HttpOnly cookies, Google OAuth, TOTP two-factor and Turnstile, and storage plans run from 5 GB to 200 GB with prorated upgrades, webhook fulfilment and sequential invoices through Cashfree.',
    ],
    size: 'large',
  },
  {
    slug: 'relayless',
    title: 'RelayLess',
    client: 'Personal project',
    category: 'Real-time web app',
    year: '2026',
    cover: '/images/relayless-live.png',
    tint: '#dbe6ef',
    summary: 'Direct browser-to-browser file sharing where the server never touches a single byte of your file.',
    role: ['Front-end', 'WebRTC', 'Signaling'],
    deliverables: ['React PWA', 'WebRTC data channels', 'Socket.IO signaling', 'Render deployment'],
    link: 'https://github.com/nizam-ahamad/RelayLess',
    demo: 'https://relayless-p2p.onrender.com/',
    body: [
      'Most file-sharing tools upload your file to a server and hand you a link. RelayLess opens a direct WebRTC connection between two browsers instead, so the bytes go from one device to the other and nowhere else.',
      'The server is a pairing broker: it hands out rotating six-character PINs, relays SDP and ICE candidates over Socket.IO, and keeps short-lived session metadata. There is no upload endpoint, which is the whole point.',
      'Pairing works by PIN or QR code, and both devices have to confirm the same two-digit code before a connection is opened. Large files are sliced into 64 KiB chunks: the sender stops reading when the data channel has 8 MiB queued and resumes on bufferedamountlow, while the receiver writes each chunk straight to disk through the File System Access API instead of assembling a giant blob in memory.',
    ],
    size: 'large',
  },
  {
    slug: 'copypaste',
    title: 'CopyPaste',
    client: 'Open-source fork',
    category: 'Backend rework and PWA',
    year: '2026',
    cover: '/images/copypaste-live.png',
    detail: '/images/copypaste-detail.png',
    tint: '#e6e0d4',
    summary: 'Rebuilding a PHP and MongoDB sharing app as a standalone Node service, then making it installable and offline-capable.',
    role: ['Back-end', 'Refactor', 'PWA'],
    deliverables: ['Node/Express server', 'Socket.IO realtime', 'Offline service worker', 'Installable web app'],
    link: 'https://github.com/nizam-ahamad/copypaste',
    demo: 'https://copypaste-app.onrender.com',
    body: [
      'CopyPaste moves text, passwords and files between devices without an account. The original runs on PHP and MongoDB; this fork strips both out and rebuilds the backend as a standalone Node and Express application.',
      'Socket.IO carries the pairing and transfer events, so two devices can find each other with a short code and exchange content in the browser. The interface is the original design by The Social Code Foundation and is left untouched; the server, configuration and setup were rewritten to run with a single command.',
      'On top of that I added a full PWA layer: a service worker, manifest, offline support and install prompts, so the site behaves like an app on a phone home screen.',
    ],
    size: 'small',
  },
  {
    slug: 'distributed-cache',
    title: 'Distributed Cache',
    client: 'Personal project',
    category: 'ASP.NET Core API',
    year: '2025',
    cover: '/images/distributed-cache.jpg',
    tint: '#dfe1d8',
    summary: 'A small ASP.NET Core API built to compare caching strategies behind one interface.',
    role: ['Back-end', 'C#', 'Caching'],
    deliverables: ['ASP.NET Core Web API', 'SQL Server distributed cache', 'File-backed cache service', 'Repository layer'],
    link: 'https://github.com/nizam-ahamad/DistributedCacheSQLServer',
    body: [
      'The project started as a question: what actually changes when you move a cache out of process? I built a small Web API around a user repository and put two implementations behind the same cache-service interface.',
      'One uses SQL Server as a distributed cache, with a table script and the provider configured at startup; the other keeps entries in a file-backed service. Swapping between them is a single line in Program.cs.',
      'It is deliberately small, but it made the trade-offs concrete: serialization cost, invalidation, what happens when the cache and the database disagree, and how much complexity a distributed cache adds for a given workload.',
    ],
    size: 'small',
  },
]

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)

export const services = [
  {
    title: 'Full-stack web apps',
    body: 'React front ends wired to real APIs: uploads, dashboards, previews and every loading and error state in between. Built to be handed over, not just demoed.',
  },
  {
    title: 'APIs and backends',
    body: 'Node and Express services with the unglamorous parts done properly: validation, request limits, error handling, data models and clean routes.',
  },
  {
    title: 'Cloud and storage',
    body: 'S3-compatible object storage, MongoDB, file pipelines and the deployment glue that keeps them running under real files and real traffic.',
  },
  {
    title: 'Applied AI',
    body: 'Small, focused Python services: FastAPI, scikit-learn and the integration work that puts a model behind a usable interface instead of a notebook.',
  },
]

export const experience = [
  { period: '2026 to now', title: 'CloudGuard', detail: 'A secure cloud storage platform with automated malware analysis' },
  { period: '2026', title: 'RelayLess', detail: 'Browser-to-browser file transfer over WebRTC, with a signaling-only server' },
  { period: '2026', title: 'CopyPaste', detail: 'Node and PWA rebuild of an open-source device-to-device sharing app' },
  { period: '2025', title: 'Distributed Cache', detail: 'ASP.NET Core API comparing SQL Server and file-backed caching' },
]
