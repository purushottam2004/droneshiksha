# web — DroneShiksha Technologies

Corporate website, training enquiry and e-commerce storefront for **DroneShiksha Technologies**.

**Status: development mode only.** Placeholders, demo checkout, and draft copy are expected. Full documentation will be updated once the site is productionized.

This is the deployable frontend app (`frontend/apps/web`).

## Run

From `frontend/`:

```bash
pnpm install
pnpm --filter web run dev
```

App runs on **http://127.0.0.1:5173**.

## Scripts

```bash
pnpm --filter web run lint
pnpm --filter web run type-check
pnpm --filter web run build
```

## Notes

- Contact phone, WhatsApp, email and addresses are placeholders until business inputs are confirmed.
- Online checkout uses a demo payment flow until a live gateway (e.g. Razorpay) is configured.
- Product pricing and course fees marked “on request” where final figures are pending.
