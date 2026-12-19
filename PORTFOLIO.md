# Ayoub OUAHIDI · Engineering portfolio

A bilingual recruiter-facing portfolio for Ayoub’s full-stack, mobile, AI and systems work. The home page is statically rendered with Next.js App Router and TypeScript. React handles local interactions. CSS and a procedural wireframe terrain provide the visual identity without a WebGL runtime, remote font requests or an animation library.

## Install and run

Use Node.js 22.15 or later in the 22.x series and npm. Run these commands from the project directory.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For the optimized build, run `npm run build` followed by `npm start`. To reproduce the local preview, use `npm start -- -H 127.0.0.1 -p 3217`.

## Content and architecture

- `app/data.ts` contains the bilingual project inventory, verified skills and dated education and work history. Arrays of localized strings are ordered English then French.
- `app/page.tsx` renders the hero, project filters, case-study dialogs, technical skills, journey, GitHub summary and contact link. Language and theme preferences persist in local storage.
- `app/trace.tsx` implements interactive three-stage walkthroughs. Project previews are schematic illustrations. The project rail advances automatically and supports swipe, arrow and pause controls.
- `app/terrain.tsx` draws a decorative wireframe height field. Pointer motion is optional. Reduced-motion preferences disable transforms and animation.
- `app/github.json` stores the dated public repository count and distinct primary language classifications from GitHub’s repositories endpoint. To refresh, paginate the account’s public repositories, count them, deduplicate non-null language fields and update the snapshot date. Visitors do not call GitHub or need credentials.
- `public/Ayoub-OUAHIDI-CV.pdf` is an exact copy of the supplied original French résumé.
- The contact link opens the visitor’s mail application with the résumé address. No server or email credentials are needed.

## Project evidence

| Project | Implementation evidence |
| --- | --- |
| [Campus Hub](https://github.com/ayoubouahidi/campus_hub) | README, accounts permissions and dashboard modules. Four-person team, Product Owner and identity backend attribution from the résumé. |
| [Inception](https://github.com/ayoubouahidi/inception) | README, Compose service definitions, custom images, bridge and persistent volumes. |
| [ft_irc](https://github.com/ayoubouahidi/ft_irc) | Networking server, buffered epoll workflow, parsing and channel command handlers. |
| FHAMNI | FSBM final project. Offline recognition on Android. |
| Vigour | Freelance Vue.js frontend for Hamza Breezy. |

The supplied French résumé is the source for FCES, Vigour, FHAMNI, educational qualifications and dates. No certification, public deployment or individual ownership of an entire team project was established. The portfolio links directly to the selected repositories. FHAMNI and Vigour are documented in the résumé.

## Verification

Start the production server on port 3217. Run `npx playwright install chromium` then `node verify.mjs`. Set `CHROME_PATH` to use an existing Chromium executable and `TEST_URL` to check another local port. The script checks mobile, tablet and desktop overflow, filtering, dialogs, keyboard dismissal, walkthrough controls, language and theme persistence, PDF response and automated accessibility checks. Automated checks cover only part of accessibility.

## Deploy on Vercel

After authorizing publication, import this directory as a Next.js project. Select the directory containing package.json as the root, use Node 22.x, the default Next.js preset, npm ci and npm run build. No environment variables are required. Check the preview deployment, résumé download and mail link before assigning a production domain.


