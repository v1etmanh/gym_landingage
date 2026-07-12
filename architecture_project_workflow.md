# VIO FITNESS - Architecture & Project Workflow

This document outlines the technical architecture, project structure, and the intended user workflow for the VIO FITNESS landing page.

---

## 🏗️ 1. Technical Architecture

### 1.1 Core Technologies
- **Frontend Framework:** React 18+ powered by Vite for fast HMR and optimized builds.
- **Styling Strategy:** Vanilla CSS using CSS Variables (`var(--color-primary)`) to maintain a strict design system. Grid and Flexbox are used heavily for layout control.
- **State Management:** React Context API (if needed for global states like theme or user session) and local component states (`useState`, `useReducer`).
- **Routing:** `react-router-dom` for handling multi-page navigation (Home, Booking, Knowledge, Contact).
- **Animations:** CSS Transitions/Keyframes for simple interactions, and `IntersectionObserver` for scroll-triggered reveal animations.

### 1.2 Folder Structure
A scalable component-based architecture:
```text
src/
├── assets/             # Static SVGs, icons, and local images
├── components/         # Reusable UI components
│   ├── common/         # Buttons, Cards, Inputs, Navbar, Footer
│   ├── home/           # HeroSection, AboutSection, ServicesSection
│   └── blog/           # ArticleCard, BlogList
├── pages/              # Route-level components
│   ├── Home.jsx
│   ├── Booking.jsx
│   ├── Knowledge.jsx
│   └── Contact.jsx
├── styles/             # Global CSS, variables, resets, and utility classes
│   ├── index.css
│   ├── variables.css
│   └── animations.css
├── utils/              # Helper functions (e.g., formatters, API mocks)
├── App.jsx             # Root component and router configuration
└── main.jsx            # React DOM rendering
```

---

## 🔄 2. User Workflow (User Journey)

The web interface is designed to guide users from initial discovery to conversion (booking a trial or contacting).

### 2.1 The Discovery Flow (Home Page)
1. **Hero Section:** User lands on the page. They are greeted with a high-energy background, the "Train Harder" slogan, and a clear call-to-action (CTA) button (`Khám Phá Ngay`).
2. **About Us:** Scrolling down, the user learns about VIO FITNESS's core values (community, Da Nang location, international spirit). Trust is built via counters (e.g., "15+ Years Experience", "1k+ Members").
3. **Services & Pricing:** The user sees the available packages. Premium features are highlighted with glow effects and progress bars showing expected results.

### 2.2 The Conversion Flow (Booking)
1. **Trigger:** User clicks on "Tham Gia Ngay" (Join Now) or "Đặt Lịch" (Book) from the navigation or service cards.
2. **Action:** User is directed to the Booking section/page.
3. **Form Completion:** User selects a desired class/time from an interactive calendar list and submits their contact details via a Glassmorphism-styled form.
4. **Confirmation:** A visual success message or modal confirms the booking.

### 2.3 The Retention & Value Flow (Knowledge Base)
1. **Trigger:** User navigates to the "Kiến Thức" (Blog) section to learn more about fitness.
2. **Consumption:** User browses article cards (with hover zoom effects).
3. **Action:** After reading a helpful article, a sticky CTA prompts them to apply this knowledge by joining VIO FITNESS.

### 2.4 The Inquiry Flow (Contact)
1. **Trigger:** User has specific questions or wants to locate the gym.
2. **Action:** User navigates to the Contact section.
3. **Engagement:** User sees the Da Nang interactive map, phone numbers, and can fill out a quick inquiry form.

---

## 🚀 3. Development Workflow

1. **Phase 1: Setup & CSS Architecture**
   - Initialize Vite React project.
   - Setup `variables.css` with VIO Red (`#E33B24`), Bronze Gold (`#D4B46A`), and Dark Brown backgrounds.
2. **Phase 2: Common Components**
   - Build Navbar, Footer, Buttons, and standard Cards.
3. **Phase 3: Page Layouts**
   - Assemble Home Page, Booking Page, and Knowledge Page using the common components.
4. **Phase 4: Animations & Polish**
   - Implement scroll reveals, hover states, and smooth scrolling.
5. **Phase 5: Testing & Deployment**
   - Verify responsive behavior across Mobile and Tablet.
   - Build and deploy.
