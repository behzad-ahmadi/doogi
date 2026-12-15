# Doogi Word Garden
- The Persian and English landing, word archive, and publishing form are in the existing Next app. No database migration or production configuration change is needed for the redesign.
- The hero is an original Blender render, stored as a WebP. The renderer is available as `design/render-garden.py`. The hero is static; the game code in `src/components/doogi-game` is loaded only after Play.
- The game runs on a Canvas 2D perspective renderer with no external engine, textures, accounts, or network state. Tap to move or use arrows; Simple mode is a reduced-interaction alternative.
- Both publishing entry points share server-side session and input checks. Entries are still public when published. The form asks for a nickname instead of a legal name.
- Use an isolated PostgreSQL database for previews. Set `DATABASE_URL` (and `DIRECT_URL` if required by the deployment), `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, and the ordinary Google OAuth settings before testing sign-in. Never use live records or credentials for a design preview.
- Verify with `pnpm exec tsc --noEmit` and `pnpm build`, then open `/fa` and `/en` on mobile and desktop. The existing project retains the production deployment configuration.
