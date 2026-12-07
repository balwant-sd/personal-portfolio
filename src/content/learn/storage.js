// Browser storage
const storage = {
  name: 'Browser storage',
  items: [
    {
      id: 'storage-cookies-local-session',
      kind: 'Question',
      title: 'Cookies, localStorage and sessionStorage',
      notes: [
        'Cookies: small (about 4KB each), sent to the server with every matching request, can be set by the server, and can expire. Used for sessions and auth.',
        'localStorage: about 5MB per origin, stays until cleared, never sent to the server, only readable by JavaScript on the same origin. sessionStorage: the same API but scoped to one tab and cleared when the tab closes.',
        'Both Web Storage APIs are synchronous (they can block the main thread) and store strings only, so objects need JSON.stringify and JSON.parse. For larger or structured data use IndexedDB.',
        'Cookie security flags: HttpOnly (JavaScript can’t read it, protecting against token theft via XSS), Secure (HTTPS only), SameSite=Lax or Strict (limits sending on cross-site requests, protecting against CSRF), plus Domain, Path, Expires and Max-Age.',
        'Where to keep auth tokens: an HttpOnly, Secure, SameSite cookie is generally safer than localStorage, which any injected script can read. If you use cookies, still protect state-changing requests against CSRF.',
      ],
    },
  ],
}

export default storage
