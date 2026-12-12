# FindWithLexRa — website code

A complete, standalone front-end reproduction of the public **FindWithLexRa** site
(`https://theamrkalsgroup.base44.app`), built as plain HTML, CSS and JavaScript with
no build step.

The original is a Base44 React application whose compiled bundle is served publicly but
whose source is not downloadable, so this repository reconstructs the site from its
rendered pages, design tokens, copy and public professional records. It is a faithful
front-end copy, not the original React project.

## Pages

| File | Route | Contents |
| --- | --- | --- |
| `INDEX.HTML` | `/` | Hero + AI search, featured professionals, categories, how it works, trust score, share |
| `discover.html` | `/discover` | Search, category/availability/sort/distance filters, multi-select enquiry |
| `professional/ankur.html` | `/professional/ankur` | Full profile: overview, portfolio, reviews, services, trust sidebar |
| `professional/drvivek-chaudhary.html` | `/professional/drvivek-chaudhary` | Same profile template, second professional |
| `pricing.html` | `/pricing` | Free / Professional / Elite plans |
| `login.html` | `/login` | Sign-in form |
| `register.html` | `/register` | Sign-up form |
| `forgot-password.html` | `/forgot-password` | Reset link form |
| `create-profile.html` | `/create-profile` | Three-step professional profile wizard |
| `submit-review.html` | `/submit-review` | Review form with star rating |

## Structure

```
INDEX.HTML                 home page (uppercase name is what the preview server serves as index)
*.html                     the remaining pages
professional/*.html        profile shells — content is rendered from the slug
assets/css/styles.css      design system (dark emerald + gold, glass surfaces, serif display)
assets/js/data.js          site copy, categories, the two public professional records
assets/js/app.js           header/footer, icons, cards, enquiry modal, share, toasts, reveals
assets/js/home.js          hero search + featured/category rendering
assets/js/discover.js      filters, selection and enquiry flow
assets/js/profile.js       profile rendering and tabs
assets/js/forms.js         auth, pricing, profile wizard and review form behaviour
assets/img/                logo, covers and avatars downloaded from the public site
```

Design tokens (`assets/css/styles.css`) match the original: background `#08110d`,
card `#0d1a14`, primary `#2e9d6b`, accent `#e3b34a`, Cormorant Garamond display type
and Inter body type, with the same glass, gradient and grain treatments.

## What works in this copy

- Keyword-based stand-in for the AI matcher: the hero/discover search restates the need,
  detects a category and urgency, and ranks the listed professionals with match reasons.
- Discover filters (category, availability, sort, distance), multi-select and the
  “Send enquiry” modal with validation and success state.
- Profile tabs, save toggle, share, WhatsApp share and map links.
- Create-profile wizard steps, tag inputs, bio drafting and image previews.
- Form validation on login, register, forgot-password, review and enquiry forms.

## What needs the original backend

Accounts, sessions, saved profiles, persisted enquiries, reviews, messaging, billing and
the real AI ranking run on the FindWithLexRa backend. In this static copy those actions
validate and explain that a backend is required instead of pretending to save.

## Running it

The Base44 preview serves this folder with nginx on port 3000 and uses `INDEX.HTML`
as the directory index, so no build or install step is needed. Any static file server
pointed at the repository root works the same way.
