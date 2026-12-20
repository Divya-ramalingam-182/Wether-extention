# Weather Dress Reminder (Chrome Extension)

A Chrome extension that sends a notification once an hour telling you what to wear, based on the current weather. You turn it ON or OFF from the toolbar icon.

## Features

- Hourly notification while the extension is ON, no notifications when it is OFF
- Cold weather: reminds you to wear a jerkin
- Hot weather: reminds you to wear normal light clothes, no heavy dress
- Rain expected in the next 3 hours: reminds you to take an umbrella
- Uses the "feels like" temperature for better clothing advice
- Remembers your ON/OFF choice and restarts when the browser reopens

## How it works

1. Clicking the toolbar icon opens a popup with a Turn ON / Turn OFF button.
2. Turning it ON starts a timer (Chrome Alarms API) that fires every 60 minutes.
3. Each time, the background service worker fetches the weather from the free [Open-Meteo](https://open-meteo.com) API (no API key needed).
4. Simple rules decide the advice and a desktop notification is shown.

## Tech stack

- JavaScript, HTML
- Chrome Extension Manifest V3 (service worker, alarms, notifications, storage)
- Open-Meteo weather and geocoding APIs

## Project structure

```
Chat_Bot/
├── manifest.json     # Extension settings and permissions
├── background.js     # Weather check, advice rules, hourly alarm
├── popup.html        # Toolbar popup layout
├── popup.js          # ON/OFF button logic
└── icon.png          # Extension icon (128x128)
```

## Installation

1. Download or clone this repository.
2. Open `chrome://extensions` in Chrome (or Edge/Brave).
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and select the project folder.
5. Pin the extension from the puzzle-piece icon in the toolbar.
6. Click the icon and press **Turn ON**.

## Configuration

Edit the values at the top of `background.js`, then reload the extension:

| Setting | Meaning | Default |
|---|---|---|
| `CITY` | City for the weather lookup | Bengaluru |
| `COLD_BELOW` | Below this °C, wear a jerkin | 20 |
| `HOT_ABOVE` | Above this °C, wear light clothes | 28 |
| `RAIN_CHANCE` | Rain chance % that triggers the umbrella reminder | 50 |

## Limitations

- Notifications only work while the browser is open.
- The OS must allow notifications for the browser (Do Not Disturb off).

## Future improvements

- Let users change the city and temperature limits from the popup
- Send alerts to a phone via a Telegram bot
- Use an LLM to write friendlier, more detailed advice
- Add an MCP server so AI assistants can use the weather tools

## Author

Divya Ramalingam
