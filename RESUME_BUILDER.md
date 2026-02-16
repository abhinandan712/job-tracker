# AI Resume Builder — Premium Webapp

## ✅ Routes Created

### Main App Routes:
- `/` - Home page with CTA
- `/builder` - Two-column builder with live preview
- `/preview` - Clean resume preview page
- `/proof` - Proof of completion placeholder

### Build Track Routes (Existing):
- `/rb/01-problem` through `/rb/08-ship` - 8-step build process
- `/rb/proof` - Build track proof page

## 🎨 Features Implemented

### Home Page (/)
- Clean, minimal landing page
- Headline: "Build a Resume That Gets Read."
- CTA button → navigates to /builder

### Builder Page (/builder)
**Two-Column Layout:**

**Left Column - Form Sections:**
- Personal Info (name, email, phone, location)
- Summary (textarea)
- Education (add/remove multiple entries)
- Experience (add/remove multiple entries)
- Projects (add/remove multiple entries)
- Skills (comma-separated input)
- Links (GitHub, LinkedIn)
- "Load Sample Data" button

**Right Column:**
- Live preview panel
- Updates in real-time as you type
- Sticky positioning
- Scrollable preview

### Preview Page (/preview)
- Full-page clean resume layout
- Premium typography (Georgia serif)
- Black & white minimal design
- Professional formatting

### Proof Page (/proof)
- Placeholder for artifacts
- Consistent navigation

## 🎯 Design System

**Premium, Clean, Calm:**
- Minimal color palette (black, white, grays)
- System fonts + Georgia serif for resume
- Generous whitespace
- Subtle shadows and borders
- Consistent spacing and sizing

**Navigation:**
- Top nav bar on all pages
- Builder | Preview | Proof links
- Clean button styling

## 📦 State Management

**Zustand Store (resumeStore.ts):**
- Manages all resume data
- Personal info, summary, education, experience, projects, skills, links
- Add/remove functions for list items
- Load sample data function
- Real-time updates to preview

## 🚫 Not Implemented (As Requested)

- ❌ ATS scoring
- ❌ Export functionality
- ❌ Form validation
- ❌ Save/load from storage
- ❌ PDF generation

## 🚀 To Run

```bash
npm install
npm run dev
```

Open: http://localhost:5173

## 📁 File Structure

```
src/
├── components/
│   ├── PremiumLayout.tsx (for /rb routes)
│   └── ResumePreview.tsx (resume preview component)
├── pages/
│   ├── Home.tsx (/)
│   ├── Builder.tsx (/builder)
│   ├── Preview.tsx (/preview)
│   ├── ProofPage.tsx (/proof)
│   └── rb/ (build track pages)
├── store/
│   ├── buildStore.ts (for /rb routes)
│   └── resumeStore.ts (for resume data)
└── types/
    └── index.ts
```

## 💡 Usage Flow

1. Visit `/` → Click "Start Building"
2. Fill out form sections in `/builder`
3. See live preview update on the right
4. Click "Load Sample Data" to populate with example
5. Navigate to `/preview` to see full-page resume
6. Navigate to `/proof` for artifacts (placeholder)

## ✨ Key Features

- **Live Preview**: Updates instantly as you type
- **Add/Remove Items**: Dynamic lists for education, experience, projects
- **Sample Data**: One-click populate with realistic example
- **Clean Design**: Premium, professional aesthetic
- **Responsive Layout**: Two-column builder with sticky preview
- **Type Safety**: Full TypeScript implementation

---

**Note:** This is the skeleton implementation. ATS scoring, export, and validation features to be added in future iterations.
