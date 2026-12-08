# Notification Panel UI Upgrade

A responsive HTML/CSS/JavaScript recreation of the supplied video **NOTIFICATION PANEL UI UPGRADE**.

## Video layout reproduced
- Side-by-side Basic Panel UI and Premium Panel UI.
- Header row with notification title, bell button and unread badge.
- All / Unread filter tabs with animated sliding active state.
- Four sample notifications:
  - Reminder: Submit Report
  - Alice updated the task #0293843
  - John mentioned you in task #06481093
  - Ong asked to join the Product Design Team
- Mark all as read action.
- See all notifications button.
- Two dark source-code preview panels for HTML and CSS, plus JavaScript snippet.

## Working interactions
- All and Unread tabs filter each panel independently.
- Mark all as read clears unread states and updates the badge.
- Per-notification menu: mark read/unread or remove notification.
- Bell button scrolls to the next unread item and reports unread status.
- See all toggles an additional older/empty-state notification.
- Entry and removal transitions.
- Responsive desktop and mobile layout.

## Run locally
No build tools or dependencies are needed.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Structure

```text
notification-panel-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Source fidelity
The visible HTML and CSS code panels contain readable fragments, including the `.notification-panel`, tabs, notification item structure, premium tab gradient/slider transform, unread-item styling and entering animation. These fragments have been recreated in the project. The JavaScript panel is only partly legible, so the remaining behavior is implemented as a complete functional reconstruction rather than claimed as a verbatim original source extraction.

Notifications are sample front-end data; no backend, push notification service or persistent storage is connected.
