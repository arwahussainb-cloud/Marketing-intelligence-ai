# Marketing Intelligence AI — Development Record

## Done (tested)
- [x] Next.js 16 + React 19 + TypeScript + Tailwind project created
- [x] App shell: desktop sidebar, iPhone top menu + bottom tab bar
- [x] All 9 navigation sections exist; unbuilt modules clearly say "Not built yet · Phase N"
- [x] Dashboard: project count, recent projects, module overview
- [x] Business input form with validation (name, website, Instagram, industry, location, description)
- [x] Saved Projects: list + delete
- [x] Tested in iPhone 14 browser emulation: all pages load, save/list/delete work, no console errors

## Accounts & database (built, partly tested)
- [x] Supabase project created (Mumbai), app connected with the public "publishable" key
- [x] Sign up, sign in, sign out, forgot password, set new password, email-link handler
- [x] Every app page requires sign-in (tested: signed-out visitors are sent to /login)
- [x] Wrong password shows a clear error (tested against real Supabase)
- [x] Projects now saved in the database instead of the browser
- [x] Database script with per-user security rules: supabase/migrations/001_profiles_and_projects.sql
- [x] Database script 001 run (tested: signed-out visitors are fully blocked)
- [x] Permissions script 002 run (tested: signed-out visitors still blocked)
- [x] Deployed to Vercel (Hobby): https://marketing-intelligence-ai-eight.vercel.app
- [x] Supabase Site URL + Redirect URLs set to the live address
- [x] Live site tested: login protection, wrong password, bad email links, no secret keys in browser code
- [x] Real sign-up + email confirmation + save project + sign out/in (tested by user on iPhone)
- [x] Security test: a different user sees 0 projects, can edit 0, sees 0 profiles

## PHASE 1 COMPLETE ✅

## Next (Phase 1)
- [x] Code saved to GitHub (arwahussainb-cloud/Marketing-intelligence-ai)

## PHASE 2 — Intelligence
### Business Intelligence Analyzer (built, not yet tested with real AI)
- [x] AI model chosen by user: Claude Sonnet 5.5 (API, pay-per-use)
- [x] Research step: reads the business website (web fetch) + finds competitors (web search, max 5)
- [x] Report step: fixed 10-section structure; every finding labelled Verified (with link) or Assumption
- [x] Instagram not accessed (requires login) — reported as unavailable
- [x] Runs in the background (up to 5 min); page shows live progress
- [x] Monthly limits per plan (Free 2 / Starter 10 / Professional 40 / Agency 150); admin unlimited
- [x] Usage history can't be deleted by users (prevents resetting limits)
- [x] Cost of each run recorded (shown to admin only)
- [x] Database script 003 run (tested: signed-out visitors blocked)
- [x] Claude API account + $5 credit + $10 monthly limit (user)
- [ ] ANTHROPIC_API_KEY not detected by the live app — PAUSED by user ("skip AI for now"). Check name/Production/redeploy in Vercel.
- [x] When the key is missing, the project page says "AI analysis is paused" instead of failing
- [ ] First real test + measure real cost per analysis
- [ ] ICP Intelligence
- [ ] Marketing Opportunity Finder

## Built while AI is paused
- [x] Edit project details (owner only, validated, same rules as create)
- [x] Account & Billing page: email, plan, admin badge, monthly usage bar, change password, sign out
- [x] Plans shown with proposed prices; clearly marked "payments not switched on yet" — no fake buttons
- [x] User check on iPhone: edit a project, open Account page (user: "all good")

## PHASE 3 — Customer Discovery (manual part, built)
- [x] Prospect lists (optionally linked to a project); create / open / delete
- [x] Add prospect: name, website, public business email/phone, location, industry, why they match,
      source link (required), research date, confidence; remove prospect
- [x] Guidance shown: only real businesses and public business contacts
- [x] Database script with per-user security: supabase/migrations/004_prospects.sql
- [x] Dashboard shows saved prospect count
- [x] Database script 004 run (tested: signed-out visitors blocked from both tables)
- [x] User check on iPhone: create list, add prospect, remove (user: "all good")
- [x] CSV export per list (Agency plan + admin only; others see a plan note). CSV-injection safe, Excel-friendly (tested offline)
- [x] User check: CSV downloaded and opened on iPhone (user: "all good")
- [ ] Later: automatic search via an authorised directory/search API (needs user's choice + cost approval)

## Privacy controls (built)
- [x] Download my data (JSON file with account, projects, analyses, lists, prospects) — signed-out request refused (tested)
- [x] Delete my account: type DELETE + password re-check; deletes everything via cascade
- [x] Privacy notice page (/privacy, public — tested), linked from sign-up and Account. DRAFT: review before launch
- [x] Database script 005 run (tested: signed-out visitors cannot call it)
- [x] Tested on iPhone: download works; throwaway account deleted and could not sign in again; main account intact (user: "all good")

## Reminders
- Vercel Hobby is for non-commercial use: upgrade to Vercel Pro before taking payments.
- Supabase free projects pause after ~1 week of inactivity.
- Privacy notice is a draft: have it reviewed (DPDP Act) before taking payments.
- AI cost: re-check plan limits vs. measured cost per analysis before launch.
- Supabase built-in email only sends a few emails per hour: set up a proper email sender before launch.

## Later
- Phase 2: Analyzer AI, ICP, Opportunities · Phase 3: Discovery, Outreach, Strategy
- Phase 4: Plans, Razorpay (test mode first), usage limits, admin · Phase 5: testing & launch
