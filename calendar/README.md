# Nelson calendar dashboard

A static personal calendar for Dr. Leng Pau Chung (Nelson), Senior Lecturer at UTM Johor Bahru. All times are shown in Malaysia Time (`Asia/Kuala_Lumpur`, MYT).

This folder lives in a **public** repository. Real appointments, including medical visits, must stay off GitHub. The committed calendar data is a clearly labelled sample.

## Open it

Double-click `calendar/index.html`. The page loads `data/events.sample.json` (and the matching `.js` fallback used when a browser blocks local JSON reads).

To read a live export, serve the folder over HTTP so the page can fetch JSON:

```bash
cd calendar
python3 -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080).

Do not publish or deploy this dashboard.

## Refresh the events

His assistant regenerates the Google Calendar export (Personal, UTM, and ndskudai) as JSON with these fields:

- `calendar`, `title`, `start`, `end`
- `allDay`
- `location`, `description`

All-day events use `YYYY-MM-DD` with an **exclusive** end date. Timed events use RFC 3339 with `+08:00`.

1. Save that file as `calendar/data/events.json`.
2. Reload the dashboard from the local HTTP server above.

`events.json` is gitignored. Do not commit it, and do not copy real events into `events.sample.json`.

If you must open the live file by double-clicking `index.html`, browsers will block `fetch` of local JSON. In that case also save the same array as `calendar/data/events.js`:

```js
window.NELSON_EVENTS = [ /* same contents as events.json */ ];
```

`events.js` is gitignored as well.

## Deadlines

Edit `calendar/data/deadlines.json`. Each item needs a `title` and a `due` value (`YYYY-MM-DD`, or an RFC 3339 timestamp when a time of day matters). The panel shows days remaining in MYT.

## What the page shows

- Month view (default), week view, and an agenda list
- Previous / next navigation and a today marker
- Multi-day all-day events spanning the days they occupy
- Colour by category, inferred from the title:
  - Health: blood, clinic, dentist, doktor, fasting, rest days
  - Training and work: training, UBBL, Pan Elite
  - UTM / academic: UTM calendar, mesyuarat, exam, lapor diri, break
  - Personal: everything else
- Next 7 days, with tomorrow’s events highlighted as day-before reminders
- Clash flags when events overlap, and TBC flags when the title or description is unconfirmed
