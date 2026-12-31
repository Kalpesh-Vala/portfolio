# Kalpesh Vala’s portfolio

A Next.js App Router portfolio for professional experience, selected engineering projects, credentials and a downloadable résumé.

## Local development

```sh
npm ci
npm run dev
npm run lint
npm run build
```

The development server runs at `http://localhost:3000`. Use `npm start` after building to preview the production output.

## Update content

- `src/data/portfolio.js` contains the profile, experience, skills, education and credentials.
- `src/data/projects.js` contains the project archive. Set `featured` to show a project on the homepage, and add `sections` to generate its detail route.
- `src/app/globals.css` defines the layout and theme tokens.
- `public/resume.pdf` is the public PDF served by both the résumé page and the direct download.

The contact section always provides a direct email link. To enable the optional contact form, configure the server-only `EMAIL_USER` and `EMAIL_PASS` Gmail SMTP credentials before building and in the runtime environment. Rebuild after changing whether credentials are configured.

[MIT License](LICENSE)
