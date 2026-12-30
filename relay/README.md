# DU Campus Rooms

The Cloudflare Worker relays WebSocket messages between one match host and up to seven guests. The host browser runs gameplay and scoring. Keep it in the foreground. Room state ends when the host leaves. No player data is stored in a database.

Install with `npm ci` in this directory. Use `npx wrangler dev --local --port 8798` and run `npm test` from another terminal. Deploy with `npm run deploy` from the Cloudflare account that owns the Worker. Run the live smoke test with `ARENA_WS=wss://du-campus-rooms.du-arena-happy123455.workers.dev npm test`.

Each room uses one SQLite-backed Durable Object. Cloudflare chooses placement near the first request. The health endpoint reports the incoming edge only. Free usage limits apply. Room codes are invitations, not authenticated accounts. Share with trusted friends only.

The regular game uses du-campus-fast with automatic placement. Deploy it with `npx wrangler deploy -c wrangler.fast.jsonc`. Use `?rooms=4` for automatic routing. The optional `?rooms=3` route uses du-campus-rooms with Mumbai Worker placement. Its Durable Objects are placed separately. Room links preserve the choice of backend. Both services share one account's free usage limits.
