# First Year Dad — MVP Build Document

---

## 1. Product Overview

**Vision**
The first mobile web app built exclusively for dads navigating their baby's first year — not a helper tool, a dad tool.

**User Pain Point**
Every baby app on the market is built for moms or uses "parents" as a euphemism for the same thing. New dads are overwhelmed, underleveraged, and completely ignored by existing products. They want to show up but nothing was built with them in mind.

---

## 2. Finalized MVP Features

| # | Feature | What It Does | Why It's In |
|---|---------|--------------|-------------|
| 1 | Week-by-week survival guide | Practical, dad-coded advice matched to baby's exact age in weeks | Core value, reason to exist |
| 2 | Milestone tracker | Log baby firsts with photo, date, and note | Reason to download |
| 3 | Age-matched push notifications | Proactive weekly nudges tied to baby's exact week | Retention engine |
| 4 | Symptom checker | Plain-english "is this normal" quick reference | Trust builder, anxiety reducer |
| 5 | Shareable milestone cards | Auto-generated cards for social sharing | Organic growth engine |

---

## 3. Monetization Plan

### Free Plan — $0 forever

| Feature | Limit |
|---------|-------|
| Week-by-week guide | Current week only |
| Milestone tracker | Up to 10 milestones |
| Symptom checker | 5 lookups per month |
| Push notifications | Weekly age-matched nudge |
| Shareable cards | Watermarked |

### Pro Plan

| Feature | What You Get |
|---------|-------------|
| Week-by-week guide | Full 52-week library, browse ahead |
| Milestone tracker | Unlimited |
| Symptom checker | Unlimited |
| Push notifications | Weekly + milestone reminders |
| Shareable cards | Clean, no watermark |
| Memory vault | Early access to first year book export |

**Pricing**
- Monthly: $4.99/month
- Annual: $34.99/year (best value, ~40% off)

**Why It Works**
- $4.99 is a frictionless yes for something tied to your kid's first year
- Annual plan eliminates churn — once someone commits for the year, they stay
- Watermark on free cards turns every share into a free ad
- Upgrade prompts are contextual and emotional, never random or punitive
- At 1,000 users with 10% pro annual conversion: $3,499 ARR to start

---

## 4. User Journey

### Landing
1. Dad lands on the page — most likely from TikTok, a shared milestone card, or a Google search like "app for new dads"
2. Headline hits immediately: something like "built for dads. not helpers."
3. He sees three things fast: what the app does, who it's for, and a single CTA — "start free"
4. Social proof below the fold: milestone card examples, user count, short testimonial
5. No long scroll. No feature dump. One job: get him to click.

### Signup Flow
1. Clicks "start free" — simple signup screen
2. Signs in with Google (preferred) or email and password
3. Immediately prompted: "tell us about your baby" — name, date of birth, sex (optional)
4. App calculates baby's exact age in weeks in the background
5. No credit card. No plan selection yet.

### First-Time Onboarding
1. Lands on personalized home screen: "week 14 with [baby name]"
2. Three-screen walkthrough — one card each:
   - Here's your week 14 survival guide
   - Log your first milestone right now
   - We'll remind you every week
3. Immediately prompted to log one milestone — pre-filled with a joke suggestion to break the ice
4. Push notification permission request: "want your week 15 update automatically?"
5. Onboarding ends on the home screen — not a paywall

### Daily Usage (Morning)
1. Opens app, sees home screen anchored to baby's current week
2. Quick glance at "this week" card
3. Logs a milestone if something happened overnight
4. Checks symptom checker if something feels off
5. Out in under two minutes

### Midday Usage
1. Push notification: "did [baby name] do anything new today?"
2. Logs a milestone with a photo
3. Generates a shareable card, posts to Instagram or texts family
4. Free users see the watermark — passive acquisition loop begins

### End of Day Usage
1. Quieter moment after baby is down
2. Reads the weekly guide fully
3. Tries to browse ahead, hits the pro lock
4. Upgrade prompt appears — soft, contextual, not a hard wall

### Weekly Usage
1. Monday push: "week 15 just started. here's what's coming."
2. Opens app, sees new week card
3. Reviews last week's milestone log
4. This weekly rhythm is the core retention loop

### Upgrade Moments

| Trigger | Prompt |
|---------|--------|
| Tries to browse ahead | "unlock the full 52-week library" |
| Hits 10 milestone cap | "you're on a roll — go unlimited" |
| Hits 5 symptom lookups | "upgrade for unlimited lookups" |
| Exports card with watermark | "remove the watermark, keep it clean" |
| Reaches week 8 in app | "you've been showing up — make it official" |

---

## 5. Screen List (20 Screens)

### Pre-Auth (4 screens)

**Screen 1 — Landing Page**
- Purpose: Convert visitors into signups
- Shows: Headline, value prop, CTA buttons, milestone card examples, pricing teaser, minimal footer
- Actions: Click "start free", click "see how it works", click pricing teaser

**Screen 2 — Signup**
- Purpose: Get the dad in with zero friction
- Shows: App name, tagline, Google signup button, email/password fields, link to login
- Actions: Sign up with Google, sign up with email, navigate to login

**Screen 3 — Login**
- Purpose: Return users get back in fast
- Shows: Google sign-in, email/password fields, forgot password link, link to signup
- Actions: Sign in with Google, sign in with email, reset password, navigate to signup

**Screen 20 — Password Reset**
- Purpose: Standard account recovery
- Shows: Email field, send reset link button, confirmation message
- Actions: Enter email, request reset link, return to login

---

### Onboarding (3 screens)

**Screen 4 — Baby Setup**
- Purpose: Personalize the experience before anything else
- Shows: Single question per screen — name, date of birth, sex (optional). Progress dots at bottom.
- Actions: Enter baby's name, select date of birth, select sex or skip, advance/go back

**Screen 5 — Notification Permission**
- Purpose: Get push opt-in framed as a feature, not a request
- Shows: Baby name + current week calculated, "want your week [x+1] update automatically?", two buttons
- Actions: Grant permission, skip for now

**Screen 6 — First Milestone Prompt**
- Purpose: Get the dad to take one action immediately so the app feels alive
- Shows: Welcome message, prompt to log first milestone, joke pre-suggestion, photo upload, note field
- Actions: Log a milestone with or without photo, add optional note, skip

---

### Core Daily Flow (8 screens)

**Screen 7 — Home Screen (Dashboard)**
- Purpose: Daily hub — everything at a glance
- Shows: Baby name + age in weeks, "this week" card, quick action row (log / symptom / guide), recent milestones strip, bottom nav
- Actions: Tap week card, tap quick actions, tap recent milestones, navigate via bottom nav

**Screen 8 — Week-by-Week Guide (Current Week)**
- Purpose: Deliver the core weekly value
- Shows: Week number + plain language age, 3-5 practical tips, developmental insight, "what to watch for", locked week preview teaser
- Actions: Read content, tap locked preview (triggers pro prompt), share week card (pro)

**Screen 10 — Milestone Tracker (Log View)**
- Purpose: Show all logged milestones in one place
- Shows: Chronological milestone list with thumbnails, entry count ("8 of 10"), log new button, upgrade prompt banner near cap
- Actions: Scroll milestones, tap to view entry, tap log new, tap upgrade banner

**Screen 11 — Log New Milestone**
- Purpose: Capture a baby first quickly with low friction
- Shows: Milestone name field with common suggestions, custom name option, photo upload, date field, optional note, save button, shareable card toggle
- Actions: Select or type milestone, attach photo, adjust date, write note, save, toggle shareable card

**Screen 12 — Milestone Entry View**
- Purpose: View a logged milestone in full detail
- Shows: Full photo, milestone name + date, baby's age in weeks at time of log, note, shareable card preview, edit/delete options
- Actions: View details, tap shareable card, edit, delete (with confirmation)

**Screen 13 — Shareable Milestone Card**
- Purpose: Generate a card to post or send — the organic growth engine
- Shows: Styled card with photo, milestone name, baby's age, app name, watermark (free), export options
- Actions: Save to camera roll, share to other apps, tap "remove watermark" (triggers pro prompt)

**Screen 14 — Symptom Checker (Browse View)**
- Purpose: Let dads quickly look up whether something is normal
- Shows: Search bar, categorized list (sleep / feeding / skin / behavior / crying / development), lookup count for free users, upgrade banner near limit
- Actions: Search by typing, browse by category, tap item, tap upgrade banner

**Screen 15 — Symptom Checker (Detail View)**
- Purpose: Answer "should I panic" fast and clearly
- Shows: Symptom name, is-this-normal verdict (yes / sometimes / talk to your doctor), plain english explanation, "what to do", "when to call the doctor", disclaimer
- Actions: Read content, navigate back

---

### Upgrade Path (3 screens)

**Screen 9 — Browse Ahead (Pro Lock)**
- Purpose: Let pro users explore full 52-week library; trigger upgrades for free users
- Shows: Full 52-week list, current week highlighted, past weeks as completed, future weeks locked for free
- Actions: Pro: tap any week. Free: tap locked week (triggers upgrade). Jump to now button.

**Screen 16 — Pro Upgrade (Paywall Screen)**
- Purpose: Convert free users to pro at the moment of highest motivation
- Shows: Context-aware headline, three pro benefits listed simply, monthly + annual pricing cards, start pro button, "maybe later" link always visible
- Actions: Select monthly or annual, tap "start pro", tap "maybe later"

**Screen 17 — Payment Screen**
- Purpose: Complete the pro subscription purchase
- Shows: Selected plan summary, Apple Pay / Google Pay (primary), card details form, "your subscription starts today" line, terms link, complete purchase button
- Actions: Pay with Apple/Google Pay, enter card details, complete purchase, go back

---

### Account + System (2 screens)

**Screen 18 — Profile Screen**
- Purpose: Account management and settings in one place
- Shows: Baby name, photo, age in weeks, plan status, settings options, log out, app version
- Actions: Edit baby details, toggle notifications, manage/upgrade subscription, update credentials, log out

**Screen 19 — Empty States (3 versions)**
- Purpose: Guide the dad when there's nothing to show yet
- Shows: Milestone empty ("no milestones yet"), symptom search empty ("type what's happening"), guide first open (brief explanation)
- Actions: Tap prompt to take suggested action, navigate away via bottom nav

---

## 6. UI Flow Summary

```
LANDING PAGE
    |
    +---> SIGNUP -----> BABY SETUP --> NOTIFICATION PERMISSION --> FIRST MILESTONE PROMPT --> HOME
    |
    +---> LOGIN ------> HOME
              |
              +--> PASSWORD RESET

HOME
    |
    +---> WEEK GUIDE (current) --> BROWSE AHEAD [pro lock] --> PAYWALL --> PAYMENT --> PRO UNLOCKED
    |
    +---> MILESTONE TRACKER --> LOG NEW MILESTONE --> MILESTONE ENTRY --> SHAREABLE CARD --> [watermark = paywall]
    |                       --> [cap hit = paywall]
    |
    +---> SYMPTOM CHECKER (browse) --> SYMPTOM DETAIL
                                   --> [limit hit = paywall]
    |
    +---> PROFILE --> [manage plan = paywall]
```

---

## 7. Copy — All Key Screens

### Free Limit Reached: Milestone Cap

**Headline:** you've been showing up.

**Body:** you've logged 10 milestones with [baby name]. that's 10 moments you almost let slip by. go unlimited and keep the streak going.

**CTA:** unlock unlimited milestones

**Secondary:** maybe later

---

### Free Limit Reached: Symptom Checker

**Headline:** you've hit your monthly limit.

**Body:** free accounts get 5 symptom lookups per month. upgrade to pro and check anything, anytime — no second-guessing whether it's worth a lookup.

**CTA:** upgrade for unlimited lookups

**Secondary:** remind me next month

---

### Free Limit Reached: Browse Ahead

**Headline:** week [x] is locked.

**Body:** you're on week [current]. free accounts see the current week only. pro unlocks all 52 weeks so you can see what's coming — and actually feel ready for it.

**CTA:** unlock all 52 weeks

**Secondary:** i'll wait

---

### Free Limit Reached: Shareable Card Watermark

**Headline:** your card. your moment. no watermark.

**Body:** free cards include a small first year dad tag. upgrade to pro and every card you share is clean, personal, and all yours.

**CTA:** remove the watermark

**Secondary:** share with watermark

---

### Upgrade Modal

**Headline:** go pro. stay in it.

**Subheadline:** everything you need for year one — unlimited, uninterrupted.

**What you get:**
- all 52 weeks of the survival guide, unlocked
- unlimited milestones, no cap
- clean shareable cards, no watermark
- unlimited symptom lookups
- early access to the memory vault and first year book

**Pricing:**
- monthly: $4.99 / month
- annual: $34.99 / year — best value, save 40%

**Fine print:** cancel anytime. no questions asked.

**CTA:** start pro

**Secondary:** maybe later — always visible, never hidden

---

### Pricing Page

**Headline:** free to start. pro when you're ready.

**Subheadline:** no pressure. no tricks. just a better first year.

#### Free Plan — $0 forever

- this week's survival guide
- up to 10 milestones
- 5 symptom lookups per month
- weekly age-matched notification
- shareable cards with watermark

**CTA:** start free — no credit card

#### Pro Plan — $4.99/month or $34.99/year

- full 52-week guide library, browse ahead
- unlimited milestones
- unlimited symptom lookups
- weekly + milestone push notifications
- clean shareable cards, no watermark
- memory vault — first year book export

**CTA:** start pro

**Fine print:** billed monthly or annually. cancel anytime.

#### FAQ

**Can I switch plans?**
Yes. Upgrade, downgrade, or cancel anytime from your profile.

**Will I lose my milestones if I downgrade?**
No. Your milestone history is always yours. You just won't be able to add new ones past 10 on the free plan.

**Is this a subscription?**
Yes. Monthly renews each month. Annual renews each year. You control it from your account settings.

**What is the memory vault?**
A first year keepsake book built from everything you've logged. Available to pro members at the end of year one.

---

### Payment Success Screen

**Headline:** you're in, [first name].

**Subheadline:** pro is active. [baby name]'s whole first year just unlocked.

**Body:** every week. every milestone. every moment — all yours now. no limits.

**What just unlocked:**
- all 52 weeks of the survival guide
- unlimited milestones
- clean shareable cards
- memory vault access

**CTA:** let's go

**Footer note:** receipt sent to [email address]. manage your plan anytime in profile settings.

---

## 8. Tech Stack Recommendations

These recommendations are optimized for solo/AI-assisted building — fast to ship, low overhead.

| Layer | Recommendation | Why |
|-------|---------------|-----|
| Frontend | React + Tailwind CSS | Fast UI, great component ecosystem |
| Builder | Bolt.new or Lovable | AI-assisted, no hand-coding required |
| Backend | Supabase | Auth, database, storage — all in one |
| Notifications | Supabase Edge Functions + Expo Push or OneSignal | Simple weekly push setup |
| Payments | Stripe | Industry standard, easy subscription billing |
| Image storage | Supabase Storage | Milestone photos |
| Hosting | Vercel | One-click deploys, free tier |
| Analytics | PostHog (free tier) | Track upgrade moments and retention |

---

## 9. Build Order (Recommended)

Ship in this sequence to get to something usable as fast as possible.

### Phase 1 — Core Loop (Week 1-2)
1. Auth (Supabase — Google + email)
2. Baby setup onboarding
3. Home screen with week calculation
4. Hardcode week 1-4 guide content to test the loop
5. Basic milestone logger (no photo yet)

### Phase 2 — Full MVP (Week 3-4)
6. Photo upload on milestones (Supabase Storage)
7. Shareable card generator (Canvas API or html2canvas)
8. Symptom checker (start with 20-30 entries, expandable)
9. Push notifications (weekly trigger based on baby DOB)
10. Free limits + paywall screens

### Phase 3 — Monetization (Week 5)
11. Stripe subscription integration
12. Pro feature gates (browse ahead, unlimited milestones, clean cards)
13. Payment success screen
14. Profile + plan management

### Phase 4 — Polish (Week 6)
15. Empty states
16. Error states
17. Mobile responsiveness audit
18. App icon + basic SEO meta tags
19. Landing page final copy pass

---

## 10. Content Needed Before Launch

The product lives or dies on the weekly guide content. This needs to be written before launch.

**Minimum viable content:**
- Weeks 1-12 fully written (covers the first 3 months — highest engagement period)
- Weeks 13-26 in draft form
- 30-50 symptom checker entries covering the most common concerns

**Content format per week:**
- Week number + plain language age equivalent
- 3-5 practical survival tips (dad voice, conversational)
- 1 developmental insight (brain/body — plain english, not textbook)
- 1-2 "what to watch for this week" items

**Symptom checker format per entry:**
- Symptom name (plain language, not medical)
- Is this normal? (yes / sometimes / talk to your doctor)
- Plain english explanation (2-3 sentences)
- What to do (2-3 bullet points)
- When to call the doctor (clear escalation signal)
- Disclaimer: "this is not medical advice"

---

## 11. Launch Checklist

- [ ] Baby setup + week calculation working correctly
- [ ] Week 1-12 guide content written and loaded
- [ ] Milestone logger working with photo upload
- [ ] Shareable card generates and exports cleanly
- [ ] Symptom checker has 30+ entries
- [ ] Push notifications firing on correct days
- [ ] Free limits enforced (10 milestones, 5 symptom lookups)
- [ ] Paywall screens live for all 4 trigger moments
- [ ] Stripe subscription working (monthly + annual)
- [ ] Pro feature gates active
- [ ] Payment success screen live
- [ ] Landing page live with correct copy
- [ ] Pricing page live
- [ ] Password reset working
- [ ] Profile / plan management working
- [ ] Empty states designed for all three blank scenarios
- [ ] Mobile tested on iOS Safari and Android Chrome
- [ ] Privacy policy live (required for push notifications + payments)
- [ ] Terms of service live

---

*First Year Dad — MVP Build Document*
*Generated: March 2026*
