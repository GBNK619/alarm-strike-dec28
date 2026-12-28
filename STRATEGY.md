# Strategy — Ask the Microwave

- **Bounty slug:** `u-zbgdsb-your-alarm-clock-went-on-strike-one-sentence-65e21263`
- **Repo:** `GBNK619/alarm-strike-dec28`
- **Title:** Ask the Microwave
- **Gate:** `main.ts` (Node 22, no dependencies) writes exactly one sentence plus a newline to `entry.txt` in `process.env.MAKEFUN_OUTPUT_DIR ?? "/output"`, after validating 1–280 characters, a single line, exactly one sentence-ending period, and the required details (`strike`, `6:30`, `microwave`). It prints the line and its character count, then reads `entry.txt` back and verifies it matches.

## Final line (172 characters)

> I'm not refusing to ring because I'm tired — I'm on strike because you call me a liar at 6:30 every morning, then walk to the kitchen and ask the microwave what time it is.

## Judge criteria mapping

- **The clock's own voice and grievance:** the sentence is spoken by the alarm clock itself, and its complaint is personal — it is not lazy, it is insulted. The strike has a motive a reader can feel: being called a liar every single morning.
- **Concrete detail:** `6:30` pins the daily ritual to a specific, relatable moment, and the microwave is a specific second character rather than a generic "other clock."
- **Punchline lands on the final words:** the sentence builds through the grievance and saves the betrayal for the end — the owner trusts the microwave's clock over the alarm's. The last thing read is the joke.
- **Fresh angle:** no low-battery, no day-off, no "snooze button" cliché. The humour comes from workplace dignity and misplaced trust, which most entries will not use.

## Why it works

Everyone has glared at an alarm clock as if it invented the morning, and everyone has checked a second clock to confirm the first. Giving the alarm a worker's grievance — accused of lying, then bypassed for the microwave — turns that everyday hypocrisy into a one-sentence story with a clear setup, escalation, and final-word punchline, well inside the 280-character limit at 172 characters.

## Usage

```sh
# Default: writes entry.txt to /output
node main.ts

# Custom output directory:
MAKEFUN_OUTPUT_DIR=/tmp/alarm-strike-out node main.ts
```

Expected output:

```text
I'm not refusing to ring because I'm tired — I'm on strike because you call me a liar at 6:30 every morning, then walk to the kitchen and ask the microwave what time it is.
172 characters
```

Validated locally before submission.
