# SaaS Frontend Shortlisting Project

A SaaS frontend web application built using **Next.js** and **Tailwind CSS** as part of a frontend shortlisting assignment.  
The project focuses on clean UI, real API integration, and reusable component architecture.

---

## Live Deployment
 [https://<your-vercel-link>](https://saas-frontend-snowy.vercel.app/)

---

## Setup Instructions

### Prerequisites
- Node.js (v18 or above)
- npm

### Local Setup

```bash
git clone https://github.com/<your-username>/saas-frontend.git
cd saas-frontend
npm install
npm run dev

**### Features Checklist**
Part A: Landing Page (Figma-Based)
 Dark-themed SaaS landing page
 Layout, spacing, and section order aligned with provided Figma design
 Hero section with call-to-action buttons
 Feature cards section
 Hover and focus interaction states
 Responsive design with no horizontal overflow

Part B: Authentication
 Login page
 Signup page
 Fake authentication using localStorage
 Protected dashboard routes
 Logout clears authentication token

Part C: Dashboard (API Integration)
 Dashboard summary page with status cards
 Users page with API integration
 User list view (table)
 Search users by name and email
 Sort users (A–Z / Z–A)
 Client-side pagination
 User detail modal
 Loading and error states handled
 Settings page with profile form
 Light/Dark theme toggle
 Settings persisted in localStorage

 **### Screenshots**
Screenshots included in the repository showing:
Landing Page
<img width="1881" height="807" alt="image" src="https://github.com/user-attachments/assets/80ac0185-7660-4f13-b8e1-5365dc478ec8" />

Dashboard Summary
<img width="1919" height="795" alt="image" src="https://github.com/user-attachments/assets/865f00a6-5fdc-42c9-90dd-db34379d6ef5" />

Users Page
<img width="1891" height="720" alt="image" src="https://github.com/user-attachments/assets/2b4aaa77-057d-4646-a003-b2a497e8db70" />

Settings Page (profile form and theme toggle)
<img width="1357" height="692" alt="image" src="https://github.com/user-attachments/assets/0e6d9ebd-6276-4980-a38b-91696982c0c6" />


**### Decisions & Tradeoffs**
Used placeholder UI blocks instead of copying Figma images to avoid asset copying and licensing issues.
Implemented fake authentication to focus on frontend behavior rather than backend complexity.
Choose client-side pagination due to the small size of the API dataset.
Prioritized clean component structure and reusable UI primitives over adding external UI libraries.
Focused on functional completeness and usability rather than pixel-perfect visual accuracy.
