# Creators.app — Creator Sign In & Onboarding Frontend

Frontend implementation of the creator sign-in, account recovery, phone OTP verification, profile completion (with photo cropper), and website preview/customization flow based on the provided Figma frames.

## Tech Stack

- **Next.js 15** (App Router)
- **React 19** & **TypeScript**
- **Tailwind CSS v4**
- **Lucide React** (icons)
- **Vitest** & **React Testing Library** (form validation tests)

## Implemented Flows

1. **Lo-Fi Landing Backdrop & Auth Entry (`3a`)**:
   - Switch between **Email** (`Continue with Email` + Google/Apple buttons) and **Mobile Number** (`Send Code`).
2. **Existing Account Sign In & Recovery (`3b`, `3b-recovery-1`, `3b-recovery-2`)**:
   - Entering `aanya@example.com` routes to the existing-account password step, with password visibility toggle and the `Forgot password?` → `Send Reset Link` → `Check your inbox` recovery flow.
3. **New Account Sign Up (`3c`)**:
   - Entering any other valid email (e.g. `new.creator@example.com`) routes to `Create a password` with strength validation (`8+ characters with a mix of letters, numbers & symbols`).
4. **Phone OTP Verification (`3e`)**:
   - 6-digit code inputs with auto-advance, paste support, and a live 30-second resend timer.
5. **Profile Completion & Photo Crop (`3f`)**:
   - First name, last name, username with live `creators.app/{username}` preview, avatar upload/sample photo crop modal with zoom slider, `Replace Photo`, and purple active CTA state once photo is saved.
6. **Your Website Preview & Customizer (`3g`)**:
   - Live responsive preview of `creators.app/{username}` with interactive accent color picker (`Purple`, `Charcoal`, `Orange`, `Red`), Google Font switcher (`Geist`, `Figtree`, `DM Sans`, `Urbanist`), feed filters, `Set Reminder` event card, and subscription tier previews.
7. **Bookings Dashboard & Availability (`C0`–`C51b`, also directly at `/bookings`)**:
   - **First-time Intro (`C0`)**: Dark hero banner with `Set up bookings` and 2-step checklist.
   - **Calls Landing (`C1`, `C23`, `C32`, `C36`, `C48`–`C51b`)**: KPI cards, Needs your response cards, Fan request slide-over details panel, Decline modal with reason pills + refund Undo toast, Upcoming calls with join-window (`2h 15m` / `8 min` / `Live now`) previews, cancel menu, and floating call notifications.
   - **Availability & Pricing (`C5`, `C25`–`C27`, `C40`–`C42`)**: Weekly hours with inline `+ Add hours` (`In use` disabled times), `Copy` hours popover with `Same hours` detection, October 2026 `Add unavailable days` calendar modal with booked-call conflict warnings, Booking rules, Pricing tab, `Saving...` feedback, and unsaved-changes confirmation modals.

## Getting Started

```bash
# Install dependencies
pnpm install

# Run the development server
pnpm dev

# Run validation tests
pnpm test

# Build for production
pnpm build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

- `src/app/` contains the App Router pages and global styles. The main creator flow is at `/`; the bookings dashboard is also available directly at `/bookings`.
- `src/components/auth/`, `onboarding/`, `preview/`, and `booking/` contain the flow-specific screens.
- `src/components/ui/` contains reusable form and modal primitives.
- `src/data/` contains typed sample data and the validation helpers used by the demo.
- `src/test/` contains Vitest and React Testing Library coverage for core form and booking interactions.

## Validation Commands

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Assumptions & Mock Data

- **No backend or real authentication:** All sign-in, sign-up, OTP, password reset, and social login actions are simulated in local client state.
- **Demo account routing:** `aanya@example.com` is treated as an existing account (`3b`); any other valid email triggers the new account creation flow (`3c`).
- **Demo error/fallback triggers:** Enter `000000` on OTP verification to preview the incorrect-code error, enter `aanya` as a username during profile completion to preview the taken-username suggestions, submit without a photo or upload a non-PNG/JPG or >5MB file to preview upload errors, or click **Simulate error** in the crop modal to preview the upload-failed fallback.
- **Mock preview data:** Creator posts, highlights, upcoming event reminder toggle, and subscription tiers (`₹199/mo` and `₹599/mo`) use local sample data matching the Figma frames.
