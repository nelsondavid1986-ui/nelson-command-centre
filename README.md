# Nelson Command Centre

A mobile-first personal task, countdown, Google Calendar and daily review web app.

## How to use on Android

1. Download and unzip the folder.
2. Open `index.html` in Chrome.
3. Tap the Chrome three-dot menu.
4. Tap **Add to Home screen**.
5. Use the **Google Calendar** button on each task to create a calendar reminder.

## Features

- Add / edit / delete tasks
- Project categories
- Priority and status system
- Deadline countdown warnings
- Today’s Top 3
- Project progress tracker
- Daily review log
- Google Calendar event link
- LocalStorage saving
- Export / import backup JSON
- Health & Fitness dashboard (`health.html`) for food, weight, body scans, training, and a private meds/bloodwork log

## Health dashboard

Open **Health** from the Command Centre navigation, or open `health.html` directly.

- All health entries are typed in the app and stored in `localStorage` on the device.
- Use **Export JSON** and **Import JSON** to back up or move data between phone and desktop.
- **Load sample data** fills the dashboard with clearly fictional demo values. Clear it before entering a real log.
- Defaults (editable in Settings): 3,400 kcal/day, 200 g protein/day, target gain 0.5–0.75 kg/week.
- Training templates start a session in one tap, pre-fill last-used weights, and save normal log entries for the charts.
- This is a personal log, not medical advice.

## Limitation

This first version does not directly control the Android Clock alarm. It uses Google Calendar reminders instead.
