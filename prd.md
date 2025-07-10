## 🧴 Product Requirements Document (PRD)

**App Name** – SkinSmart

---

### 📌 1. **Purpose**

To help users build a personalized, affordable skincare routine using AI recommendations based on selected symptoms, budget, and uploaded face images. The app delivers custom product suggestions (with affiliate links), usage tips, and a full day/night routine—all through a premium, mobile-first, **Snapchat-like** user experience.

---

### 👤 2. **Target Audience**

* Ages 13–28 (primarily Gen Z and young millennials)
* Struggling with acne, breakouts, texture, oiliness, dryness, dark spots, etc.
* Beauty/self-care aware, active on TikTok/Instagram
* Wants instant, trusted skincare help without going to a dermatologist

---

### 🧭 3. **User Flow (Max 3–5 Taps)**

1. **Open App → Instant Camera (Snapchat-style)**

   * No clutter, camera opens immediately
   * Clean flash icon, switch cam, and small floating help button

2. **Take Multiple Face Photos → Continue Button**

   * Haptics on capture
   * Optional guidance for ideal angles (forehead, side, breakouts)

3. **Symptom Selection + Budget Input**

   * Clickable pill-style buttons (acne, dryness, redness, dark spots, etc.)
   * Search bar + budget slider (\$10–\$50, \$50–\$100)

4. **AI Recommendations Generated**

   * Products + custom morning & night routines
   * Ingredient highlights, usage tips, affiliate links

5. **Results Page**

   * Save routine button
   * Shareable output (screenshot/share link)
   * Option to re-scan or chat with derm bot


6. **Settings & Saved Routines**

   * Access from top corner or swipe gesture

---

### 🔑 4. **Core Features**

* Snapchat-style camera-first UI
* Haptic feedback and smooth capture flow
* Symptom and budget selector
* AI skincare product + routine generator
* Product cards with affiliate links
* Save/share routines
* No complex backend; AI powered via OpenRouter

---

### 🎨 5. **UI/UX Design Guidelines**

> **SIMPLICITY IS EVERYTHING. No clutter. No friction. Tap-and-go logic.**

* **Dark Theme**: Rich black background with purple highlights
* **Typography**: Inter / SF Pro Text — clean and readable
* **Layout**:

  * Full-screen camera
  * Minimal bottom nav (or floating FAB)
  * Icon buttons with labels only if needed
* **Spacing**: Minimum 12–16px between UI elements
* **Animations**: Subtle fades, card slide-ins, pill button tap ripple
* **Visual Hierarchy**:

  * Headings: 24–32px
  * Product names: 18–20px bold
  * Tips/text: 14–16px
* **Haptics**: Enabled for taps, confirms, captures
* **Familiar Design**: Mimic popular app gestures — swipe, hold, double tap, etc.

---

### 💰 6. **Monetization (MVP Phase 1)**

**Affiliate Marketing:**

* Amazon, Ulta, Rakuten, or Skimlinks affiliate programs
* Each recommended product includes affiliate link
* Revenue generated from product clicks/purchases

---

### 🔒 7. **Privacy & Legal**

* No sign-up required (optional in v2)
* Face scans are **not stored** unless opted in
* Transparent data permissions + opt-in for analytics
* Legal disclaimer: “This is not medical advice. For serious skin conditions, consult a licensed dermatologist.”

---

### 📱 8. **Platform & Stack**

* **Frontend**: React Native (Expo)
* **AI**: OpenRouter API wrapper (e.g., Mixtral, Dolphin)
* **Design Tool**: Figma
* **Optional Storage**: AsyncStorage or Firebase (only if routines need saving)

---

### ✅ 9. **MVP Goals (3–4 weeks)**

| Week | Focus                                                     |
| ---- | --------------------------------------------------------- |
| 1    | Design, prototyping (Figma)                               |
| 2    | Camera UI + symptom selector                              |
| 3    | AI integration + results screen                           |
| 4    | Polish UI, haptics, and animations + affiliate link setup |

---

### ✅ 10. **Success Metrics**

* Time-to-first-result (should be <60 seconds)
* Daily scans completed
* Product link click-through rate
* # of saved routines
* AI chat usage
* Referral/sharing rate
