// HTML
const html = {
  name: 'HTML',
  items: [
    {
      id: 'html-semantic',
      kind: 'Concept',
      title: 'Semantic vs non-semantic HTML (HTML5)',
      notes: [
        'Semantic elements describe what the content is: header, nav, main, article, section, aside, footer, figure, time, button. Non-semantic elements (div, span) say nothing about meaning and exist only for grouping and styling.',
        'Why it matters: screen readers use semantics to build landmarks and let users jump between them; search engines understand page structure better; and the code is easier to read and maintain.',
        'Native elements come with behaviour for free. A real <button> is focusable, works with Enter and Space and is announced as a button. A <div onclick> gets none of that unless you add tabindex, role and key handlers yourself.',
        'Rules of thumb: one main per page; headings in order (h1 → h2 → h3, no skipping for styling); use a list for lists, a table for tabular data, label for every form input; use section only when it has a heading, otherwise a div is fine.',
        'HTML5 also added form input types (email, date, number), built-in validation attributes (required, pattern), and native audio, video and canvas.',
      ],
    },
  ],
}

export default html
