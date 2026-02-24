# Specification

## Summary
**Goal:** Change the light-mode global app background to a bright cyan across the entire application.

**Planned changes:**
- Update the light-mode global theme background token used by `bg-background` to bright cyan (replacing the current white value).
- Ensure the document body and root page container render the bright cyan background across the full viewport in light mode.
- Adjust foreground/text colors only as needed to maintain readable contrast against the new bright cyan background.

**User-visible outcome:** In light mode, all pages show a bright cyan background behind all sections across the full viewport, with UI text remaining readable.
