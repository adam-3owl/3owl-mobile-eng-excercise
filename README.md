# Three Owl Mobile — Engineering Take-Home Exercise

Welcome, and thank you for taking the time to complete this exercise.

This is a small React Native app that simulates a food ordering experience — it fetches a menu, allows items to be added to a cart, and displays a confirmation after an order is placed.

The codebase is intentionally similar in shape to the project you'd be joining. It is **not production code** — it was written quickly and has real issues. That's by design.

---

## Time Expectation

**1–2 hours total.** We are not evaluating completeness. We are evaluating how you think, how you write code, and how you communicate decisions. A thoughtful, partial submission is better than a rushed, complete one.

---

## Setup

**Prerequisites:** Node 18+, Xcode (iOS) or Android Studio (Android), CocoaPods (iOS)

```bash
# 1. Install dependencies
npm install

# 2. iOS only — install pods
cd ios && pod install && cd ..

# 3. Start Metro
npm start

# 4. Run on simulator
npm run ios
# or
npm run android
```

> If you run into environment issues, don't spend more than 15 minutes on them. Document what you tried and proceed — we won't penalize setup friction.

---

## The Exercise

### Part 1 — Code Review (20–30 min)

Review the following files as if you were reviewing a pull request from a teammate:

- `src/hooks/useCart.tsx`
- `src/components/MenuItemCard.tsx`
- `src/screens/MenuScreen.tsx`

**Deliverable:** A written code review in `REVIEW.md` (create this file at the root of the project). For each issue you find:

- Describe the problem clearly
- Explain why it matters (performance, correctness, DX, accessibility, etc.)
- Show how you'd fix it — a code snippet is ideal, but a clear description is fine

There is no minimum or maximum number of issues. Write the review you'd actually want to receive.

---

### Part 2 — Feature: Quantity Selector (45–60 min)

The `MenuItemCard` currently has an **"Add to Order"** button that adds one unit of an item per tap. Replace it with a **quantity selector** that:

- Shows a `−` / `+` control once the item is in the cart
- Updates the cart total in `CartSummaryBar` in real time
- Correctly handles the **out-of-stock** state — the item with `isAvailable: false` should not be addable
- Handles removing the item from the cart when quantity reaches zero

**Design guidance:** Keep it simple and functional. No Figma file is provided for this exercise — use your own judgment on layout. We care about behavior and code quality, not visual polish.

**Testing:** Add at least two meaningful tests to `__tests__/MenuItemCard.test.tsx`. The existing test should continue to pass.

---

### Part 3 — Written Response (15 min)

Create a file called `STATE_MANAGEMENT.md` at the root of the project and answer the following in a few paragraphs:

> *The app currently has no centralized state management library — cart state lives in a React Context. Based on what you saw in this codebase, what would you recommend going forward, and why? What factors influenced your thinking?*

There is no right answer. We want to understand how you reason through architectural decisions and how you'd communicate that reasoning to a non-technical stakeholder.

---

## What We're Looking For

| Area | What matters |
|------|-------------|
| **Code review** | Accuracy, clarity, and priority — do you find real issues and explain them well? |
| **Feature work** | Clean component structure, correct TypeScript, behavior correctness, and tests |
| **Written response** | Clear reasoning, honest tradeoffs, communication that a non-technical PM could follow |

---

## Submission

When you're done, zip the project folder and send it back, or push to a private GitHub repo and share access.

Please include a short note (a few sentences in your email or a `NOTES.md` file) covering:

- Anything you didn't finish and why
- Anything you'd do differently with more time
- Any environment issues you ran into

---

## Questions

If something is genuinely unclear, ask. We'd rather answer a question than have you spend time on a wrong assumption.

Good luck — we're rooting for you.
