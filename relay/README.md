# DU Campus Rooms

The Cloudflare Worker relays WebSocket messages between one match host and up to seven guests. The host browser runs gameplay and scoring. Keep it in the foreground. Room state ends when the host leaves. No player data is stored in a database.

Install with `npm ci` in this directory. Use `npx wrangler dev --local --port 8798` and run `npm test` from another terminal. Deploy with `npm run deploy` from the Cloudflare account that owns the Worker. Run the live smoke test with `ARENA_WS=wss://du-campus-rooms.du-arena-happy123455.workers.dev npm test`.

Each room uses one SQLite-backed Durable Object. Cloudflare chooses placement near the first request. The health endpoint reports the incoming edge only. Free usage limits apply. Room codes are invitations, not authenticated accounts. Share with trusted friends only.
