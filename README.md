# Felipe Gonzalez — Portfolio

A Next.js portfolio for Felipe Gonzalez, featuring selected work, individual project pages, experience, capabilities, and a contact form.

## Prerequisites

- Node.js `>=22.13.0`

## Development

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and set `RESEND_API_KEY` to enable the contact form. The optional `NEXT_PUBLIC_GTM_ID` enables Google Tag Manager. No analytics script loads when that variable is unset.

## Project structure

- `data/portfolio.ts`: project content, case studies, and site copy
- `app/page.tsx`: homepage and featured project selection
- `app/projects/[slug]/page.tsx`: statically generated project pages
- `components/portfolio/`: portfolio sections, navigation, gallery, and contact form
- `app/globals.css`: color tokens and global styles
- `public/static/images/`: project and profile images

## Commands

- `npm run dev`: start local development
- `npm run build`: create and validate the production build
- `npm run start`: serve the production build locally
- `npm run lint`: run the code quality checks
