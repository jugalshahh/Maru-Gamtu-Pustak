# Maru Gamtu Pustak — website

Website for **“મારું ગમતું પુસ્તક” (Maru Gamtu Pustak) – Children's Book Talk**, a monthly programme of
Vidhyabharati Foundation, Ahmedabad. Plain HTML, CSS and JavaScript — no build step, no database.

## Run it on localhost

Pick any one:

| You have | Do this |
|---|---|
| Windows + Python | Double-click `start-windows.bat` |
| Mac / Linux + Python | Run `./start-mac-linux.sh` |
| Node.js | Run `npm start` |
| VS Code | Install "Live Server", right-click `index.html` → *Open with Live Server* |

Then open **http://localhost:8000**. (Opening `index.html` directly also works, but a local server is closer to how the live site behaves.)

An internet connection is needed for fonts, the Google Form, the map and YouTube videos.

## Pages

| File | Page |
|---|---|
| `index.html` | Home — what the event is, next-session countdown, how it works, highlights |
| `about.html` | About the programme, objectives, what a session looks like |
| `rules.html` | All 11 rules (English + original Gujarati), logistics, upcoming & past sessions |
| `experiences.html` | Every student talk with photo, gist and takeaway; bookshelf; guest talks |
| `participate.html` | Eligibility check, form fields, embedded Google Form, downloads for schools |
| `contact.html` | Phone, WhatsApp, email, map, FAQ |

## Updating content (no coding needed)

* **New video / new speaker** → open `assets/js/data.js`, copy one block inside `talks: [...]`, change the
  YouTube `id`, names, book, gist and lesson. Put a 16:9 photo at `assets/img/talks/<id>.jpg`
  (or a YouTube thumbnail: `https://i.ytimg.com/vi/<id>/maxresdefault.jpg`).
* **Phone, email, form link, venue** → `site: {...}` at the top of `assets/js/data.js`.
* **Gujarati wording** → `assets/js/i18n.js`. English wording is in the HTML files.
* **Session dates** are calculated automatically (first Sunday of each month, 10:00 a.m. IST).
  Add past sessions to the "Past sessions" list in `rules.html`.

## Deploying (free options)

* **Netlify** — drag the whole folder onto https://app.netlify.com/drop
* **GitHub Pages** — push to a repo → Settings → Pages → deploy from `main` branch
* **Vercel** — `npx vercel` inside the folder

After deploying, replace `https://example.org` in `sitemap.xml` with the real address.
`404.html` is picked up automatically by Netlify and GitHub Pages.
