# YAAVUM Admin Console

A standalone, responsive HTML5, CSS3, and Vanilla JavaScript admin panel built directly around the **YAAVUM Business Blueprint v1.0** (*The All-in-One Event & Vendor Marketplace — Tamil Nadu-first | Expandable across India*).

## Quick Start

1. Open `index.html` in any modern browser (redirects automatically to `pages/dashboard.html` with a pre-seeded demo session).
2. To test role-based sign-in, click **Sign Out** from the top-right profile menu or open `pages/admin-login.html`.
   - **Administrator**: `admin@yaavum.in` (password: `yaavum2026`)
   - **Content Moderator**: `moderator@yaavum.in`
   - **Support Agent**: `support@yaavum.in`
3. All interactive changes (vendor approvals, new vendors, enquiry status updates, category edits, review moderation, settings toggles, and audit logs) persist automatically in `localStorage`. Use **Settings → Reset Demo Data** to restore the original seed state.

## Project Structure

```text
YAAVUM-Admin/
├── index.html                    # Entry point (redirects to dashboard)
├── README.md                     # Documentation
├── assets/
│   ├── icons/
│   │   ├── yaavum-logo.svg       # Full brand logo
│   │   └── favicon.svg           # Compact emblem / favicon
│   └── images/
│       └── admin-hero-pattern.svg # Kolam-inspired backdrop pattern for login
├── css/
│   ├── common/                   # Shared design tokens, reset, typography, buttons, forms, sidebar, header, responsive
│   └── admin/                    # Page-specific stylesheets
├── js/
│   ├── common/
│   │   ├── navigation.js         # Central YAAVUMStore (localStorage), seed data, SVG charts, CSV export, toast helpers
│   │   ├── auth.js               # Demo RBAC auth & role switcher (Blueprint Section 14)
│   │   ├── sidebar.js            # Dynamic sidebar with live queue badge counts
│   │   ├── header.js             # Sticky header, global search jump, notifications & profile menu
│   │   ├── modal.js              # Accessible modal & confirmation dialogs
│   │   └── validation.js         # Reusable form validation helpers
│   └── admin/                    # Page-specific interactive controllers
└── pages/
    ├── admin-login.html          # Branded role-based login
    ├── dashboard.html            # KPI overview, North Star liquidity metric, charts & quick queues
    ├── manage-vendors.html       # Vendor onboarding, tiered verification & multi-service tagging
    ├── manage-customers.html     # 4 customer segments, consent timestamps & account profiles
    ├── manage-events.html        # All 16 Explore Events categories (bilingual EN/TA)
    ├── manage-services.html      # All 12 Explore Services groups & pricing units
    ├── manage-enquiries.html     # Enquiry-first MVP queue & urgent funeral workflow
    ├── manage-bookings.html      # Phase 2/3 structured quotation & booking tracker
    ├── manage-reviews.html       # Review rating summary & moderation queue
    ├── reports.html              # Marketplace KPIs, district supply/demand, funnel & support cases
    └── settings.html             # Pilot geography, funeral safeguards, RBAC matrix, legal checklist & audit log
```

## Key Blueprint Alignments

- **Tamil Nadu-First Pilot**: Seeded across Chennai, Coimbatore, Madurai, Tiruchirappalli, Salem, Thanjavur, and Tirunelveli with bilingual English & Tamil category labels.
- **North Star Metric (Section 17)**: Highlights enquiry-to-timely-response liquidity and median first-response time directly on the dashboard.
- **Enquiry-First Positioning (Section 2.3 & 7)**: Explicitly distinguishes enquiries from confirmed bookings and frames online payments as a deferred Phase 3 capability.
- **Tiered Verification (Section 9)**: `Unverified`, `Contact Verified`, `Documents Reviewed`, and `Platform Partner` badges with document checklist review.
- **Sensitive Funeral Workflow (Section 10)**: Dedicated urgent queue, minimal data collection, opt-in vendor flags, and toggles prohibiting automated promotional messages.
- **Zero External CDN Dependencies**: Pure CSS and lightweight inline SVG charts run cleanly offline and online.

## Notes

All data in this standalone build is **illustrative demo data** for prototyping and review. Production deployment requires a backend API (e.g., Node.js + Express/NestJS), PostgreSQL database, secure authentication/OTP, object storage, and India-specific legal/privacy review as outlined in Blueprint Sections 13 and 19.
