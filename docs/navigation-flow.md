# Navigation flow

## Route map and entry points

<!-- For each route, record screen, layout, access conditions, and entry points. -->

## User journeys

<!-- Describe transitions, triggers, redirects, back behavior, and exits. -->

## Alternate flows

<!-- Record failures, unknown routes, direct links, refresh behavior, and open decisions. -->

## Bundled demo flow

`/` redirects to `/login`. A successful sign-in opens `/dashboard`. Visiting `/dashboard` without a session or signing out returns to `/login`. An established tab session survives reload. Unknown routes offer a link back to the start.

The private navigation links the dashboard and the users example at `/users`. Both routes require the demo tab session. On mobile, choosing either entry closes the navigation. The users page keeps the current route while its create, edit, and delete dialogs are open.
