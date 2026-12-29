# Mission Control — design rationale

This is a distinct, original profile concept, not a copy of any developer's README, branding, illustrations, or code. The former profile remains in Git history and its original assets have not been removed.

## Research

19 live profile README sources were successfully inspected on 29 Dec 2026, across creative, dynamic, professional, and interactive categories. Selection began with the [Awesome GitHub Profile README directory](https://github.com/abhisheknaiidu/awesome-github-profile-readme). These are observed patterns, not endorsements or rankings.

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

## How to preview and maintain

- The profile is a normal README: no JavaScript, iframes, third-party embeds, tracking pixels, or external image endpoints.
- The self-contained SVGs remain readable as static artwork if animation is disabled. Markdown sections carry essential information in readable text.
- Native details elements provide reveal-on-demand interactions. Issue forms are real GitHub interactions; they do not post anything merely by opening them.
- The action runs once daily at 04:23 UTC and can also be triggered manually. On the default branch, it regenerates a public-only SVG using GitHub's REST API and commits only a changed asset. The first successful run replaces the initial pending state. It does not count private repos, forks, or this profile repo. No personal token or third-party service is required; default repository workflow permissions must allow contents writes.
- If Actions is disabled or a fetch fails, the last successful card remains intact. The script can also be run locally with a test fixture.
- Links to public challenge and guestbook forms target the default branch and work when the new forms are merged and issues are enabled.
- The previous current-employer claim was retired. The updated copy does not publish private product names, private repository URLs, personal email, contact numbers, salary or employer-internal metrics.
