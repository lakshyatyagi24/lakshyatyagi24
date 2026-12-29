<picture>
  <img src="assets/mission/hero.svg" width="100%" alt="Lakshya Tyagi — Engineering leader, systems architect and product builder">
</picture>

<p align="center">
  <a href="https://www.linkedin.com/in/lakshyatyagi24/">LinkedIn</a> ·
  <a href="https://dev.to/lakshyatyagi24">DEV</a> ·
  <a href="https://x.com/LakshyaTyagi24">X</a> ·
  <a href="https://github.com/lakshyatyagi24?tab=repositories">Repositories</a> ·
  <a href="#the-incident-room">Play the incident challenge</a>
</p>

# I like making complicated things feel simple.

I'm **Lakshya Tyagi**, an engineering leader and hands-on builder in India. My favourite problems sit where backend architecture, distributed systems, AI products and real business outcomes collide.

I went from wiring up robots in college to building fintech platforms, leading voice-AI engineering, and working on AI-powered marketing technology. I enjoy taking a fuzzy idea, finding its smallest useful version, and turning it into something people can actually use.

> **My engineering bias:** simple architecture first, evidence before optimisation, reliability by design, and automation wherever it saves people from repetitive work.

## Mission control

| Current focus | What I bring |
| :--- | :--- |
| AI-powered products and automation | Engineering leadership and hands-on delivery |
| Distributed systems and system design | Node.js, TypeScript, Python and APIs |
| Lean founder experiments | PostgreSQL, Redis, queues and observability |
| Product growth and developer experience | Turning ideas into pragmatic, operable systems |

<img src="assets/mission/architecture.svg" width="100%" alt="Clarify outcomes, design data and failure contracts, deliver safely, operate, then use evidence to improve the design">

## The workbench

Four things you can actually open. No hypothetical portfolio projects.

| Project | What it explores |
| :--- | :--- |
| [**Voice Assistant Starter Kit**](https://github.com/lakshyatyagi24/voice-assistant-starter-kit) | A Python starting point for building voice-assistant experiences. |
| [**CodeShare Analytics Backend**](https://github.com/lakshyatyagi24/am4-codeshare-analytics-backend) | A TypeScript analytics backend project. |
| [**Keypad-controlled Robot**](https://github.com/lakshyatyagi24/Bot-using-Keypad) | The 2019 hardware project that got me building things beyond the screen. |
| [**Traffic Control System**](https://github.com/lakshyatyagi24/Traffic-Control-System) | An early hands-on experiment in automated traffic control. |

[Browse all public repositories ↗](https://github.com/lakshyatyagi24?tab=repositories)

## The incident room

<img src="assets/mission/incident.svg" width="100%" alt="Simulated incident: 4× traffic, rising queue depth and downstream HTTP 429 rate limits">

**You're the on-call engineer.** An AI service takes 4× its usual traffic; latency spikes, queue depth grows and a downstream provider begins returning rate-limit errors. What do you do first?

<details>
<summary><strong>A · Double the worker count immediately</strong></summary>

**Result: pressure multiplies.** More concurrency can saturate the same downstream dependency and amplify retries. Scale only after identifying the limiting resource and its capacity.

</details>
<details>
<summary><strong>B · Apply backpressure and inspect the bottleneck</strong></summary>

**Result: the system stabilises.** Protect the dependency with bounded concurrency, respect rate-limit hints, queue or shed lower-priority work, and inspect traces and queue age. Restore capacity incrementally.

</details>
<details>
<summary><strong>C · Retry every failed request as fast as possible</strong></summary>

**Result: a retry storm.** Unbounded, synchronised retries compete with legitimate work. Use capped exponential backoff with jitter, retry budgets, deadlines and idempotency.

</details>

<details>
<summary><strong>Bonus round · A cached value is stale after an update. What's your strategy?</strong></summary>

Start with the required consistency guarantee. For cache-aside, write to the database, invalidate or version cache keys after commit, and use a bounded TTL as a safety net. If a customer must read their own write immediately, bypass the cache or validate the version on that path. A distributed lock is not a substitute for defining consistency.

</details>

[Submit your architecture decision or a better trade-off](https://github.com/lakshyatyagi24/lakshyatyagi24/issues/new?template=architecture-challenge.yml)

## Terminal: explore my history

<details open>
<summary><strong><code>whoami</code></strong> — the short version</summary>

Engineering manager by role; curious developer by habit. I like designing APIs, debugging bottlenecks, mentoring engineers, turning messy requirements into decisions, and shipping tools with a small team or on my own.

</details>
<details>
<summary><strong><code>git log --career</code></strong> — the longer version</summary>

| Era | What changed |
| :--- | :--- |
| **2019** | Started putting college hardware and software projects on GitHub. |
| **2021–2024 · Synoriq** | Grew from trainee into a senior software engineer, working on backend platforms in fintech and e-governance. |
| **2024–2025 · LiaPlus AI** | Moved into technology leadership and helped take a real-time voice platform from design to launch. |
| **2025–2026 · Geta AI Labs** | Led engineering across AI-powered communication and agent platforms. |
| **Now** | Building at the intersection of AI, product engineering, marketing technology and automation. |

</details>
<details>
<summary><strong><code>cat /etc/engineering-values</code></strong> — decisions I optimise for</summary>

- **Reliability:** SLOs, safe deploys, rollback paths and useful alerts.
- **Clarity:** explicit data ownership, contracts, trade-offs and small PRs.
- **Performance:** profile before tuning, remove waste, measure end-to-end.
- **Teams:** context over control, honest feedback and sustainable ownership.
- **Products:** make the workflow easier, not just the technology fancier.

</details>
<details>
<summary><strong><code>ls ~/learning</code></strong> — what I'm exploring</summary>

Distributed consensus · consistency models · event-driven systems · caching · rate limiting · cloud infrastructure · system observability · LLM/agent architecture · AI automation · solo-founder product strategy.

</details>

## Public GitHub signal

<a href="https://github.com/lakshyatyagi24?tab=repositories">
  <img src="assets/mission/signal.svg" width="100%" alt="Public repository summary, calculated from owned non-fork public repositories and their GitHub metadata">
</a>

The signal card uses only publicly visible repository metadata. It refreshes through GitHub Actions; it intentionally does not report private work or manufacture activity. [See the updater](scripts/update_mission_control.py).

## Let's build something worth shipping.

I'm interested in conversations about backend architecture, performance, developer productivity, AI systems and the messy reality of moving products from an idea to production.

[**Connect on LinkedIn**](https://www.linkedin.com/in/lakshyatyagi24/) · [**Ask a technical question**](https://github.com/lakshyatyagi24/lakshyatyagi24/issues/new?template=architecture-challenge.yml) · [**Sign the guestbook**](https://github.com/lakshyatyagi24/lakshyatyagi24/issues/new?template=guestbook.yml)

<sub>Made for real conversations, not a badge collection. Source and refresh logic live in this repository.</sub>
