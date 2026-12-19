# Developing Drift

Started from Nova. Replace the gameplay, items, art and API rules; the accounts, friends, polls, announcements, settings and styling come from the platform.

- `npm install`, `npm start` to run, `npm test` to check.
- Set `firebase`-related values only in the platform's `assets/js/core/cloud.js`. Set this game's name, colours, copy and API address in `assets/js/game/config.js`.
- Deploy `api/game.js` as its own Vercel project with the shared project's `FIREBASE_SERVICE_ACCOUNT`, then put its URL in `apiUrl` in the config.
- Update the platform with `npm run platform`.