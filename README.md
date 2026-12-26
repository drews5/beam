# beamumn.org

The site for BEAM, the Business of Entertainment, Arts, and Music at the University of Minnesota. Static Astro site on Vercel. A push to `main` deploys it.

- **Add an event:** put the poster in `src/assets/events` and add an entry in `src/data/events.ts`.
- **Change the board:** edit `src/data/board.ts`.
- **Mailing list:** signups go to `/api/subscribe`, which Vercel forwards to the Cloudflare Worker `beam-api`. Addresses are stored in the D1 database `beam-mailing-list`. To read them, open Cloudflare, then Storage & Databases, D1, `beam-mailing-list`, and run `SELECT email, created_at FROM mailing_list`.

Run it locally with `npm install` and `npm run dev`. The signup form only works on the deployed site.
