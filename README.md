<img src="assets/studio/after-hours.svg" width="100%" alt="Lakshya Tyagi at dusk in Pune. A little wheeled robot sits beside a computer with a clue on its screen.">

<p align="center">
  <a href="https://www.linkedin.com/in/lakshyatyagi24/">LinkedIn</a> &nbsp;·&nbsp;
  <a href="https://dev.to/lakshyatyagi24">DEV</a> &nbsp;·&nbsp;
  <a href="https://x.com/LakshyaTyagi24">X</a> &nbsp;·&nbsp;
  <a href="#drive-my-first-robot">Play Coffee Run</a> &nbsp;·&nbsp;
  <a href="#pune-after-hours">Light a lantern</a>
</p>

I'm **Lakshya**, an engineering manager in Pune. In college I used a 4×4 keypad to tell a robot where to go. A few years later I was building voice agents you could talk to on the phone.

These days I build AI tools for marketing teams. I still write backend code, and I like finding the one slow query that made everyone want another server.

**Pick a tape to open the code.**

<p align="center">
<a href="https://github.com/lakshyatyagi24/voice-assistant-starter-kit" title="A · Voice Assistant Starter Kit"><img src="assets/studio/voice.svg" width="32%" alt="Voice AI, Python"></a>
<a href="https://github.com/lakshyatyagi24/Bot-using-Keypad" title="B · Keypad-controlled robot"><img src="assets/studio/keypad.svg" width="32%" alt="Keypad Bot, Arduino"></a>
<a href="https://github.com/lakshyatyagi24/am4-codeshare-analytics-backend" title="C · CodeShare Analytics Backend"><img src="assets/studio/codeshare.svg" width="32%" alt="CodeShare, TypeScript"></a>
</p>

<details>
<summary><b>Liner notes</b> · What's on each tape?</summary>

- **[Voice AI](https://github.com/lakshyatyagi24/voice-assistant-starter-kit/tree/main/backend)** pairs speech recognition with a language model and speech synthesis. The interesting part is how long the caller has to wait for the first word.
- **[Keypad Bot](https://github.com/lakshyatyagi24/Bot-using-Keypad/blob/master/BOT_KEYPAD.ino)** maps keys to two motors. One wheel keeps turning while the other stops. That's the trick behind a turn.
- **[CodeShare](https://github.com/lakshyatyagi24/am4-codeshare-analytics-backend/tree/main/src)** is a look at the early pieces of a NestJS backend, including the data source, user entity and first migration.

**Bonus track** · My [traffic controller](https://github.com/lakshyatyagi24/Traffic-Control-System) used four ultrasonic sensors and four servos to decide which lane should move.

</details>

<details>
<summary><b>Side B</b> · How I got here and how I lead</summary>

At **Synoriq**, I went from trainee to senior engineer building fintech and e-governance backends. At **LiaPlus AI**, I led a team taking a voice platform from design to launch. I later led engineering on messaging and AI agents at **Geta AI Labs**. Now I work on marketing technology and build small products on the side.

My usual tools are **Node.js, TypeScript, Python, PostgreSQL and Redis**. Before a team ships a change, I want us to know who owns it, what we'd see if it failed, and how we'd roll it back.

<img src="assets/mission/architecture.svg" width="100%" alt="My design loop starts with the outcome, defines data and failure contracts, ships a small change, then feeds production evidence into the next design.">

</details>

<details>
<summary><b>Take the on-call shift</b> · A two-minute system design challenge</summary>

A voice service gets four times its usual traffic. The queue keeps growing, and the speech provider is returning HTTP 429. What do you try first?

<img src="assets/mission/incident.svg" width="100%" alt="Simulated traffic spike, rising queue depth and downstream rate limits.">

<details>
<summary>Double the worker count</summary>

Every new worker calls the same rate-limited provider. Check the provider's quota and the age of the oldest queued request before adding concurrency.

</details>

<details>
<summary>Limit concurrent calls and inspect the queue</summary>

I'd start here. Honour the provider's retry delay, pause background jobs, and reserve capacity for active calls. Watch queue age and time to first audio before increasing concurrency again.

</details>

<details>
<summary>Retry each failed call immediately</summary>

Those retries consume capacity the next caller needs. Cap retries, add jitter, and drop work that's already past the caller's deadline.

</details>

<details>
<summary>Bonus round · What if a customer reads stale data after an update?</summary>

First decide how fresh the read must be. If customers must immediately see their own changes, read from the primary or verify the version on that path. For less sensitive reads, invalidate the cache after commit and keep a bounded TTL as a fallback.

</details>

[Share another approach](https://github.com/lakshyatyagi24/lakshyatyagi24/issues/new?title=%5BArchitecture%5D%20Voice%20queue%20incident&body=My%20first%20move%20would%20be%20)

</details>

## Drive my first robot

<img src="assets/studio/coffee-board.svg" width="100%" alt="Coffee Run. Six columns A to F, rows 1 to 3 from the top. Start A3 facing right. Get to F1. Avoid D1, B2, F2 and D3.">

The bot starts **facing right**. Get it to the cold coffee without hitting anything. Each `U` moves one square, `L` and `R` turn in place, and `S` stops. **Open a program to watch it run.**

<details>
<summary><kbd>1</kbd> &nbsp; <code>U U L U U R U U U S</code></summary>

<img src="assets/studio/coffee-amber.svg" width="100%" alt="Tape jam. The bot turns right one row too late and drives into the cassette at D1.">

You found my mixtape. Try turning right one square earlier.

</details>

<details>
<summary><kbd>2</kbd> &nbsp; <code>U U L U R U U L U R U S</code></summary>

<img src="assets/studio/coffee-violet.svg" width="100%" alt="Coffee secured. The bot takes the middle gap, turns north at E2, then turns right and stops on F1.">

**Coffee secured.** Here's the [original robot demo from 2019](https://github.com/lakshyatyagi24/Bot-using-Keypad/blob/master/BOT_KEYPAD.mp4) and [the Arduino sketch that drove it](https://github.com/lakshyatyagi24/Bot-using-Keypad/blob/master/BOT_KEYPAD.ino).

</details>

<details>
<summary><kbd>3</kbd> &nbsp; <code>U U L U R U U U L U S</code></summary>

<img src="assets/studio/coffee-mint.svg" width="100%" alt="Fern ahead. The bot drives into the plant at F2 before its second left turn.">

The plant gets the coffee. Turn left just before the last column.

</details>

<details>
<summary>Need a hint?</summary>

The computer in the banner gives away the answer every few seconds. If you prefer a still clue, take the gap between the cassette and the keyboard.

</details>

## Pune after hours

<a href="CITY.md"><img src="assets/studio/pune.svg" width="100%" alt="A pixel-art Pune skyline at dusk. Each tower is one of my public projects. Open the city guide for the full list."></a>

<!-- skyline:begin -->
**52** repos  ·  **20** stars  ·  **31** forks
<!-- skyline:end -->

Each tower is a public repo, oldest on the left. Height comes from repo size, and the windows take their colour from the main language. [Find a building](CITY.md)

[**Light a lantern**](https://github.com/lakshyatyagi24/lakshyatyagi24/issues/new?title=%5BGuestbook%5D%20Hello%20from%20the%20skyline&body=Hi%20Lakshya%21%20%0A%0A) by leaving a public guestbook note. The skyline refreshes daily. One open note per person counts, with up to 24 lanterns on screen.

[Read the guestbook](https://github.com/lakshyatyagi24/lakshyatyagi24/issues?q=is%3Aissue%20is%3Aopen%20%22%5BGuestbook%5D%22%20in%3Atitle) &nbsp;·&nbsp; [Browse my repos](https://github.com/lakshyatyagi24?tab=repositories) &nbsp;·&nbsp; [How this profile works](PROFILE-DESIGN.md)
