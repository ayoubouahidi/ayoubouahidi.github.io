# Ayoub OUAHIDI · Engineering portfolio

A bilingual recruiter-facing portfolio for Ayoub’s full-stack, mobile, AI and systems work. The home page is statically rendered with Next.js App Router and TypeScript. React handles local interactions. CSS and a procedural wireframe terrain provide the visual identity without a WebGL runtime, remote font requests or an animation library.

## Install and run

Use Node.js 22.15 or later in the 22.x series and npm. Run these commands from the project directory.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For the optimized static export, run `npm run build` followed by `npm start -- --listen tcp://127.0.0.1:3217`. This serves the files in `out/` directly.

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

## Deploy on GitHub Pages

1. Open account Settings → Pages and verify `ayoubouahidi.me` with the TXT record GitHub supplies. Keep the record after verification.
2. Open repository Settings → Pages. Choose **GitHub Actions** under Build and deployment. Confirm the custom domain is **ayoubouahidi.me**. This setting binds the domain for an Actions deployment.
3. At the DNS provider, check the four apex A records: 185.199.108.153, 185.199.109.153, 185.199.110.153 and 185.199.111.153. Point the www CNAME directly to `ayoubouahidi.github.io`. In PowerShell use `Resolve-DnsName ayoubouahidi.me -Type A` and `Resolve-DnsName www.ayoubouahidi.me -Type CNAME`.
4. Enable **Enforce HTTPS** in the repository Pages settings once GitHub provisions the certificate. DNS propagation can take up to 24 hours.
5. Push to main or manually run the deployment workflow on main. The build installs locked dependencies, exports the app, tests it in Chromium and uploads only the static output. A separate job publishes the tested artifact. The workflow uses built-in job permissions.
6. Check the Actions run, visit https://ayoubouahidi.me, download the résumé and open a project. Verify that HTTP redirects to HTTPS and www redirects to the apex.

See the [GitHub custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) and [domain verification instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages).


