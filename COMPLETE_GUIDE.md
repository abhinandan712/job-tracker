# 🎯 KodNest Premium Build System — Complete Guide

## Two Systems in One Project

### 1️⃣ AI Resume Builder (Main App)
**Routes:**
- `/` → Home page
- `/builder` → Resume builder with live preview
- `/preview` → Full-page resume view
- `/proof` → Proof placeholder

**Purpose:** Build professional resumes with live preview

---

### 2️⃣ Build Track System (Project 3)
**Routes:**
- `/rb/01-problem` → `/rb/08-ship` (8 steps)
- `/rb/proof` → Build track proof

**Purpose:** Step-by-step project build workflow with gating

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

**Or use the batch file:**
```bash
start.bat
```

---

## 📍 Navigation Map

```
Home (/)
  ↓
  "Start Building" button
  ↓
Builder (/builder)
  ├─ Form (left 50%)
  └─ Live Preview (right 50%)
  
Top Nav: Builder | Preview | Proof

Preview (/preview)
  └─ Full-page resume view

Proof (/proof)
  └─ Artifacts placeholder

---

Build Track (/rb/*)
  ├─ /rb/01-problem
  ├─ /rb/02-market
  ├─ /rb/03-architecture
  ├─ /rb/04-hld
  ├─ /rb/05-lld
  ├─ /rb/06-build
  ├─ /rb/07-test
  ├─ /rb/08-ship
  └─ /rb/proof
```

---

## ✨ Resume Builder Features

### Form Sections:
✅ Personal Info (name, email, phone, location)
✅ Summary (textarea)
✅ Education (add/remove multiple)
✅ Experience (add/remove multiple)
✅ Projects (add/remove multiple)
✅ Skills (comma-separated)
✅ Links (GitHub, LinkedIn)

### Special Features:
✅ Load Sample Data button
✅ Live preview updates
✅ Clean black & white design
✅ Premium typography
✅ Two-column layout

### NOT Included (Skeleton Only):
❌ ATS scoring
❌ Export/PDF
❌ Validation
❌ Persistence

---

## 🎨 Design System

**Colors:**
- Primary: #1a1a1a (black)
- Background: #fafafa (light gray)
- White: #ffffff
- Text: #666 (gray)
- Borders: #ddd

**Typography:**
- UI: system-ui, sans-serif
- Resume: Georgia, serif

**Spacing:**
- Sections: 24px margin
- Padding: 16-48px
- Gaps: 8-24px

**Components:**
- Buttons: 4px border-radius
- Inputs: 1px solid border
- Cards: white background, subtle shadow

---

## 📦 Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **React Router v6** - Routing
- **Zustand** - State management
- **Vite** - Build tool
- **Pure CSS** - No UI libraries

---

## 🔥 What's Next?

**For Resume Builder:**
1. Add ATS scoring algorithm
2. Implement PDF export
3. Add form validation
4. Add save/load functionality
5. Add more templates

**For Build Track:**
1. Add actual build content
2. Integrate with Lovable
3. Add screenshot upload
4. Complete proof submission

---

## 📂 Project Structure

```
Kodnest/
├── src/
│   ├── components/
│   │   ├── PremiumLayout.tsx (Build Track)
│   │   └── ResumePreview.tsx (Resume Builder)
│   ├── pages/
│   │   ├── Home.tsx (/)
│   │   ├── Builder.tsx (/builder)
│   │   ├── Preview.tsx (/preview)
│   │   ├── ProofPage.tsx (/proof)
│   │   └── rb/ (Build Track pages)
│   ├── store/
│   │   ├── buildStore.ts (Build Track state)
│   │   └── resumeStore.ts (Resume state)
│   └── types/
│       └── index.ts
├── package.json
├── vite.config.ts
└── README.md
```

---

## 💡 Tips

1. **Start at Home:** Visit `/` to see the landing page
2. **Load Sample Data:** Click button in builder to see example
3. **Live Preview:** Type in forms to see instant updates
4. **Build Track:** Visit `/rb/01-problem` for step-by-step workflow
5. **Navigation:** Use top nav to switch between pages

---

**Built with ❤️ using KodNest Premium Design System**
