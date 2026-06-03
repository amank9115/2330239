# STAGE1 - Notification System Design

## Approach

The priority inbox is designed to reduce notification overload by showing the most important unread notifications first. Since this stage does not require a database, notifications are represented as in-memory objects with `ID`, `Type`, `Message`, `Timestamp`, and `read` fields.

The ranking logic is:

1. Filter only unread notifications where `read === false`.
2. Assign notification type weights:
   - `Placement = 3`
   - `Result = 2`
   - `Event = 1`
3. Sort by type weight in descending order.
4. If two notifications have the same type weight, sort by timestamp in descending order so the newest notification appears first.
5. Return the first 10 records.

This means an unread placement notification is always shown before unread result and event notifications. Recency is used as the tie-breaker inside the same notification type.

## Stage 1 Implementation

`stage1_priority_notifications.js` contains a working Node.js implementation. It hardcodes sample campus notifications, filters unread records, sorts them using the priority formula, and prints the top 10 records in a terminal table.

The script can be run with:

```bash
node stage1_priority_notifications.js
```

## Stage 2 Frontend Design

The frontend is implemented as a responsive Next.js application in `notification-frontend/`. It has two primary pages:

- `/` displays all notifications with filtering and pagination controls.
- `/priority` displays unread priority notifications using the same `Placement > Result > Event` and recency ranking rule.

Viewed state is handled on the client with `localStorage`. When a user opens or clicks a notification, its `ID` is stored as viewed. This avoids needing a backend database while still allowing the UI to distinguish new and already viewed notifications across page refreshes in the same browser.

The app uses a Next.js API route as a proxy for:

```text
http://4.224.186.213/evaluation-service/notification
```

The proxy forwards the supported query parameters: `limit`, `page`, and `notification_type`. If the remote service fails, the app displays an error message and falls back to local sample notifications so the functionality remains demonstrable.

## Error Handling

The frontend includes loading, empty, and error states. Invalid or missing notification fields are normalized defensively before rendering. Unknown notification types are treated as the lowest priority so they do not break the ranking algorithm.
