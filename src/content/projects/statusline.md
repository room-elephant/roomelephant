---
title: statusline.sh
seoTitle: "Claude Code status line with cost, context and usage limits"
tagline: See what Claude Code is doing, and what it costs.
description: A status line for Claude Code, in a single bash script, that shows your branch, model, context, spending and usage limits while you work.
started: 2026-06-11
stack: [Bash, jq, Claude Code CLI]
category: DeveloperApplication
runsOn: macOS, Linux, Windows (WSL)
repo: room-elephant/statusline.sh
cover: ../../assets/projects/statusline-cover.png
coverAlt: "The parts of the statusline.sh status line for Claude Code: project and branch, model and context, usage limits, cost and pace, and MCP servers"
quickstart:
  label: Install it
  code: |-
    curl -fsSL \
      https://raw.githubusercontent.com/room-elephant/statusline.sh/main/install.sh \
      | bash
features:
  - title: See limits coming
    text: Your 5-hour and weekly usage turn from green to orange at 50% and to red at 80%, with the time the 5-hour limit resets.
  - title: Know if you'll make it
    text: Works out from your average rate whether each limit will last until it resets, or when you'll run out.
  - title: Know when it's your turn
    text: Tells you if Claude is thinking, running a tool or waiting for you.
  - title: Keep your bearings
    text: Folder, branch, uncommitted changes and language version, so you know which terminal is which.
  - title: One file to install
    text: A bash script that only needs jq. No npm, no Python, and you can turn off the parts you don't want.
order: 4
tags: [bash, claude-code, ai, cli]
---

statusline.sh adds a line under the Claude Code prompt with the things you would otherwise stop to look up: where you are, what Claude is doing, how full the context is and what the session has cost so far.

## 🏃 Quick start

You need `bash` 3.2 or newer (the one that comes with macOS works) and [`jq`](https://jqlang.org), on macOS or Linux. On Windows, use WSL.

```bash
curl -fsSL https://raw.githubusercontent.com/room-elephant/statusline.sh/main/install.sh | bash
```

Then restart Claude Code or open a new session.

The installer saves the script to `~/.claude/statusline.sh` and adds it to `~/.claude/settings.json`, keeping a backup of your settings. If you already have a different status line, it leaves your settings alone and prints what to change.

Or let Claude Code do it, by pasting this into a session:

```text
Install the statusline from https://github.com/room-elephant/statusline.sh: read install.sh first, then run it.
```

### Manual install

```bash
curl -fsSL https://raw.githubusercontent.com/room-elephant/statusline.sh/main/statusline.sh -o ~/.claude/statusline.sh
chmod +x ~/.claude/statusline.sh
```

Then add this to `~/.claude/settings.json`:

```json
{
  "statusLine": {
    "type": "command",
    "command": "~/.claude/statusline.sh",
    "padding": 0
  }
}
```

## 👀 What it shows

| Part         | Example                               | Meaning                                                                                                                    |
|--------------|---------------------------------------|----------------------------------------------------------------------------------------------------------------------------|
| Path and git | `~/w/payments-api ⎇ PAYM-1234 ●2✚1?3` | Folder, branch or its ticket ID, and counts of staged `●`, unstaged `✚` and untracked `?` files.                           |
| Language     | `java 21`                             | Java, Node, Go, Rust or Python, with the version found in the project's files.                                             |
| Model        | `◆ Opus 5.6 high`                     | The active model and its effort level.                                                                                     |
| Context      | `███░░░░░ 38%`                        | How full the context window is.                                                                                            |
| Activity     | `running`                             | `waiting`, `running` or `thinking`.                                                                                        |
| 5-hour limit | `◑ 42% · ↻ 16:13`                     | How much you have used and when it resets, on Pro and Max plans. On other plans, your monthly spend limit if there is one. |
| Weekly limit | `w 64%`                               | How much of your 7-day limit you have used, on Pro and Max plans.                                                          |
| Cost         | `$1.234`                              | Session total.                                                                                                             |
| Pace         | `◑ ↓ · w ✓`                           | Where each limit is heading. See below.                                                                                    |
| MCP servers  | `github · postgres`                   | The MCP servers used in this session.                                                                                      |

Limits appear after Claude's first reply. Anything else that isn't available is left out, except that the branch reads `no-git` outside a git repository.

### Pace

Pace assumes you keep using Claude at your average rate so far, and says where each limit will be when it resets:

| Sign            | Meaning                                                      |
|-----------------|--------------------------------------------------------------|
| `↓`             | You will have used less than 90%, so there is room to spare. |
| `✓`             | You will have used between 90% and 100%.                     |
| `out in 2d 15h` | You will run out before the reset, in about this long.       |

It stays hidden for the first 10% of each window, when there is too little to go on.

## ⚙️ Configuration

Everything is on by default. To turn something off, set it to `0` in `~/.claude/statusline.conf`. The file is separate from the script, so your choices survive an update:

```bash
# ~/.claude/statusline.conf
SHOW_WEEKLY=0
SHOW_ONLY_TICKET=0
```

| Setting            | Default | Description                                                                                   |
|--------------------|---------|-----------------------------------------------------------------------------------------------|
| `SHOW_DIRTY`       | `1`     | Counts of staged, unstaged and untracked files.                                               |
| `SHOW_ONLY_TICKET` | `1`     | If the branch name contains a ticket ID, like `PAYM-1234`, show only the ID.                  |
| `SHOW_TECH`        | `1`     | Language and version.                                                                         |
| `SHOW_ACTIVITY`    | `1`     | Waiting, running or thinking.                                                                 |
| `SHOW_COST`        | `1`     | Total session cost.                                                                           |
| `SHOW_LIMITS`      | `1`     | 5-hour limit and reset time, or monthly spend limit.                                          |
| `SHOW_WEEKLY`      | `1`     | Weekly limit.                                                                                 |
| `SHOW_PACE`        | `1`     | Pace of each limit shown.                                                                     |
| `SHOW_MCP`         | `1`     | MCP servers used in this session.                                                             |
| `FETCH_USAGE`      | `1`     | On macOS, ask Anthropic for your monthly spend when Claude Code reports no limits. See below. |
| `USAGE_TTL`        | `300`   | Minimum seconds between those requests.                                                       |

You can also change the language names, for example to an icon with `LABEL_JAVA="☕"`. The others are `LABEL_NODE`, `LABEL_GO`, `LABEL_RUST` and `LABEL_PYTHON`.

## 🔒 Your token and the network

The status line is built from what Claude Code passes to the script and from files on your machine, with one exception.

Claude Enterprise seats with usage-based billing get no limits from Claude Code. When limits are missing on macOS, the script reads your Claude Code token from the keychain and asks Anthropic's API for your monthly spend, which it shows in the currency you are billed in. This happens in the background, so the status line never waits for it. The token is not written to disk and does not appear in the process list.

That API endpoint is undocumented and may change. If it stops answering, the limit may be missing or out of date. Set `FETCH_USAGE=0` to turn the request off.

## 🧹 Uninstall

Remove the `statusLine` block from `~/.claude/settings.json`, then delete the script:

```bash
rm ~/.claude/statusline.sh
```
