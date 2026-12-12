# #16 NATO Alphabet (Beginner)

Built by MITHAIGHAR TOUFIQ

Convert text to NATO phonetic spelling, decode NATO words back to text, browse the chart, and take a quiz.

## Features
- Text to NATO (letters and digits, spaces shown clearly), copy-to-clipboard, and speak-aloud using the device voice
- Reverse lookup: type NATO words, get the decoded text, with unknown words flagged (accepts Alfa/Alpha, Juliett/Juliet, Xray/X-ray)
- Full alphabet + digits chart with pronunciation guide; tap a card to hear it
- Quiz mode: both directions (letter to word, word to letter), score, streak and persistent best streak

## How to run
Double-click `index.html`. Works offline via `file://` (speech uses the device's built-in voice).

## Tech
Single self-contained HTML file, inline CSS + vanilla JavaScript, Web Speech API, localStorage for best streak.

## Honest limitations
- Speech quality/availability depends on the browser and device; the converter works fully without it.
- Only A-Z and 0-9 have NATO words; punctuation is passed through unchanged.
