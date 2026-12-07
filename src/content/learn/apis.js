// APIs and auth
const apis = {
  name: 'APIs & auth',
  items: [
    {
      id: 'api-jwt',
      kind: 'Concept',
      title: 'JWT (JSON Web Token)',
      notes: [
        'A JWT has three base64url parts separated by dots: header (algorithm), payload (claims like sub, exp, iat, roles) and signature. The payload is only encoded, not encrypted, so anyone can read it: never put secrets in it.',
        'The server signs the token (HS256 with a shared secret, or RS256/ES256 with a private key) and later verifies the signature, so no session lookup is needed. That makes JWTs handy for stateless APIs and for passing identity between services.',
        'The catch is revocation: a valid JWT stays valid until it expires. Keep access tokens short-lived (minutes), and use a refresh token (stored securely, rotated on use, revocable in the database) to get new ones.',
        'Verify properly: check the signature with an expected algorithm (reject "none"), and validate exp, issuer and audience.',
        'Where to store it in the browser: an HttpOnly, Secure, SameSite cookie is safer than localStorage against XSS; see the browser storage item.',
      ],
    },
    {
      id: 'api-middleware',
      kind: 'Concept',
      title: 'Middleware',
      notes: [
        'Middleware is a function that runs between receiving a request and the final route handler. In Express: (req, res, next) => { …; next() }. It can read or modify the request and response, end the request, or pass control on.',
        'Typical uses: logging, CORS, body parsing, authentication (verify a JWT and attach the user to req), authorisation (role checks), rate limiting, validation, compression and security headers (helmet).',
        'Order matters: middleware runs in the order it is registered, so auth must come before the routes it protects, and the error handler comes last.',
        'Error-handling middleware in Express takes four arguments: (err, req, res, next). Call next(err) to reach it; in Express 5 rejected promises in async handlers reach it automatically.',
        'Same idea elsewhere: Fastify hooks, Next.js middleware (runs before a route, good for redirects and auth checks), Laravel middleware.',
      ],
    },
  ],
}

export default apis
