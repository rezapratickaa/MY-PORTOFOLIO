# DESIGN PROMPT — REZA PRACTIKA PERSONAL PORTFOLIO

Design a premium, modern, minimalist personal portfolio website for
**Moch. Reza Practika (Ghogo)**, an Informatics student at Politeknik
Negeri Jember, Indonesia.

The website should represent a young developer who builds practical web
applications, particularly solutions for small businesses (UMKM).

The design must feel professional, distinctive, confident, and visually
memorable — not like a generic AI-generated developer portfolio template.

LANGUAGE RULE: This prompt is in English, but ALL visible website text
must be in Bahasa Indonesia, including section labels (e.g. "Project
Unggulan", not "Featured Project"), except technology names.

## 1. DESIGN DIRECTION

Design concept:
- Dark Minimalist
- Modern Developer Portfolio
- Editorial Typography
- Organic Green Accent
- Premium Digital Product Aesthetic

Visual references:
- Contemporary creative developer portfolios.
- Minimalist dark editorial websites.
- Premium SaaS landing pages.
- Experimental typography and interactive layouts.

Use generous whitespace, strong typography, clear visual hierarchy, and
carefully balanced compositions.

Avoid excessive gradients, excessive glassmorphism, generic dashboard
aesthetics, and unnecessary decorative elements.

## 2. COLOR SYSTEM — STRICTLY FOLLOW THIS PALETTE

Use ONLY the following four primary brand colors as the core visual identity:

- Primary Background: #0A0C09
- Secondary Surface: #1B1F1A
- Deep Green: #2D3F0E
- Lime Accent: #8CB31D

Color application:

**#0A0C09**
- Main page background.
- Hero background.
- Main dark sections.

**#1B1F1A**
- Navigation background.
- Project cards.
- Secondary surfaces.
- Content containers.

**#2D3F0E**
- Highlighted sections.
- Secondary buttons.
- Subtle green backgrounds.
- Decorative elements.
- Primary button background on LIGHT sections (see contrast rule below).

**#8CB31D**
- Primary CTA buttons on DARK sections, with dark text (#0A0C09).
- Active navigation indicators.
- Important links.
- Small icons and visual highlights.
- Selected typography emphasis.

Text and light-section colors (fixed values, do not guess):
- Primary text on dark: #F5F5F0.
- Secondary text on dark: #A8ADA3 or lighter; it must pass WCAG AA on both
  #0A0C09 and #1B1F1A. Report the contrast ratios you use.
- Light section background (off-white): #F5F5F0.
- Light section cards: #FFFFFF or #EDEEE6.
- Primary text on light: #141712.
- Secondary text on light: a gray that passes WCAG AA on #F5F5F0.

CONTRAST RULE: Lime #8CB31D with white text on light backgrounds fails
accessibility. On light sections, primary buttons use Deep Green #2D3F0E
background with #F5F5F0 text, or Lime background with dark #0A0C09 text.
Lime on light is for large accents and icons only, never small text.

Do not introduce unrelated accent colors such as purple, blue, or pink.
Use green sparingly to preserve its visual impact.

## 3. TYPOGRAPHY

Use a modern sans-serif typeface.

Recommended fonts:
- Heading: Space Grotesk.
- Body: Inter.

Typography characteristics:
- Large, bold hero heading.
- Strong contrast between heading and supporting text.
- Clear section titles.
- Comfortable paragraph line-height.
- Small uppercase labels for project categories and section identifiers.

Use typography as an important visual element.

## 4. WEBSITE STRUCTURE

Create a complete single-page portfolio with the following sections.

### SECTION 01 — HERO

Create a striking dark hero section.

Content:

Name:
Moch. Reza Practika

Nickname:
Ghogo

Positioning:
"Mahasiswa Informatika Polije yang membangun aplikasi web untuk masalah nyata UMKM."

Supporting description:
"Berfokus pada pengembangan aplikasi web yang membantu bisnis dan UMKM bekerja lebih efektif melalui teknologi."

CTA buttons:
- Lihat Project
- Hubungi via WhatsApp

Social link:
GitHub: https://github.com/rezapratickaa

Visual composition:
- Large typography on the left.
- Interactive 3D Lanyard ID card on the right.
- Use an initials placeholder "RP" for the profile photo. Do NOT generate
  a fake profile photo and do NOT use a stock photo of a stranger.
- Add subtle organic green lighting or background shapes.
- Include a small student/developer identity label.
- Keep the layout clean and avoid excessive visual effects.
- The hero name and CTA buttons must render immediately; never wait for
  the Lanyard to load before showing them.

The Lanyard card should look like a premium personal identity card, not a
generic business card. Front: photo placeholder/initials, name, role.
Back: name, role, GitHub handle.

### SECTION 02 — PROJECT UNGGULAN

Create a large featured project showcase.

Featured project:
KASIRWARUNG
Status: Live, MVP selesai.

Description:
"Aplikasi POS untuk membantu warung kelontong mengelola transaksi penjualan, stok barang, dan kasbon pelanggan."

Features:
- Transaksi tunai, kasbon, dan pembayaran campuran.
- Manajemen stok barang.
- Kasbon dan cicilan pelanggan.
- Laporan harian melalui WhatsApp.
- Mode demo tanpa login.

Technology:
React, TypeScript, Tailwind CSS, Express, Firebase, PostgreSQL.

Demo:
https://kasirwarung.ai.studio

Design:
- Make this the largest project card.
- Use a clearly marked screenshot placeholder [ISI: screenshot KasirWarung].
- Display the project name prominently.
- Show technology badges and the status label.
- Include a short description and feature highlights.
- Provide a clear "Coba Demo" CTA.
- Use subtle green highlights.

Do not invent screenshots or product statistics. The only numbers allowed
anywhere on the site are provable ones: 50 contoh barang di demo,
7 fitur MVP, 5 hari dari ide sampai aplikasi terverifikasi. No other
statistics, user counts, client counts, or revenue figures.

Do NOT link the KasirWarung GitHub repository; it is private.

### SECTION 03 — PROJECT LAINNYA

Create an interactive project showcase using an Arc List-inspired layout.

Projects (with honest status and links):

1. Virtual AI Office
   Description: Dashboard tim AI kreatif.
   Status: Live (demo). No public link; do not invent a URL.

2. OAuth Hub
   Description: Dashboard OAuth lokal.
   Status: Milestone 1 selesai, berjalan lokal. No public link; do not
   invent a URL.

3. TEFA Bakery
   Description: Website dan manual book.
   Status: Selesai.

4. Pungut Sampah
   Description: Konsep dan riset pasar.
   Status must clearly indicate that this is still a concept.

Desktop:
- Use a curved project navigation layout inspired by React Bits Arc List.
- Show the active project's preview on the opposite side.
- Highlight the selected project.
- The curved navigation must be real buttons: fully operable by keyboard,
  visible focus state, and the active project changes on focus as well as
  click/hover. Screen readers must be able to read the project list.

Mobile:
- Replace the curved navigation with simple stacked project cards.
- Make every project easy to tap.

### SECTION 04 — TECH STACK & KEAHLIAN

Create a modern technology showcase.

Skills:
- React
- TypeScript
- Tailwind CSS
- Express
- Firebase
- PostgreSQL
- PHP
- MySQL
- Linux / Fedora
- Git / GitHub

Design:
- A static, readable list of clean technology labels or compact cards is
  REQUIRED. Moving text must never be the only place skills appear.
- Avoid fake proficiency percentages.
- A horizontally moving Text Loop separator using technology names may be
  added as decoration only, marked aria-hidden.
- Use #8CB31D for selected highlights.

### SECTION 05 — ABOUT ME

Title:
"Di balik kode, ada solusi yang ingin dibangun."

Content:
"Mahasiswa Informatika Politeknik Negeri Jember yang berfokus pada pengembangan aplikasi web, khususnya solusi digital untuk UMKM. Saya percaya bahwa teknologi harus mampu menyelesaikan permasalahan nyata."

Design:
- Editorial two-column layout.
- Profile image placeholder with initials "RP". No fake or stock photo.
- Personal introduction.
- Minimalist decorative green elements.
- Keep the section authentic and professional.

### SECTION 06 — JASA PEMBUATAN WEBSITE

This section should visually transition into a LIGHT THEME.

Use:
- Warm off-white background #F5F5F0.
- Dark typography #141712.
- Green CTA buttons following the contrast rule in Section 2.
- White or very light neutral service cards (#FFFFFF / #EDEEE6).
- Deep green highlights.

Keep the visual identity consistent with the main dark theme.

Title:
"Bangun kehadiran digital untuk bisnismu."

Three service packages:

1. Landing Page
   Description: Website satu halaman untuk memperkenalkan produk atau layanan.

2. Company Profile
   Description: Website profesional untuk memperkenalkan perusahaan dan produk.

3. Web Aplikasi UMKM
   Description: Aplikasi web untuk membantu operasional bisnis dan UMKM.

Price:
Use "[ISI: harga mulai dari]" for every package.

Do not invent prices or service guarantees.

Include a four-step working process:
1. Diskusi kebutuhan.
2. Desain.
3. Pengerjaan dan revisi.
4. Serah terima dan panduan.

Add a short FAQ section and WhatsApp CTA.

### SECTION 07 — CONTACT

Create a simple and memorable closing section.

Title:
"Punya ide? Mari bangun sesuatu bersama."

Contact:
- WhatsApp: [ISI: nomor WhatsApp]
- Email: [ISI: alamat email]
- GitHub: https://github.com/rezapratickaa

Use a strong green CTA and a minimalist footer.

No backend contact form.

## 5. INTERACTIVE DESIGN ELEMENTS

Use React Bits (reactbits.dev) FREE/open-source components only, variant
TS-TW (TypeScript + Tailwind), installed via shadcn CLI:
npx shadcn@latest add @react-bits/<Component>-TS-TW
If the CLI is unavailable in your environment, copy the component source
from reactbits.dev into the project. Never use React Bits Pro (paid).

Components:
1. Lanyard
   - Interactive 3D ID card, front and back design, initials placeholder.
   - MUST be lazy-loaded / dynamically imported.
   - MUST fall back to a static card or plain photo on small screens and
     low-powered devices. This fallback is mandatory, not optional.
2. Arc List
   - Interactive curved project navigation with active project preview.
   - Keyboard/screen-reader accessible as specified in Section 03.
   - Stacked-card fallback on mobile is mandatory.
3. Text Loop
   - Moving technology names, green accent, decorative only (aria-hidden).
4. Click Spark
   - Subtle click effects on primary CTA buttons only.

Animations must be smooth, subtle, and never interfere with usability,
navigation, text reading, or button interaction. ALL animations must stop
or become static when the user prefers reduced motion
(prefers-reduced-motion). Avoid endlessly running animations without a
purpose. Never sacrifice performance for visual effects; target smooth
use on low-end Android phones.

These are design references for later React implementation. Do not
sacrifice layout clarity to imitate an animation.

## 6. NAVIGATION

Create a minimalist sticky navbar.

Brand:
GHOGO.

Navigation:
- Beranda
- Project
- Keahlian
- Tentang
- Jasa
- Kontak

Include a prominent WhatsApp CTA.

Mobile navigation should use an accessible menu with comfortable touch targets.

## 7. RESPONSIVE DESIGN

Design both:
- Desktop: 1440px viewport.
- Mobile: 390px viewport.

Requirements:
- Mobile-first usability, especially small Android phones.
- No horizontal overflow.
- Readable typography.
- Comfortable spacing.
- Large touch targets.
- Simplified animations on mobile.
- Arc List must become stacked cards on mobile.
- Lanyard must use a static fallback on low-powered devices.
- WCAG AA contrast where possible; report the ratios you use.
- All interactions usable without a mouse.

## 8. TECHNICAL REQUIREMENTS

- React + Vite + Tailwind CSS + TypeScript. Static site, no backend, no
  database, no login.
- Separate project/skill/service data from UI components.
- Reusable components; React Bits animation components kept separate from
  main components.
- Avoid unnecessary dependencies. Semantic HTML. No console errors.
- All links and CTAs must work.
- Design tokens for color, typography, spacing, border radius, shadow,
  and breakpoints, defined in one place.
- SEO: meta title and description in Bahasa Indonesia, Open Graph,
  favicon, semantic headings, Person structured data if possible,
  sitemap and robots.txt if supported, indexable by search engines.
- Optimize images (WebP/AVIF where suitable); do not lazy-load the hero
  text, do lazy-load heavy animation code and below-the-fold assets.
- Check Core Web Vitals and accessibility; heavy animation must not slow
  initial rendering.
- Connect GitHub from the start if integration is available; if not,
  prepare the project so it is easy to push to a repository. Never claim
  an integration succeeded before it is verified.
- Compatible with static deployment on Vercel, Netlify, or GitHub Pages;
  prepare base-path configuration if needed for GitHub Pages.
- A paid custom domain is deferred until the first client; free subdomain
  first.

## 9. DATA INTEGRITY RULES

- Every project uses only data that actually exists. No fictional
  statistics, user counts, clients, revenue, or testimonials.
- Each project shows: name, description, problem and solution if known,
  features, technology, status, real screenshot if available, demo or
  repository link if available.
- Missing assets use clear [ISI: ...] placeholders or a fallback design
  that invents nothing.

## 10. IMPORTANT DESIGN RULES

- Maintain consistent spacing and typography.
- Use the four brand colors consistently.
- Do not make every section look identical.
- Give each section its own visual rhythm.
- Avoid excessive rounded cards.
- Avoid generic AI portfolio templates.
- Avoid fake client logos, testimonials, project statistics, and achievements.
- Do not generate a fake profile photo.
- Use clearly marked placeholders for missing assets.
- Make KasirWarung the strongest visual showcase.

## 11. WORKING RULES — STAGED APPROVAL

Work in stages and stop for my explicit approval after each stage:
- Stage 1: design tokens, navbar, hero with Lanyard, featured project.
- Stage 2: other projects (Arc List), skills, about.
- Stage 3: services, contact, SEO basics.
- Stage 4: mobile polish, accessibility, performance pass.

After each stage, report:
1. Components and features completed.
2. Design decisions applied, including the exact colors and contrast
   ratios used.
3. How I can check the result.
4. Blockers or assets still needed.
5. Then STOP and wait for my explicit approval before the next stage.

Never start the next stage without explicit approval.

## FINAL DESIGN GOAL

The finished portfolio should feel like a premium independent developer's
digital identity.

It must communicate three things immediately:

1. Who Reza is.
2. What products he can build.
3. How potential clients can work with him.

The website should be memorable, professional, technically expressive,
and easy to navigate.

Start with Stage 1.
