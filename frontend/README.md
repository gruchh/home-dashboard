# Frontend

Angular standalone app styled with Tailwind CSS.

## Structure

- `src/app/core/auth/` — in-memory auth state, route guard and Bearer interceptor.
- `src/app/features/` — home, login and dashboard pages.
- `src/app/layout/` — shared app shell and navigation.
- `src/app/shared/models/` — API request and response types.

## Authentication contract

The frontend expects `POST /api/auth/login` with a JSON body containing
`username` and `password`. A successful response must contain an `accessToken`
string. The token is kept in memory and sent as `Authorization: Bearer <token>`
to same-origin `/api/` requests. It is cleared on logout or page reload.

This is the contract the future Spring Boot endpoint needs to implement. The
frontend route guard is only a navigation aid; Spring Boot must authorize every
protected API request. The backend currently has no login or JWT endpoint.

## Local development and verification

Run the API on `http://localhost:8080` and start the frontend with:

```bash
npm start
```

The Angular dev-server proxy forwards `/api/**` to the local backend. In the
Docker deployment, Nginx forwards `/api/` to the `backend` service.

Run frontend unit tests and a production build with:

```bash
npm test
npm run build
```

The auth unit test uses a fake token and verifies the login request, Bearer
header, logout, and that the token is not sent to non-API URLs. Once the backend
endpoint exists, manually verify successful login, invalid credentials,
dashboard access before and after login, page reload, logout, and rejected or
expired tokens. Do not use production credentials or the Neon database for
these checks.
