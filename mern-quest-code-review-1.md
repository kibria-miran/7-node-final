# MERN Quest — Code Review

## Key Improvement Areas

---

## 🔴 Critical / Security

### 1. `vm` Sandbox in `run.js` Is Not Truly Safe
Node's `vm.runInNewContext` doesn't provide real isolation. Even with the `BLOCKED` regex, attackers can escape the sandbox via prototype chains. Consider using a real subprocess (`child_process.fork` with a time-limited worker) or a hosted sandboxed executor like **Piston API** instead.

### 2. `setTimeout`/`setInterval` Exposed in Sandbox
Users can schedule arbitrary callbacks that outlive the 3-second timeout and keep firing on the server. Remove these from the sandbox entirely.

### 3. Predictable User IDs
User IDs are generated as `'user_' + Date.now()` — easy to enumerate. Use `crypto.randomUUID()` instead.

### 4. No Input Sanitization on `heroClass` / `name`
A user could inject values like `"__proto__"` as a class name. Add a whitelist check against the `CLASSES` array on the server side.

---

## 🟡 Architecture / Correctness

### 5. `cachedChapters` Never Invalidates
`dataManager.js` caches all chapters in memory on first load and never refreshes. If lesson files change at runtime (e.g. after a script run), the server must be restarted to pick them up. Add a simple TTL or a cache-bust endpoint.

### 6. `xpInFlight` Is a Global Flag — Not Per-User
In `app.js`, a single `xpInFlight` boolean means if *any* XP request is in flight, all XP requests for *all* sections are silently dropped. This should be scoped per-section or debounced differently.

### 7. Duplicate `keydown` Listener
`document.addEventListener('keydown', ...)` appears **twice** in `app.js` (around lines 754 and 901) with slightly different logic. The first one fires twice for Enter. Merge them into one handler.

### 8. Locked Cards Clickable in Dashboard
`renderDashboard` attaches `onclick="openChapter(...)"` to locked cards without a guard. Only `renderSidebar` checks `ch.isLocked`. A user can click locked dashboard cards and open them. Add the same lock check to the dashboard renderer.

---

## 🟢 Quality / Performance

### 9. No Debounce on `switchModule`
Rapidly clicking module buttons fires multiple `loadChapters()` calls simultaneously. Add a simple debounce or loading flag.

### 10. `ZONE_PALETTES` Is Identical for All 4 Zones
All four zones share the same green color array. Either differentiate them (e.g. blue for Express, purple for MongoDB, teal for React) or remove the per-zone indirection entirely.

### 11. Hardcoded Absolute Path in `scrape_modules.py`
`W3_BASE = '/home/kibria/my-working-projects/...'` will break for any other developer. Move it to an environment variable or a CLI argument.

### 12. `clearChapterCache()` Called on Every Page Load
The offline cache is cleared and re-fetched on every `DOMContentLoaded`, defeating the purpose of caching. Only clear it when the user explicitly refreshes or a content version changes.

### 13. No Error Boundary for `mq_user` JSON Parsing
```js
JSON.parse(localStorage.getItem('mq_user'))
```
If the stored value is corrupted, this throws and the entire app fails to load. Wrap it in a `try/catch` and clear the key on parse failure.

---

## 💡 Quick Wins

| Issue | Fix |
|---|---|
| `dev` script uses `npx serve`; `run.sh` uses `python3 -m http.server` | Pick one and be consistent |
| `setup.sh` references MongoDB migration but the server uses flat JSON files; `MONGO_URI` in `.env.example` is unused | Either wire up MongoDB or remove references to avoid confusion |
| `stop.sh` doesn't stop the frontend server | Add `pkill -f "python3 -m http.server"` |
