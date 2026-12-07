// CSS
const css = {
  name: 'CSS',
  items: [
    {
      id: 'css-box-model',
      kind: 'Concept',
      title: 'Box model',
      notes: [
        'Every element is a box made of content, padding, border and margin, from the inside out.',
        'box-sizing decides what width and height mean. content-box (the default): width is the content only, so padding and border make the element bigger. border-box: width includes padding and border, which is far easier to reason about; most resets set * { box-sizing: border-box }.',
        'Vertical margins between block elements collapse: two adjacent margins of 20px and 30px give a 30px gap, not 50px. It does not happen inside flex or grid containers, or with padding and borders in between.',
        'display changes the box: block takes the full width and starts on a new line; inline ignores width/height and vertical margins; inline-block flows inline but respects width and height.',
      ],
    },
    {
      id: 'css-specificity',
      kind: 'Concept',
      title: 'Specificity',
      notes: [
        'When several rules target the same element and property, the more specific selector wins. Specificity is counted as (IDs, classes/attributes/pseudo-classes, elements/pseudo-elements), compared left to right.',
        'Examples: #nav a = (1,0,1); .menu .item:hover = (0,3,0); ul li a = (0,0,3). (1,0,0) beats (0,10,0): one ID outweighs any number of classes.',
        'Inline styles beat all selectors; !important beats inline styles. The universal selector * and combinators (>, +, ~) add nothing. :where() adds zero specificity; :is() and :not() take the specificity of their most specific argument.',
        'If specificity is equal, the rule that appears later wins.',
        'Good practice: keep specificity low and flat (single classes, BEM-style naming), avoid IDs and !important for styling, so styles stay easy to override.',
      ],
    },
    {
      id: 'css-selectors',
      kind: 'Concept',
      title: 'Selectors',
      notes: [
        'Basic: type (p), class (.card), ID (#main), universal (*), attribute ([type="email"], [href^="https"]).',
        'Combinators: descendant (nav a), child (ul > li), adjacent sibling (h2 + p), general sibling (h2 ~ p).',
        'Pseudo-classes describe state or position: :hover, :focus, :focus-visible, :checked, :disabled, :first-child, :nth-child(2n), :not(), :is(), and :has() (select a parent by what it contains, e.g. .card:has(img)).',
        'Pseudo-elements create virtual parts: ::before, ::after, ::placeholder, ::first-line, ::selection.',
        'Browsers match selectors right to left, so the rightmost part matters most for performance, though for normal pages selector speed is rarely a real problem.',
      ],
    },
    {
      id: 'css-inheritance',
      kind: 'Concept',
      title: 'Inheritance',
      notes: [
        'Some properties pass from parent to child automatically, mostly text-related ones: color, font-family, font-size, line-height, text-align, visibility, cursor.',
        'Box and layout properties do not inherit: margin, padding, border, background, width, height, display, position.',
        'You can control it with keywords: inherit (take the parent’s value), initial (the CSS default), unset (inherit if the property normally inherits, otherwise initial), revert (back to the browser’s default style).',
        'Inherited values have no specificity: any rule that targets the element directly wins over an inherited value, however specific the parent’s rule was.',
      ],
    },
    {
      id: 'css-cascade',
      kind: 'Concept',
      title: 'Cascading',
      notes: [
        'The cascade decides which declaration wins when several apply. In order: origin and importance (user-agent, user and author styles, with !important flipping the order), then cascade layers (@layer), then specificity, then source order (later wins).',
        '@layer lets you declare layer order up front (e.g. reset, base, components, utilities); a rule in a later layer wins over an earlier layer regardless of specificity. Useful to tame third-party CSS.',
        'Inline styles and !important sit above normal author rules, which is why overusing them makes CSS hard to override.',
        'Typical interview question: "why isn’t my style applying?" Walk through: is the selector matching, is another rule more specific or later, is it !important, is the property inherited rather than set, is it in a lower layer.',
      ],
    },
    {
      id: 'css-scss-sass',
      kind: 'Concept',
      title: 'SCSS and Sass',
      notes: [
        'Sass is a CSS preprocessor: you write extended syntax and it compiles to plain CSS. It has two syntaxes: SCSS (CSS-like, braces and semicolons, the common one) and the older indented Sass syntax.',
        'Main features: variables ($primary), nesting (including &:hover), partials and modules (@use / @forward, which replaced @import), mixins (@mixin / @include), functions, @extend, maths and control flow (@if, @each).',
        'Native CSS now covers part of this: custom properties (--primary, which can also change at runtime), and native nesting in modern browsers. Sass is still useful for mixins, loops, functions and modules.',
        'Pitfalls: deep nesting creates long, highly specific selectors; @extend can produce unexpected, bloated output.',
      ],
    },
    {
      id: 'css-frameworks',
      kind: 'Question',
      title: 'Bootstrap, Material UI and Tailwind',
      notes: [
        'Bootstrap: a component and grid framework with prebuilt classes (.btn, .card, .row/.col) and some JS components. Fast to build standard UIs; sites tend to look alike unless themed, and unused CSS adds weight.',
        'Material UI (MUI): a React component library implementing Google’s Material Design. Rich, accessible components (data grids, dialogs, date pickers) with theming; styling is CSS-in-JS. Strong for dashboards and admin apps; heavier bundle and a recognisable look.',
        'Tailwind CSS: utility-first. You compose small classes in markup (flex gap-4 p-6 text-sm). No context switching to CSS files, consistent design tokens, and only used classes ship. The trade-off is long class lists in markup.',
        'How to choose: Bootstrap for quick conventional sites; MUI when you want a complete React component set; Tailwind when you want a custom design with consistent spacing and colour and small CSS output.',
      ],
    },
  ],
}

export default css
