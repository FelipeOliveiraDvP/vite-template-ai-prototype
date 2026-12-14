# Acceptance criteria

## Checklist template

<!-- Link each verifiable criterion to a PRD requirement and a screen or user journey. -->

| ID | Requirement or flow | Given | When | Then | Validation |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

## Bundled demo baseline

- Visitors without a tab session are redirected from `/dashboard` to `/login`.
- The prefilled demo login opens `/dashboard` with a welcome message. Incorrect credentials show an actionable error and can be retried.
- Refresh preserves the session in the same tab where browser storage is available; logout removes it and requires another login.
- Desktop navigation is visible, and mobile navigation opens and closes by keyboard. Unknown routes offer a way back to the entry point.
