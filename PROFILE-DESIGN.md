# After Hours

The robot on the desk is a pixel-art interpretation of my [2019 Arduino project](https://github.com/lakshyatyagi24/Bot-using-Keypad). The profile carries it from the desk to the second cassette and then onto the Coffee Run board.

## At the workbench

The banner combines an original AI-generated illustration with CSS animations for the night sky, the lamp, the bot and the computer. The CRT quietly shows a keypad sequence. The tape labels use outlined Caveat lettering and Barlow Condensed. Each cassette is a separate image inside a standard repository link.

Coffee Run uses the commands from [the sketch](https://github.com/lakshyatyagi24/Bot-using-Keypad/blob/master/BOT_KEYPAD.ino), with one square per forward command and quarter turns for the puzzle. The three programs are simulated in [coffee-run.mjs](scripts/coffee-run.mjs). Each GitHub disclosure opens the corresponding SVG replay. All key outcomes are available as stills and text, including a clue for visitors who prefer reduced motion.

## The city

The [skyline index](CITY.md) lists the towers in the same order as the picture. [The renderer](scripts/skyline.mjs) draws them from real public repository metadata. [The refresh job](.github/workflows/mission-control.yml) runs on the default branch after installation, on relevant code changes, on request and daily at 04:23 UTC. It attempts a commit only when output changes. A failed request leaves the previously committed skyline intact.

The guestbook uses public GitHub issues. Each distinct human account with an open issue starting with `[Guestbook]` contributes one lantern, up to 24 visible lights. The total includes all eligible visitors. Names, messages, issue numbers and account IDs never go into the artwork or generated files. Public notes are visible in the issue tracker. To leave the skyline, close your open guestbook notes.

## Local development

Use Node.js 20 or later. The scripts use only built-in modules.

```sh
node --test scripts/studio.test.mjs
node scripts/coffee-run.mjs
node scripts/refresh.mjs
```

The first command runs offline tests. The second regenerates the four puzzle scenes. The last reads public GitHub metadata and refreshes the skyline, index and totals. It accepts the standard `GITHUB_TOKEN` environment variable. Scheduled updates require Actions with read access to issues and permission to commit the generated files.

## Inspiration

The earlier Mission Control version drew on these 19 public profiles. The After Hours artwork, cassette layouts, keypad puzzle and repository skyline were created for this profile. The original research started with [Awesome GitHub Profile README](https://github.com/abhisheknaiidu/awesome-github-profile-readme).


| Profile | Pattern observed | Adaptation |
|---|---|---|
| [Abhishek Naidu](https://github.com/abhisheknaiidu/abhisheknaiidu) | Automatically updated development activity | Daily public signal rather than simulated or secret data |
| [Simon Willison](https://github.com/simonw/simonw) | Recent releases and activity columns | Make real projects easy to find |
| [Michael Hoffmann](https://github.com/Mokkapps/mokkapps) | Visual product showcase | Present work as a navigable shelf |
| [Athul Cyriac Ajay](https://github.com/athul/athul) | Recent writing and activity | Use genuine public sources, not manufactured content |
| [Gautam Krishna R](https://github.com/gautamkrishnar/gautamkrishnar) | Casual tone with automatic blog sections | Human voice plus refresh automation |
| [Tw93](https://github.com/tw93/tw93) | Projects and current release highlights | Lead with shippable work |
| [Stanley Lim](https://github.com/Spiderpig86/Spiderpig86) | Professional identity and clear contact links | Keep navigation easy |
| [Tim Burgan](https://github.com/timburgan/timburgan) | Community participation through GitHub | Original incident-response challenge |
| [Marc](https://github.com/marcizhu/marcizhu) | Open interactive chess tournament | Choices with outcomes and a native discussion route |
| [Anmol Pratap Singh](https://github.com/anmol098/anmol098) | Personality, role, links and dynamic elements | Mix engineering context with a playful premise |
| [Redowan Delowar](https://github.com/rednafi/rednafi) | Recent writing and concise identity | Skills and values without a giant badge wall |
| [Anurag Hazra](https://github.com/anuraghazra/anuraghazra) | Custom hero, technology and open-source identity | Custom self-contained hero |
| [Jonah Lawrence](https://github.com/DenverCoder1/DenverCoder1) | Animated typing-style introduction | Subtle local SVG animation with reduced-motion support |
| [Jacob Colvin](https://github.com/MacroPower/MacroPower) | Engineering roles and transparent data cards | Public-only repository metrics |
| [Andrew Novac](https://github.com/novatorem/novatorem) | Dynamic personal widget | Live signal adapted to engineering instead of media |
| [Jhey Tompkins](https://github.com/jh3y/jh3y) | Animated central visual | Lightweight original visual language |
| [Nate Moore](https://github.com/natemoo-re/natemoo-re) | Values, narrative and selected work | Distinct engineering philosophy |
| [Christian Petersen](https://github.com/fnky/fnky) | Retro aesthetic and guestbook | Purposeful terminal framing and guestbook issue |
| [Livio Brunner](https://github.com/BrunnerLivio/BrunnerLivio) | Personal homepage aesthetic and guestbook | Community invitation using a native GitHub issue form |
