# coast_loading

![Coast Loading](.github/cover.jpg)

Loading screen for FiveM. News, rules, team, keys, gallery and a music player on one screen. No framework needed.

[Türkçe kurulum](README.tr.md)

## Installation

1. Download `coast_loading.zip` from [Releases](https://github.com/coastscripts/coast_loading/releases/latest) and put the `coast_loading` folder in `resources`.
2. Add `ensure coast_loading` to `server.cfg`.
3. Turn off your old loading screen. Only one can run at a time.
4. Fill in `config.js` and restart the server.

## Settings

| Setting | What it does |
|---|---|
| `ServerName`, `Logo`, `About` | Server name, logo and a short line shown with the tips. Without a logo the star is shown |
| `Language` | `en`, `tr`, `de`, `es`, `fr`, `pt`, `it`, `pl`, `nl`, `ro`, `cs`, `sv`. Covers the interface. News, rules and other content appear as you write them in `config.js` |
| `Accent` | Accent colour |
| `Backgrounds` | Image, `.webm` video or YouTube link. Several entries rotate. |
| `BackgroundTime` | Seconds between backgrounds |
| `Effect` | `none`, `snow`, `rain` |
| `PressToEnter` | Waits for a key press once loading is done |
| `AutoEnter` | Seconds until the player enters without pressing |
| `PlayerName` | Greets players with their FiveM name. Set it to `false` to show only the greeting |
| `Volume`, `Shuffle`, `Music` | Volume, shuffle, songs and their covers |
| `Links` | `discord`, `instagram`, `youtube`, `tiktok`, `x-twitter`, `twitch`, `store`, `globe` |
| `Events`, `TimeZone` | Events with a countdown. Use `day: 'friday'` for weekly ones or `date: '2027-01-15'` for a single one. `TimeZone` is your UTC offset |
| `News`, `Rules`, `Team`, `Keys`, `Commands`, `Gallery` | Tab contents. Empty tabs are hidden |
| `Tips` | Tips under the greeting. Empty uses the built-in ones |

Put images in `web/img` and songs in `web/music`, then write them as `img/photo.jpg` and `music/song.ogg`. Use `.ogg` for music and `.webm` for video.

## News from Discord

Optional. The latest announcements in a channel show up in the News tab.

1. Create a bot in the Discord Developer Portal and enable **Message Content Intent**.
2. Add it to your server with access to the channel and its message history.
3. Add this to `server.cfg`, above `ensure coast_loading`:

```
set coast_loading_token "bot token"
set coast_loading_channel "channel id"
```

Never use `setr` for the token or put it in `config.js`, players could read it.

## Good to know

- If your character selection closes the loading screen itself, the key press step may be skipped.

## Music

[Autonymous](https://freemusicarchive.org/music/beat-mekanik/single/autonymous/), [Dance the Night Away II](https://freemusicarchive.org/music/beat-mekanik/single/dance-the-night-away-ii/), [Drift Away](https://freemusicarchive.org/music/beat-mekanik/single/drift-away/), [Senseless](https://freemusicarchive.org/music/beat-mekanik/single/senseless/) by JMHBM (Beat Mekanik), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Converted to OGG. Keep this credit as long as you use the songs.

## Images

In-game screenshots, resized for the script.

| Files | By | License |
|---|---|---|
| `background` | Rockstar Games | Official GTA V image, all rights reserved. Not covered by this license |
| `showroom` | [Dzokii](https://www.flickr.com/photos/dzokiii/19655741578/) | CC BY 2.0 |
| `police`, `meet` | [K2NK](https://www.flickr.com/photos/k2nk/31871676173/) | CC BY 2.0 |
| `housing`, `beach`, `pier` | [Noncom_](https://www.flickr.com/photos/183802147@N04/50125910892/) | CC0 |
| `freeway`, `race`, `sunset`, `hills`, `coast`, `forest` | [NSTWNR](https://www.flickr.com/photos/nastywinn3r/42155699854/) | CC BY-SA 2.0 |

[CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/). Keep this table if you keep the images.

## License

Copyright (C) 2026 Coast Scripts. The code is released under GPL-3.0, see [LICENSE](LICENSE).

You can use and edit it on your server. If you share it, edited or not:

- keep the Coast Scripts name and this notice (GPL-3.0 section 7b)
- mark edited versions as changed and do not present the script as your own work (section 7c)
- share the full source under GPL-3.0, without escrow or obfuscation

The license does not cover the Coast Scripts name and logo (section 7e). The songs and images have their own licenses, listed above.

## Credits

Icons by Font Awesome Free (CC BY 4.0). Typeface: Plus Jakarta Sans (OFL).
