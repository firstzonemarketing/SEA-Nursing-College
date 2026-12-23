# SEA College of Nursing Website

Responsive React and Vite website using SEA College of Nursing's official information and locally stored college media.

## Run locally

```sh
npm ci
npm run dev
```

## Build

```sh
npm run build
```

## Standalone HTML preview

```sh
npm run preview:html
```

This creates `SEA-Nursing-College-Preview.html`, a self-contained HTML export with the site's local media embedded.

## GitHub Pages

Pushing to `main` builds the site and deploys the production output to GitHub Pages.

## Website routes and content

The app keeps its React/Vite structure and includes the core pages plus programme detail routes, trustee/principal information, individual laboratory pages, clinical facilities, library, auditorium, hostel, placements, results, SNA/NSS, alumni, NIRF, downloads, feedback, FAQ, Help Desk and Support. The footer links to the additional information pages.

Information that SEA has not published or that needs current management confirmation is labelled in the interface. No fees, current intake, admission dates, additional qualifications, current placement percentages or hospital partners have been invented.

Enquiry, application-preview and feedback forms validate in the browser and show a local acknowledgement. They do not send or store personal data because no college backend is connected. The official application and feedback links remain available where found.

The standalone preview and showcase HTML files are generated together:

```sh
npm run preview:html
```
