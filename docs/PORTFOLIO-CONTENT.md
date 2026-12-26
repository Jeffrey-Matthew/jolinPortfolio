# Portfolio content checklist

The experience page uses the titles, date ranges, and achievements already recorded in [work_experiences.json](../client/src/data/work_experiences.json). Case studies use the project descriptions and reported metrics in [projects.json](../client/src/data/projects.json). The new [case-study copy](../client/src/data/case-studies.json) groups those details by problem, role, and outcome.

## Details to confirm before publishing

- [VERIFY] Share the public LinkedIn and GitHub profile URLs. Add them to [profile.json](../client/src/data/profile.json).
- [VERIFY] Confirm work locations and any changes to the existing role titles or dates.
- [VERIFY] Confirm project date ranges. Add each as `dateRange` in the case-study file.
- [VERIFY] Confirm the city, state, and role types you want on the contact section.
- [VERIFY] Confirm the usage rights and identity for the headshot you want to publish.
- Add the resume as `client/public/resume.pdf`. The next build adds the download links to the hero and contact section.

Update the public origin in [site.json](../client/src/data/site.json) after configuring a custom domain in Vercel. The build uses that origin for canonical URLs, share tags, and the sitemap.
