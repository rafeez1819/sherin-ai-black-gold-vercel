# Sherin AI — Black / Gold Vercel UI

A premium black-and-gold Next.js presentation layer based on the public Sherin AI site and the supplied Sherin logo.

## Included

- Black/gold responsive landing page
- Sherin logo in `public/sherin-logo.jpg`
- Architecture, capabilities and SHFS security sections
- Private `/investors` route using HTTP Basic Auth
- Vercel Web Analytics + Speed Insights
- Vercel Cron heartbeat every 6 hours
- `CRON_SECRET` protection for the heartbeat endpoint
- SEO/Open Graph metadata

## Deploy to Vercel

1. Push this folder to GitHub.
2. Import the repository into Vercel.
3. Add environment variables from `.env.example`.
4. Deploy.
5. Vercel will register the cron job from `vercel.json`.

Vercel supports up to 100 cron jobs per project as of January 2026. Keep the heartbeat as one of your operational jobs and add additional jobs only when they have a real purpose.

## Suggested next automations

- Daily public-system health check
- Automated changelog/build-status page
- Investor analytics dashboard using Vercel Web Analytics API
- Deployment notifications to Slack/Discord/email
- Cloudflare Worker webhook for edge events
- Scheduled content refresh from a verified content source

## Important content note

The technical specifications shown on the public Sherin site are presented here as Sherin's stated specifications/architecture, not as independently verified benchmark results.
