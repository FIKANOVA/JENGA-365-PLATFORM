# Jenga365 public site

Astro and EmDash for the six public website routes. This app lives alongside the existing Jenga365 application. Run commands from this directory.

```sh
npm ci
npx emdash seed --validate
npm run typecheck
npm run build
npm run dev
```

The EmDash bootstrap uses the versioned seed under `seed/`. The preview Worker requires an isolated D1 database and R2 media bucket. Confirm account ownership and restrict editor setup before publishing the Worker. Keep secrets in the preview environment.

The enquiry page currently describes the four tracks and links to the official contact address. It does not collect personal information. Before enabling intake, add a separate private D1 binding, verify Turnstile and duplicate submission handling, and test staff permissions and delivery. Only add cleared photographs, partner marks or PDFs.
