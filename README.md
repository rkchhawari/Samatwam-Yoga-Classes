# Samatwam Yoga Classes

A responsive, build-free website for Samatwam Yoga Classes. It uses plain HTML, CSS and JavaScript and can be hosted on GitHub Pages.

## Run locally

Open `index.html` in a browser, or start a local server from this directory:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Site editor

Open **Site editor** in the footer to change the homepage, contact details, class programmes, age groups, schedule, pricing labels, testimonials and gallery. Uploaded images are resized and saved in this browser. Use **Export site data** to back up the editor content and **Import site data** to restore it.

**Important:** this editor stores changes in the current browser's local storage only. It is not a secure, shared CMS: edits do not update the published site for other visitors, and another device/browser will not see them. Uploaded photos and registration enquiries are not sent to a server. Class enquiries are prepared in WhatsApp and must be sent by the visitor. A hosted CMS/backend is needed for shared publishing, staff logins, and centrally managed enquiries.

Add the provided logo and RK Chhawari's photo using the editor. No substitute instructor image is included. Add a WhatsApp number, email, location, Google Maps embed URL and social links in the editor as needed. The WhatsApp number and greeting provided by the owner are prefilled.

## Publish on GitHub Pages

In the repository settings, open **Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`, then save. GitHub Pages will provide the site URL. A custom domain can be configured from the same Pages settings. Add a Google Analytics tag or verification metadata only when you have the relevant property identifiers.

The site has responsive layouts, English/Hindi navigation labels, basic SEO metadata, accessible form labels, browser-side form validation, and no third-party runtime dependencies. It uses system font fallbacks and works without external assets.
