# TODOS — First Year Dad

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
