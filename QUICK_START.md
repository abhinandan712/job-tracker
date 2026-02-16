# 🚀 Quick Start Guide

## Project 3: AI Resume Builder — Build Track

### ✅ What's Been Created:

**All 9 Routes:**
- /rb/01-problem
- /rb/02-market
- /rb/03-architecture
- /rb/04-hld
- /rb/05-lld
- /rb/06-build
- /rb/07-test
- /rb/08-ship
- /rb/proof

**Premium Layout System:**
- Top bar with project name, step counter, status badge
- Context header for each step
- 70/30 split (workspace + build panel)
- Build panel with copy, status, upload features
- Footer with gated Next button

**Gating System:**
- ✅ No step skipping
- ✅ Next disabled until artifact uploaded
- ✅ Artifacts stored as rb_step_X_artifact
- ✅ Lock screen for locked steps

**Proof Page:**
- ✅ 8-step status grid
- ✅ Lovable/GitHub/Deploy link inputs
- ✅ Copy Final Submission button
- ✅ Only enabled when all complete

### 🎯 To Start:

**Windows:**
```bash
start.bat
```

**Or manually:**
```bash
npm install
npm run dev
```

Then open: http://localhost:5173

### 📋 How It Works:

1. Start at Step 1 (/rb/01-problem)
2. Read instructions in workspace
3. Copy build panel content to Lovable
4. Mark status (It Worked / Error)
5. Upload screenshot as proof
6. Next button unlocks → proceed to Step 2
7. Repeat for all 8 steps
8. Go to /rb/proof
9. Enter Lovable, GitHub, Deploy links
10. Copy Final Submission

### 🔒 Gating Rules:

- Step 2 locked until Step 1 artifact uploaded
- Step 3 locked until Step 2 artifact uploaded
- ... and so on
- Proof page accessible anytime
- Final submission only enabled when ALL steps complete + all links filled

### 📦 Tech Stack:

- React 18 + TypeScript
- React Router v6
- Zustand (state management)
- Vite (build tool)
- No external UI libraries (pure CSS)

### ✨ Features:

- Persistent state (survives page refresh)
- Visual step completion indicators
- Copy-to-clipboard functionality
- File upload with validation
- Responsive layout
- Clean, minimal design

---

**Note:** Resume builder features NOT included yet. This is ONLY the route rail + gating system as requested.
