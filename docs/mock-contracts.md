# Mock API contracts

## Entities and seed data

<!-- Describe entity fields and relations. Use deterministic fixtures for test scenarios. -->

## Endpoints

<!-- For each endpoint, record method, path, input, output, status codes, and scenario behavior. -->

## Bundled demo contract

`POST /api/auth/login` accepts `{ email, password }` and returns `{ user: { id, name, email } }` for the demo account. It returns `400` with `{ code: "INVALID_INPUT" }` for invalid input and `401` with `{ code: "INVALID_CREDENTIALS" }` for other credentials. Login keeps the returned user in tab session storage; logout removes it locally. The response has no auth token and the form credentials are not stored in the session.
