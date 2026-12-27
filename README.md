# Athlify Sports

[Visit the live website](https://athlify-sports.leftcart256.chatgpt.site/)

Athlify Sports organises badminton tournaments for companies, schools, colleges and clubs. The website helps prospective hosts compare event formats, understand how a tournament runs and contact the organisers.

![A badminton player preparing to smash under stadium lights](images/athlify-smash.webp)

## What visitors can do

- Browse six services, including open championships, corporate leagues and officiating.
- Follow the planning process from the first conversation to the awards presentation.
- Explore the gallery using a keyboard, touch gestures or on-screen controls.
- Choose a service to prefill the enquiry form, then review and send the message in WhatsApp or email.

## Run locally

The site uses HTML, CSS and vanilla JavaScript. No package installation or build step is required. From the repository root, run the following command with Python 3 installed.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000/). Serving the site over HTTP lets the browser load the external SVG icons.

## Project structure

| File or folder | Purpose |
| --- | --- |
| `index.html` | Page content, service cards, gallery and enquiry form |
| `style.css` | Responsive layout, typography and brand colours |
| `site.js` | Navigation, slides, service details, gallery and enquiry drafts |
| `athlify.svg`, `flag.svg` | Athlify Sports logo and browser icon |
| `images/` | Optimised WebP imagery |
| `fonts/`, `icons.svg` | Local fonts and SVG icons |

## Maintenance

Update contact details in both `index.html` and `site.js`. Keep the service names in the cards and enquiry options aligned. The site has no backend and stores no enquiry records. Visitors send messages through their own apps.

To host a copy, serve the repository root through a static web server. If the domain changes, update the social preview and organisation URLs in `index.html`.

## Assets

The Athlify Sports logo is supplied by the business. The sports imagery is AI-generated and illustrates tournament settings. Font licences are in `fonts/`, and icon credits are in [lucide-license.txt](lucide-license.txt).
