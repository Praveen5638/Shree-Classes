# 🏫 Shree Classes | Premier Coaching Institute

A high-fidelity, premium, and responsive single-page educational landing page built for **Shree Classes** using the cutting-edge **React + Vite + Tailwind CSS v4** stack. It features a fully integrated, browser-persistent client-side **CMS Admin Portal** that allows administrators to edit all content on the fly without writing code.

---

## 🌟 Key Features

### 1. 📢 Announcement Notice Ticker
* A dynamic scrolling ticker bar sitting at the very top of the sticky header.
* Slides active admissions alerts, notices, and promotional course offers smoothly from right to left (pauses on hover for readability).
* Fully customizable through the Admin Panel.

### 2. 🖼️ Auto-Sliding Brand Carousel
* A modern, interactive carousel inside the Hero section hosting all **4 official brand posters/banners** (in both Hindi and English).
* Equipped with manual hover navigation arrows (prev/next) and index dot indicators.
* Powered by **Framer Motion** for smooth fade-in animations.
* Set in an `object-contain` brand-deep-blue container to perfectly display both landscape and portrait banners without cropping.

### 3. 📚 Symmetrical 5-Card Courses Grid
* Curated program pathways built for school and competitive exam excellence:
  1. **Foundation (6-10)**
  2. **Class 11-12 Science**
  3. **JEE Preparation**
  4. **NEET Preparation**
  5. **CUET Preparation** (Newly integrated Common University Entrance Test)
* Styled with premium hover elevations and responsive card wrappers.

### 4. 👩‍🏫 Expert Faculty Roster
* Circular profile cards showcasing the institute's teachers fitted with **high-quality, professional AI-generated portraits** (Dr. S. Mehta, Prof. R. Krishnan, Ms. Neha Sharma, Dr. A. Verma).

### 5. 🏆 8-Student Topper Hall of Fame
* Displays the names, certified ranks, batches, and **individual AI-generated profile photos** for exactly **8 top scorers**.
* Features gold floating status corner overlays (Crowns, Medals, Awards, and Trophies) in a balanced 4-column matrix grid.

### 🔒 6. Integrated CMS Admin Dashboard
* Accessible by clicking the golden **Padlock floating action button (FAB)** in the bottom-right corner.
* **Credentials Gate**: Secure credentials panel:
  * **Username**: `admin`
  * **Password**: `shree`
* **Real-time Live Edits**: Lets the admin edit:
  * Notices Board Alerts (add/remove)
  * Slider Banners (URLs/paths)
  * Course Titles & Descriptions
  * Faculty Profiles (names, subjects, exp, photo paths)
  * Toppers Profiles (names, ranks, batches, badge categories)
* **Browser-wide Persistence**: Bound to a unified React state synchronized with **`localStorage`** so that any customized edits survive page reloads and browser closures.
* **Backup Recovery**: Includes a one-click `Reset Defaults` button to restore all original mock data instantly.

---

## 🛠️ Technology Stack

* **Frontend Framework**: React 19 (Vite-based) for lightning-fast speeds and hot module replacement (HMR).
* **Styling Core**: **Tailwind CSS v4** (using the new `@tailwindcss/vite` compiler plugin) for modern, ultra-performant CSS utilities.
* **Transitions & Micro-Animations**: **Framer Motion** for smooth animations and transitions.
* **Icons Library**: **Lucide React** for clean academic vectors.
* **Social Connections**: In-line customized vector SVGs for third-party dependency safety.

---

## 🚀 Local Installation & Setup

Ensure you have [Node.js](https://nodejs.org/) installed, then follow these simple steps:

### 1. Clone the repository
```bash
git clone https://github.com/Praveen5638/Shree-Classes.git
cd Shree-Classes
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run in development mode
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to view the live site.

### 4. Build for production
```bash
npm run build
```
The optimized bundle will be compiled inside the `dist/` directory, ready to be hosted on Netlify, Vercel, or GitHub Pages.

---

## 📂 Project Directory Structure

```text
├── public/                 # Static assets (AI portraits, banners, icons)
├── src/
│   ├── assets/             # SVGs and core assets
│   ├── components/         # Modular UI Components
│   │   ├── Navbar.jsx      # Header & scrolling notice ticker
│   │   ├── Hero.jsx        # Auto-sliding banner carousel & stats
│   │   ├── About.jsx       # Vision/Mission details
│   │   ├── Courses.jsx     # 5-card course offering grid
│   │   ├── WhyChooseUs.jsx # edge benefits flex cards
│   │   ├── Faculty.jsx     # Teacher profiles
│   │   ├── Results.jsx     # Topper Hall of Fame (8 students)
│   │   ├── Testimonials.jsx# Parent & student quotes
│   │   ├── Contact.jsx     # Inquiry Form & Map Mockup
│   │   ├── Footer.jsx      # 5-column corporate quicklinks
│   │   └── AdminDashboard.jsx # Fullscreen CMS dashboard portal modal
│   ├── data/
│   │   └── defaultData.js  # Default content arrays fallback
│   ├── App.jsx             # State manager & layout assembler
│   ├── index.css           # Global theme variables & scroll properties
│   └── main.jsx            # React root bootstrapper
├── index.html              # Main HTML entry point (Inter fonts & Meta SEO tags)
├── package.json            # Configuration and packages script map
└── vite.config.js          # Vite & Tailwind v4 plugin configs
```

---

## 📄 License & Brand Ownership

© 2026 **Shree Classes**. All Rights Reserved. Built for elite foundational & competitive academic excellence.
