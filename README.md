# VLS Law Academy Civil Judge landing page

Run `npm ci` and `npm run dev` with Node.js 22 or newer. Open [localhost:3000](http://localhost:3000).

Run `npm run lint`, `npm run typecheck` and `npm run build` to validate the project. Use `npm start` to preview the production build.

Page copy lives in `src/content/civil-judge.ts`. Photos, brand artwork and fonts are served locally. Remove the `TrainingGallery` import and element in `src/app/page.tsx` to disable the gallery.

The enquiry form sends validated Civil Judge leads to `POST /api/leads`. The route forwards them to the configured Google Apps Script using the server-only `GOOGLE_SCRIPT_URL` and `GOOGLE_SCRIPT_SECRET` variables. Set both in the target environment before deploying. Keep local values in the ignored `.env.local` file. To test without writing to the sheet, override both variables in the server process with a local mock endpoint and a dummy token.

The API logs the upstream HTTP statuses and a fixed outcome code. It omits credentials, response bodies and applicant details. Only a newly accepted lead with a valid receipt opens `/thank-you` via a short-lived confirmation cookie. Duplicates and failures stay on the enquiry form.

Set the canonical URL and absolute Open Graph image URL once a production domain has been assigned. The sharing photo is `/images/gallery/classroom-7.webp`.
