// Web performance and accessibility
const performanceA11y = {
  name: 'Performance & accessibility',
  items: [
    {
      id: 'perf-web-vitals',
      kind: 'Concept',
      title: 'Web Vitals',
      notes: [
        'Core Web Vitals are Google’s user-experience metrics, measured from real users at the 75th percentile, separately for mobile and desktop.',
        'LCP (Largest Contentful Paint): loading speed, good at 2.5s or less. Improve with faster server response, a CDN, optimised and preloaded hero images, and less render-blocking CSS and JS.',
        'INP (Interaction to Next Paint): responsiveness to clicks, taps and typing, good at 200ms or less. INP replaced FID as a Core Web Vital in 2024. Improve by breaking up long tasks, shipping less JavaScript, and keeping event handlers light.',
        'CLS (Cumulative Layout Shift): visual stability, good at 0.1 or less. Improve by giving images, videos and ads width and height (or aspect-ratio), and not inserting content above what the user is reading.',
        'Measure with real-user data (Chrome UX Report, Search Console, the web-vitals library) and lab tools (Lighthouse, PageSpeed Insights, DevTools performance panel). TTFB and FCP are useful supporting metrics.',
      ],
    },
    {
      id: 'a11y-wcag',
      kind: 'Concept',
      title: 'WCAG guidelines',
      notes: [
        'WCAG (Web Content Accessibility Guidelines) is the W3C standard for accessible web content. The current version is WCAG 2.2 (October 2023); WCAG 3 is still an early draft.',
        'Four principles, POUR: Perceivable (text alternatives, captions, enough contrast), Operable (keyboard access, enough time, no seizure-inducing flashes, clear navigation), Understandable (readable, predictable, help with input errors), Robust (works with assistive technologies).',
        'Conformance levels: A (minimum), AA (the usual legal and contractual target), AAA (highest, not expected for whole sites).',
        'Frequently cited AA criteria: text contrast at least 4.5:1 (3:1 for large text), everything usable by keyboard with a visible focus indicator, text resizable to 200%, and form errors identified in text.',
        'WCAG 2.2 added criteria such as focus not obscured by sticky elements, minimum target size for pointer inputs (24×24 CSS px), alternatives to dragging, and accessible authentication without memory puzzles.',
      ],
    },
    {
      id: 'a11y-accessibility',
      kind: 'Concept',
      title: 'Accessibility (a11y)',
      notes: [
        'Accessibility means people with disabilities (vision, hearing, motor, cognitive) can use the product. "a11y" is a numeronym: a, then 11 letters, then y.',
        'Start with semantic HTML: real buttons, links, headings, lists, labels and landmarks give most accessibility for free. The first rule of ARIA is to not use ARIA when a native element does the job.',
        'Use ARIA to fill gaps in custom widgets: roles (dialog, tab), states (aria-expanded, aria-selected), names (aria-label, aria-labelledby), and aria-live for announcements. Wrong ARIA is worse than none.',
        'Keyboard and focus: everything reachable with Tab in a logical order, visible focus styles, focus moved into a modal when it opens and returned when it closes, Escape to close.',
        'Also: alt text for meaningful images (empty alt for decorative ones), sufficient colour contrast and never colour alone to convey meaning, captions for video, respecting prefers-reduced-motion.',
        'Testing: automated tools (axe, Lighthouse) catch only part of the issues, so also test with the keyboard alone and with a screen reader (NVDA, VoiceOver).',
      ],
    },
  ],
}

export default performanceA11y
