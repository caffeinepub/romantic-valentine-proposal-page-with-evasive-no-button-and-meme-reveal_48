# Specification

## Summary
**Goal:** Create a single-page romantic Valentine proposal prompt with “Yes/No” choices, where “No” evades interaction, and “Yes” reveals a meme success screen.

**Planned changes:**
- Build a single-purpose Valentine UI that asks “Be my Valentine?” with exactly two buttons: “Yes” and “No”.
- Implement evasive behavior for the “No” button on hover/touch so it relocates within the visible viewport and remains fully on-screen.
- Add a success state triggered by clicking “Yes” that replaces the prompt with the text “Good choice” and displays a static meme image from `frontend/public/assets/generated`.
- Apply a consistent pink/white romantic theme with responsive layout and clear hover/focus states.

**User-visible outcome:** Visitors see a romantic “Be my Valentine?” prompt with “Yes” and an evasive “No”; clicking “Yes” switches to a confirmation view showing “Good choice” and a meme image.
