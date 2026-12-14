# Luxury Wedding Website Template

A reusable React + Vite wedding website starter. Update one configuration file for each couple.

## 1. Install and run
Install Node.js, then in this folder run:

```bash
npm install
npm run dev
```

Open the local address shown by Vite.

## 2. Customize for each couple
Edit `src/config.js`:
- `bride`, `groom`
- `dateLabel` and `dateISO` (use `YYYY-MM-DDTHH:mm:ss`)
- `location`, `mapUrl`, `rsvpEmail`
- `coverImage`, `coupleImage`, and the `gallery` image URLs
- `events` (add, remove, or rename functions)
- `story`
- `musicUrl` (optional public MP3 URL)

The website automatically updates the names, countdown, events, map and RSVP email content.

## 3. RSVP behaviour
The RSVP form opens the visitor's email application with the form details addressed to `rsvpEmail`. For automatic online collection, connect a form service or backend before publishing.

## 4. Build and deploy
```bash
npm run build
```
Deploy the project folder to Vercel, or connect its Git repository. Vercel will detect Vite automatically.

## Notes
- Replace sample photography with client-approved images and ensure you have permission to use them.
- The included Unsplash photos are demo images.
- Add a real venue map link and a public, licensed music file if required.
