# Sahara Group website rebuild

A clean, original Next.js rebuild based only on the publicly visible Sahara Group WordPress preview.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Static content in `data/site.ts`

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm start
```

## Content review

Search for `TODO` in `data/site.ts` before launch. These markers identify factual details that need business-owner confirmation, such as office details, reports, operating metrics, portfolio specifics, and press-release wording.

The contact form currently provides a frontend success state. Connect it to the chosen CRM, email service, or server action before production launch.

## Deploy

### Vercel

1. Push the project to a Git repository.
2. Import it in Vercel.
3. Use the default Next.js build settings.
4. Deploy.

### Netlify

1. Push the project to a Git repository.
2. Create a new Netlify site from the repository.
3. Use `npm run build` as the build command.
4. Deploy with Netlify's Next.js support enabled.

