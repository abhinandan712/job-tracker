# 🎯 QUICK TEST CARD

## Start the App
```bash
npm run dev
```
Open: http://localhost:5173

---

## ✅ 3-Minute Verification

### 1. Auto-Save Test (30 seconds)
1. Go to `/builder`
2. Type name: "Test User"
3. Press F5 (refresh)
4. ✅ Name still there? → **PASS**

### 2. Live Score Test (1 minute)
1. Click "Load Sample Data"
2. ✅ Score = 100? → **PASS**
3. Delete summary
4. ✅ Score drops? → **PASS**
5. Add summary back
6. ✅ Score increases? → **PASS**

### 3. Live Preview Test (30 seconds)
1. Clear all data
2. ✅ Shows empty state? → **PASS**
3. Type name
4. ✅ Name appears instantly? → **PASS**
5. Add experience
6. ✅ Experience section appears? → **PASS**

### 4. Suggestions Test (30 seconds)
1. Empty form
2. ✅ Shows 3 suggestions? → **PASS**
3. Add 2 projects
4. ✅ "Add projects" disappears? → **PASS**

### 5. Persistence Test (30 seconds)
1. Fill form with data
2. Close browser tab
3. Reopen http://localhost:5173/builder
4. ✅ Data still there? → **PASS**

---

## 🎨 Visual Checks

### Score Meter Colors:
- Score 0-59 = 🔴 Red
- Score 60-79 = 🟡 Yellow
- Score 80-100 = 🟢 Green

### Preview Sections:
- Empty = Hidden ✅
- Filled = Visible ✅
- Typography = Georgia serif ✅

---

## 📊 Score Calculator

| Criteria | Points |
|----------|--------|
| Name + Email | 20 |
| Summary (40-120 words) | 15 |
| 2+ Projects | 10 |
| 1+ Experience | 10 |
| 8+ Skills | 10 |
| GitHub/LinkedIn | 10 |
| Numbers in bullets | 15 |
| Complete education | 10 |
| **MAX** | **100** |

---

## 🐛 Quick Fixes

**Score not updating?**
→ Check console (F12)

**Data not saving?**
→ Check localStorage (F12 → Application)

**Preview empty?**
→ Fill at least name field

---

## ✅ ALL PASS?

If all 5 tests pass:
**🎉 UPGRADE COMPLETE!**

Routes:
- / → Home
- /builder → Builder
- /preview → Preview
- /proof → Proof

All working with:
✅ Auto-save
✅ Live score
✅ Real preview
✅ Suggestions
