# 🅿️ NFC Smart Parking System

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black) ![Web NFC](https://img.shields.io/badge/Web_NFC-API-blue)

A web prototype for contactless parking: a driver taps an NFC tag at the bay to check in or out, sees free slots on a parking map, and manages the session from a dashboard.

## Screens
| Page | Purpose |
|---|---|
| `index.html` | Login |
| `dashboard.html` | User dashboard: active session, history |
| `nfc-scan.html` | Scans the bay's NFC tag with the **Web NFC API** |
| `parking-map.html` | Slot availability map |

## Run
Serve the folder over HTTPS or on `localhost` (Web NFC needs a secure context), then open it in **Chrome on Android**:
```bash
npx serve .
```
