ui-design-engineering
Apply high-craft UI design engineering standards, layout discipline, typography, motion choreography, and accessible component patterns. Use when building, designing, reviewing, or refactoring frontend user interfaces, web apps, landing pages, design systems, or interactive components.

Instructions
UI Design Engineering
Build interfaces with deliberate craft, restraint, and structural precision based on design engineering principles.

When to Use
Building new frontend components, web applications, or landing pages
Reviewing or auditing existing UI code for visual polish, accessibility, and interaction quality
Implementing micro-interactions, transitions, or motion choreography
Establishing layout grids, spacing rhythm, or typographic hierarchy
Core Principles
1. Layout and Spatial Rhythm
Consistent spacing scale: Use a strict spacing scale (such as 4px or 8px increments) rather than arbitrary pixel values.
Optical alignment: Adjust padding and margins optically when mixing icons, badges, and text so elements feel centered, not just mathematically aligned.
Clear visual hierarchy: Establish a single focal point per view. Separate primary actions from secondary controls through contrast, scale, and negative space rather than heavy borders.
Responsive containment: Constrain reading widths (60ch to 72ch for prose) and ensure layouts adapt cleanly across mobile and desktop viewports without horizontal overflow.
2. Typography and Hierarchy
Restrained type scale: Limit font sizes and weights to a clear semantic hierarchy (display, heading, body, caption, micro).
Tabular numbers: Apply font-variant-numeric: tabular-nums to counters, timers, pricing, tables, and live metrics to prevent horizontal layout jitter.
Line height and tracking: Pair tighter tracking (-0.02em to -0.03em) and compact line heights (1.1 to 1.25) on large headings with comfortable line heights (1.5 to 1.65) on body text.
Text overflow hygiene: Handle dynamic strings gracefully with truncation (truncate / line-clamp) or wrapping rules so user-generated content never breaks layouts.
3. Color, Surfaces, and Borders
Neutral foundation: Build surfaces on layered neutral tones (subtle shifts in lightness or opacity) before introducing brand accent colors.
Hairline borders and depth: Prefer crisp, low-contrast hairline borders (1px with subtle alpha transparency) and soft, multi-layered shadows over harsh solid borders.
Accessible contrast: Maintain WCAG AA contrast ratios (4.5:1 for normal text, 3:1 for large text and UI controls) across both light and dark themes.
Semantic restraint: Reserve saturated status colors (green, amber, red) strictly for feedback, states, and alerts.
4. Motion and Micro-Interactions
Purposeful motion: Animate only to clarify spatial relationships, confirm user actions, or smooth state transitions.
GPU-composited properties: Animate transform and opacity instead of layout-triggering properties (width, height, top, left, margin).
Tactile feedback: Provide immediate visual response on interactive controls (:hover, :active scale or opacity shifts, and clear :focus-visible rings).
Reduced motion support: Respect prefers-reduced-motion by disabling non-essential movement and falling back to instant or opacity-only transitions.
5. Component Craft and Accessibility
Semantic HTML first: Use native <button>, <a>, <dialog>, <label>, and form controls so keyboard navigation and screen reader semantics work out of the box.
Complete interactive states: Design and verify default, hover, focus-visible, active, disabled, loading, empty, and error states for every interactive component.
Prevent layout shift: Reserve explicit dimensions or aspect ratios for images, skeletons, and async content to eliminate cumulative layout shift (CLS).
Keyboard and focus hygiene: Trap focus inside open modals or drawers, restore focus on close, and never remove focus outlines without providing a high-contrast replacement.
Workflow
Audit Structure and Hierarchy: Define the layout grid, primary focal point, and semantic HTML landmarks before styling.
Establish Tokens: Set consistent spacing, color surfaces, border radii, and typography variables.
Build Interactive States: Implement default, hover, focus-visible, active, loading, and empty states together rather than as an afterthought.
Refine Motion and Polish: Add fast, subtle transitions (150ms to 250ms with ease-out curves) and verify optical alignment and contrast.
Gotchas
Over-animating static layouts: Continuous loops or slow entrance animations make interfaces feel sluggish; keep UI transitions crisp and interruptible.
Missing empty or loading states: Always handle zero-data views and skeleton placeholders so interfaces never render blank containers.
Focus ring removal: Removing outline: none without a :focus-visible alternative breaks keyboard accessibility.
Unconstrained flex/grid children: Add min-w-0 on flex and grid items containing truncatable text so overflow rules actually take effect.