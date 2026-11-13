# Projects

<Callout type="note" title="Philosophy">
  I build tools to solve my own problems. Usually, that involves automation, data organization, or simple quality-of-life improvements.
</Callout>

## Active Development

### Anki Automation Tool
**Automated Flashcard Generation CLI**

A command-line tool that converts markdown notes into Anki flashcards using LLMs. It solves the friction of manually creating cards, allowing me to focus on learning rather than data entry.

*   **Stack**: Python, OpenAI API, AnkiConnect
*   **Status**: <span style={{color: "var(--primary)"}}>v1.0 Released</span>

```bash
# Example usage
anki-tool generate --input notes.md --deck "Advanced Systems"
```

---

### Obsidian QR Codes
**Printable QR codes that open Obsidian notes**

A small web app that generates printable QR codes linking directly to notes in an Obsidian vault via the `obsidian://` URI scheme. Stick a code on a shelf, box, or binder, scan it, and jump straight to the note that describes what's inside. It supports both the core `obsidian://open` link and the [Advanced URI](https://github.com/Vinzent03/obsidian-advanced-uri) plugin format (which works around a mobile bug where a backgrounded app reopens the last-used note), and lays the codes out as a labeled grid sized for legal paper. Everything is stored in the browser's localStorage, so nothing leaves your machine.

*   **Stack**: Vanilla JavaScript, HTML, CSS, [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator), GitHub Pages
*   **Status**: <span style={{color: "var(--primary)"}}>Live</span>
*   **Links**: [Try it](https://mgeraci19.github.io/obsidian-qr/) · [Source](https://github.com/Mgeraci19/obsidian-qr)

```
obsidian://advanced-uri?vault=<vault>&filepath=<note>
```

---

### Scriptionary
**A multiplayer word and drawing game**

A browser game for 2 to 8 players that mixes a tile word game with a drawing game. Each player finds words with their tiles, the active player draws one of them, and the other players guess it. It works on phones and needs no account: one player creates a room and shares the code.

*   **Stack**: TypeScript, React, Cloudflare Workers, Durable Objects
*   **Status**: <span style={{color: "var(--primary)"}}>Live</span>
*   **Links**: [Play it](https://game.mikegeraci.me)

---

## TODO - Add other projects
