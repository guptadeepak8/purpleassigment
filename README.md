# Creators.app — Creator Sign In, Onboarding & Bookings Frontend

Frontend implementation of the **Creators.app** login, account recovery, phone OTP verification, profile completion (with photo cropper), website preview/customizer, and 1:1 call bookings & availability workspace based on the provided Figma frames.

## Tech Stack

- **Next.js 15** (App Router)
- **React 19** & **TypeScript**
- **Tailwind CSS v4**
- **Lucide React** (icons)
- **Vitest** & **React Testing Library** (form validation, flow, and accessibility tests)

## Routes

| Route | Description |
| --- | --- |
| `/` | Lo-Fi landing page → Sign In / Sign Up (`3a`–`3e`), Profile Completion & Photo Crop (`3f`), Website Preview & Customizer (`3g`), and transition into Bookings |
| `/bookings` | Direct entry into the Creator Bookings Dashboard (`C0` intro, `C1`–`C51b` calls management, request details drawer, decline flow, and `C5`–`C42` availability & pricing editor) |
| `/robots.txt`, `/sitemap.xml` | Generated Next.js App Router SEO metadata routes |

## Project Structure

```text
src/
├── app/
│   ├── layout.tsx              # Root fonts, viewport, SEO metadata, skip link
│   ├── page.tsx                # "/" route (CreatorFlowApp)
│   ├── bookings/page.tsx       # "/bookings" route (BookingsWorkspace)
│   ├── robots.ts & sitemap.ts  # SEO crawler metadata
├── types/
│   ├── creator.ts              # Auth, profile, and website preview domain types
│   └── booking.ts              # Calls, requests, availability, and rules types
├── lib/
│   ├── validation.ts           # Pure form & avatar file validation helpers
│   ├── bookingFormatters.ts    # Pure time-slot, calendar, and schedule helpers
│   └── mockSession.ts          # Client-only demo JWT localStorage persistence
├── context/
│   ├── AuthContext.tsx         # Top-level auth session, profile & mock JWT context
│   └── BookingContext.tsx      # Top-level calls, requests & availability context
├── data/
│   ├── mockData.ts             # Creator onboarding & website preview mock data
│   └── bookingData.ts          # Calls, weekly hours, and booking rules mock data
├── hooks/
│   ├── useDialogA11y.ts        # Escape-to-close, focus trap/restore, scroll lock
│   └── useDismissibleLayer.ts  # Outside-click & Escape dismiss for popovers/menus
├── components/
│   ├── ui/                     # Button, InputField, ModalCard, DialogOverlay, svg.tsx
│   ├── auth/                   # 3a–3e auth, password reset, and OTP steps
│   ├── onboarding/             # 3f profile completion & photo crop modal
│   ├── preview/                # 3g WebsitePreviewStep & modular preview/theme panels
│   └── booking/                # DashboardShell, CallsLandingView, AvailabilityView & modals
└── test/
    ├── validation.test.tsx     # Auth, OTP keyboard/a11y, and profile validation tests
    └── booking.test.tsx        # Request details, decline/undo, unsaved guard, Escape tests
```

## Getting Started & Validation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Run TypeScript type check
pnpm typecheck

# Run Vitest suite
pnpm test

# Run typecheck + tests together
pnpm check

# Build for production
pnpm build
```

Open [http://localhost:3000](http://localhost:3000) (or [http://localhost:3000/bookings](http://localhost:3000/bookings) for the bookings dashboard directly).

## Accessibility & SEO Highlights

- **Keyboard & Focus Management:** Shared `DialogOverlay` + `useDialogA11y` hook handles `Escape` dismissal, `Tab`/`Shift+Tab` focus trapping, focus restoration, and body scroll locking across modals and drawers; `useDismissibleLayer` handles popovers and menus; OTP inputs support `ArrowLeft`, `ArrowRight`, `Home`, `End`, `Backspace`, and clipboard paste.
- **Screen Readers & Landmarks:** Skip-to-main-content link (`#main-content`), `aria-current="page"` on active navigation, `aria-invalid` + `aria-describedby` on validated inputs, `aria-live="polite"` status/toast announcements, and semantic `role="dialog"`, `role="tablist"`, and `role="radiogroup"` wiring.
- **SEO:** Structured Next.js `Metadata` & `Viewport` in `layout.tsx`, per-route `title`/`description`/`canonical` in `/` and `/bookings`, OpenGraph & Twitter cards, `display: "swap"` font loading, and `robots.ts` / `sitemap.ts`.

## Assumptions & Mock Data

- **No backend or real authentication:** All sign-in, sign-up, OTP, password reset, social login, booking accept/decline, and availability save actions run in client-side React Contexts (`AuthContext` for session/profile, `BookingContext` for calls & availability).
- **Mock JWT persistence:** Signing in stores an unsigned demo JWT (`creators_app_demo_jwt`) and session profile in `localStorage` so page reloads stay signed in without logging in again. Click the profile card at the bottom of the dashboard sidebar and choose **Sign out** to clear the mock session and replay the login flow.
- **Pre-filled demo email:** Sign-in pre-fills `aanya@example.com` (existing account `3b`) and offers a one-click link to switch to `new.creator@example.com` (new account `3c`).
- **Pre-filled demo password:** The existing demo account password is pre-filled as `demo1234` for the local sign-in flow.
- **Demo error/fallback triggers:** Enter `000000` on OTP verification to preview the incorrect-code error, enter `aanya` as a username during profile completion to preview taken-username suggestions, submit without a photo or upload a non-PNG/JPG or >5MB file to preview upload errors, or click **Simulate error** in the crop modal to preview the upload-failed fallback.
- **Booking previews:** Use the call-window preview pills on `/bookings` (`2h 15m before`, `8 min (Join open)`, `Live now`, `10m toast`, `Live toast`) to inspect every call state and notification shown in Figma.
