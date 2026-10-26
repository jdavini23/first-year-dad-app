# TODOS — First Year Dad

## Ship blockers (audited 2026-09-28, from reading the code)

Found by reading the code; blocker 1 and the `/symptoms` 404 confirmed against the running dev server. `tsc --noEmit` and `eslint` were clean. Not yet click-tested in a browser.

**Project lives at `~/projects/first-year-dad`, not the Desktop.** Desktop is iCloud-synced, macOS evicted ~27k files (incl. most of `node_modules`), and `next dev` hung on `ETIMEDOUT` reads for 12 minutes. Keep the project off iCloud folders.

### Hard blockers (a dad can't finish the loop)
1. ~~**Signed-out visitors can't log a milestone.**~~ **FIXED 2026-09-28.** `middleware.ts` now leaves `/milestones/new` public; `/milestones/[id]/*` stays protected. Verified: signed-out, pick a chip, tap save, sign-in sheet appears. Follow-up: the form input is lost after sign-in/signup (see rough edges).
2. ~~**Dead links.**~~ **FIXED 2026-09-28.** Added `/guide` (public: this week + collapsible list of weeks with content) and `/profile` (baby, born, age, account, sign out). Removed the `/symptoms` quick action until that page exists (Sprint 3). `/guide` is public so signed-out preview users don't bounce. Signed-out routes verified; signed-in rendering of both pages is NOT yet click-tested (needs a real account).
3. **Milestones can't be viewed after saving.** The home strip is hardcoded to "no milestones yet". The share card is only reachable right after save. Need a milestones list, and the home strip should show recent ones.
4. **Week content covers 4 of 52 weeks** (1, 4, 8, 14). Every other week shows "content coming soon". Plan: weeks 1-16 first.
5. **Baby photos are publicly readable.** `milestones/new` uses `getPublicUrl`. See Sprint 2 "Storage security", pull it forward.
6. **No schema in the repo.** Tables, RLS and the `milestone_limit_reached` trigger exist only in the Supabase dashboard. Export to `supabase/schema.sql` before creating a production project.

### Verify (couldn't check without running it or seeing the dashboard)
- Email signup: if "confirm email" is on in Supabase, `signUp` returns no session and `/onboarding` bounces back to `/`.
- `babies` has no unique constraint on `user_id`? A double-tap on onboarding would insert two rows, and `.single()` on home would then fail.
- `NEXT_PUBLIC_SUPABASE_URL` and the OAuth redirect URL for production.
- Own `firstyeardad.app`? The share card watermark advertises it.

### Rough edges
- A signed-out dad's milestone (chip, note, photo) is lost when he signs in or up from the sheet. Stash it in `localStorage` like `fyd_baby_preview` and restore after onboarding.
- Photo upload failure is silent: the milestone saves without the photo and the dad is never told.
- `/auth/callback` ignores `exchangeCodeForSession` errors and lands on `/home` either way.
- Fake paywall says "tap to get notified" and "pro coming soon" in `alert()`s, but captures nothing.
- Home hero shows "week N" twice (eyebrow and h1). DESIGN.md wants "week 14 with Owen."
- Share card export uses generic italic sans-serif, not Instrument Serif (DESIGN.md).
- `middleware.ts` uncommitted change (removed `/home` from protected paths) is intentional for the signed-out preview. Commit it.

## Sprint 2 (after Phase 1 + 2 are shipped and validated)

### TODO: Storage security
**What:** Set up Supabase Storage with a private bucket, signed URLs, Storage-level RLS, and milestone delete cleanup.
**Why:** Baby photos are the most sensitive data in the app. A public bucket means every photo is accessible via a direct URL with no auth. Storage RLS ensures users can only read/write their own photos.
**Pros:** Prevents data exposure before opening to other dads. Signed URLs expire (1hr), so leaked URLs don't stay live.
**Cons:** Signed URLs require a round-trip to generate on each photo load. Small latency cost.
**Context:** The current plan uses Supabase Storage for milestone photos but doesn't specify bucket privacy. For solo testing this is fine. Before adding more users, this must be set up. Also add a storage delete when a milestone is deleted (orphaned objects waste storage).
**How to apply:**
1. Create a private bucket `milestone-photos` in Supabase dashboard
2. Add Storage RLS policy: `user_id = auth.uid()` on reads/writes (path prefix: `{user_id}/`)
3. Generate signed URLs on the server (or Supabase edge function) for reads
4. When milestone delete is added: call `supabase.storage.from('milestone-photos').remove([path])`
**Depends on:** Milestone delete UI (see TODO below)

---

### TODO: Milestone edit / delete lifecycle
**What:** Add edit (name, note, milestone_date) and delete (with Supabase Storage cleanup) for milestone entries.
**Why:** Dads will log the wrong milestone, misspell a name, or want to remove a photo. Without edit/delete, every mistake is permanent. This is a basic expectation users have from any log/diary product.
**Pros:** Prevents frustration for early users. Opens the door to "fix and reshare" flows.
**Cons:** Delete is harder than it looks — Supabase Storage objects need to be cleaned up separately from the DB row. Forgetting this creates orphaned photos (storage cost + privacy issue).
**Context:** The v1 plan only covers milestone CREATE. Edit and delete are explicitly deferred but needed before opening to more than a handful of trusted testers. The `milestone_date` field is already mutable in the schema.
**How to apply:**
1. Add edit form for milestone (inline or modal): name + note + date
2. Add delete with confirmation dialog
3. On delete: `supabase.storage.from('milestone-photos').remove([photo_url_path])` before `DELETE FROM milestones WHERE id = ...`
**Depends on:** Storage security TODO above (need private bucket + cleanup before this is safe)

---

## Sprint 3 (after growth loop is validated)

### TODO: 2am mode / "say this to your partner"
**What:** Quick-access mode for 3am crisis moments — one-handed tap targets, "say this to your partner" scripts, fast "is this normal?" triage.
**Why:** Codex identified this as the genuinely novel layer that turns the app from content into identity + action. The prior design (Dad's First Step Tools) had a Scenario Coach that did this. First Year Dad could incorporate a lighter version.
**Context:** Defer until the core loop (home screen + milestone cards) is validated. This is sprint 3 at earliest.
**Depends on:** Symptom checker content (minimum 20-30 entries before the triage feature is useful)

---

### TODO: Stripe billing
**What:** Wire the existing fake paywall to real Stripe subscriptions (monthly $4.99 / annual $34.99).
**Why:** The DB trigger already enforces the cap server-side. The upgrade sheet already shows. Adding Stripe is the last step to real monetization.
**Context:** Defer until at least one non-family-member dad hits the paywall and expresses genuine intent to pay. That's the signal that the product has real demand.
**Depends on:** Real users, the DB trigger (already in place), Stripe account setup

---

### TODO: Push notifications
**What:** Weekly age-matched push notifications via PWA (requires Home Screen install on iOS).
**Why:** Core retention engine — "week 15 just started. here's what's coming." — drives weekly re-engagement.
**Context:** iOS web push requires Home Screen install (iOS 16.4+). Android Chrome works as PWA. Not worth building until the core loop is validated and you have repeat users.
**Depends on:** PWA manifest + service worker, Supabase Edge Functions or server cron job
