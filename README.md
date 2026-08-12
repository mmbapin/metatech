# METATECH - Senior Frontend Engineer Technical Assessment

A production-ready, highly faithful, responsive web application for **METATECH** built with **React (Vite + TypeScript)** and a **Node.js (Express) REST API** backend serving dynamic website content.

---

## 🚀 Key Features

### 2-Column Hero Section Layout
![2-Column Hero Section Layout](/Users/bapin/.gemini/antigravity-ide/brain/bcfab861-fff8-4757-8652-3e162e6a4a40/hero_book_demo_1786471976934.png)

- **Pixel-Perfect Figma Fidelity**: Matches desktop (Web View) and mobile layouts seamlessly with METATECH's dark emerald theme (`#021B12`, neon green `#00FF75` highlights).
- **Dynamic Content via REST API**: Consumes data from Express backend endpoints (`/api/home`, `/api/features`, `/api/testimonials`).
- **Interactive Strategic Pillars**: Tab switching across `01 Data + AI`, `02 Custom Software`, and `03 Tech Staffing` with dynamic card rendering.
- **Micro-Animations & Polish**: Glowing play button hover state, backdrop blur glassmorphism header, card hover interactions, and smooth mobile nav drawer.
- **Robust Error & Loading States**: React Context API managing global application state with loading skeleton and user-friendly error retry UI.
- **Modern Tech Stack Grid**: Interactive spectrum grid featuring 18 technology badges.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18 + Vite
- **Language**: TypeScript
- **Routing**: `react-router-dom`
- **Styling**: Tailwind CSS v4 + `styled-components`
- **State Management**: React Context API (`DataContext`)
- **Icons**: `lucide-react`

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Middleware**: `cors`, `express.json`
- **Data Source**: Static JSON REST API (`data/homeData.json`)

---

## 📁 Project Structure

```text
metatech/
├── backend/
│   ├── data/
│   │   └── homeData.json        # Dynamic page content dataset
│   ├── server.js                # Express REST API server
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   │   ├── Navbar.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── Partners.tsx
│   │   │   ├── StrategicPillars.tsx
│   │   │   ├── AmICredibleFeature.tsx
│   │   │   ├── TechSpectrum.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── LoadingSkeleton.tsx
│   │   │   └── ErrorAlert.tsx
│   │   ├── context/
│   │   │   └── DataContext.tsx  # React Context for API state
│   │   ├── types/
│   │   │   └── index.ts         # TypeScript interface contracts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css            # Tailwind & global design tokens
│   ├── vite.config.ts           # Proxy to backend on port 5000
│   └── package.json
│
└── README.md
```

---

## ⚙️ Quick Start & Setup Instructions

### Prerequisites
- Node.js (v18+ or v22)
- npm

### 1. Start the Backend Express REST API
```bash
cd backend
npm install
npm start
# Express Server will run on http://localhost:5000
```

### 2. Start the Frontend React App
```bash
cd frontend
npm install
npm run dev
# Frontend Dev Server will run on http://localhost:3000
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📡 REST API Documentation

### `GET /api/home`
Returns full page content including hero, partners, pillars, feature product, tech spectrum, and footer data.

**Sample Response**:
```json
{
  "success": true,
  "data": {
    "hero": {
      "titlePrefix": "Building",
      "titleHighlight": "Intelligence To Power",
      "titleSuffix": "Scalable Innovation",
      "description": "METATECH delivers custom software engineering..."
    },
    "strategicPillars": { ... },
    "techSpectrum": { ... }
  }
}
```

### `GET /api/features`
Returns strategic pillars, tech spectrum, and product spotlight data.

### `GET /api/testimonials`
Returns trusting partners and client data.

---

## 📌 Assumptions Made

1. **Static JSON Backend**: Per the assessment instructions, database integration was omitted in favor of clean REST APIs serving static JSON files.
2. **Animation**: Added micro-interactions (pulse glow on CTA, hover scaling on cards, drawer transitions) to fulfill prototype feel.
3. **Icons & Logos**: Rendered high-resolution SVG text logos and icons for Databricks, Google Cloud, UiPath, Alteryx, AWS, Figma, React, Next.js, Go, Python, and more.

---

## 🚀 Future Improvements

- Add unit test suite using Vitest / React Testing Library for `StrategicPillars` tab switching.
- Add i18n multi-language support.
- Implement CMS or MongoDB integration for dynamic content management.
