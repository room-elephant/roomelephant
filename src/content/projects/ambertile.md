---
title: Ambertile
seoTitle: "Ambertile: Claude Code session manager for the macOS menu bar"
tagline: Know which Claude Code session needs you.
description: A Claude Code plugin and macOS menu bar app that shows all your sessions in one place, and tells you when one is waiting for you.
started: 2026-12-17
stack: [Swift, Python, Claude Code hooks]
category: DeveloperApplication
runsOn: macOS
repo: room-elephant/ambertile
logo: ../../assets/projects/ambertile.svg
cover: ../../assets/projects/ambertile-demo.webp
coverAlt: "The Ambertile panel open from the macOS menu bar over a terminal, listing the Claude Code sessions that need you, are running or are idle"
socialImage: ../../assets/projects/ambertile-preview.png
socialImageAlt: "Ambertile notifications and its menu bar panel, showing two Claude Code sessions that need you"
quickstart:
  label: Run in Claude Code, one at a time
  code: |-
    /plugin marketplace add room-elephant/ambertile
    /plugin install ambertile@ambertile-marketplace
features:
  - title: All your sessions in one place
    text: See what each one is doing across your repos and apps, with the ones that need you first.
  - title: Opens in your terminal
    text: Click a session to go straight to its tab in iTerm, Terminal or a JetBrains IDE, or its window in VS Code.
  - title: See your limits
    text: Keep your 5-hour and 7-day usage in the menu bar, and see when you'd run out at the rate you're going.
  - title: Never lose a session
    text: Closed the tab or crashed? Resume it in the right folder, and pin the ones you want for later.
  - title: In the menu bar or browser
    text: Use the macOS app, or skip it and keep the same sessions open on a page in your browser.
featured: true
order: 1
tags: [swift, python, macos, claude-code, ai]
---

When you run several Claude Code sessions at once, one of them is often stuck on a permission prompt in a tab you aren't looking at. Ambertile keeps them all in one list, with the ones that need you first.

## 🏃 Quick start

You need a Mac, Claude Code 2.1.335 or later, and Apple's command line tools. If you don't have the tools, run `xcode-select --install` in a terminal. Linux and Windows aren't supported.

### 1. Install the plugin

In Claude Code, run these one at a time:

```
/plugin marketplace add room-elephant/ambertile
```

```
/plugin install ambertile@ambertile-marketplace
```

Then run `/reload-plugins` there, and in every other session that is open.

### 2. Put it in your menu bar

This builds the app on your Mac and opens it. It needs macOS 14.5 or later.

```
/ambertile:app
```

Every session then shows up by itself, including those that were already open.

## 🌐 Without the app

The app is optional. Skip the second step and run `/ambertile:dashboard` to get a link to the same sessions on a page in your browser. The page updates itself, and the tab's title counts the sessions that need you.

![The Ambertile page in a browser, with two sessions that need you listed first, followed by the running and idle ones](../../assets/projects/ambertile-dashboard.png)

Notifications, going to a session's tab and Claude's limits need the app.

## 🚦 What a session can be

| State         | Meaning                                                                           |
|---------------|-----------------------------------------------------------------------------------|
| **Waiting**   | It can't go on without you, such as when it needs your permission.                |
| **Asked you** | It finished its turn with a question.                                             |
| **Running**   | It is working right now.                                                          |
| **Idle**      | It is at its prompt and nothing is pending. If its last turn failed, it says why. |
| **Ended**     | It was quit, cleared or crashed, and you can resume it.                           |

Closing a terminal tab doesn't always stop Claude. A session that still runs without one is listed under **Left running**, where you can stop it or resume it.

## ⏳ Claude's limits

The app can also show how much of your 5-hour and 7-day limits you have used, as circles next to the icon. Click them in the panel to see when each limit resets. At 90% a circle turns red and you get a notification.

This is off until you turn it on in Settings, and needs a Claude subscription that reports its limits. Claude Code only gives them to its status line, so the app adds a step of its own there and then runs the status line you already had. Turning the setting off puts yours back.

## 🔒 Your data

- **It stays on your Mac.** The plugin and the app make no network requests, unless you turn on usage credits in the app. That sends your Claude Code login to Anthropic, and nothing about your sessions.
- **Watching your sessions uses no tokens.** Small scripts do it, never a model.
- **What is saved** is each session's name, folder and branch, what it is doing, the start of your last prompt and the question Claude asked. It is all in `~/.claude/ambertile-data`.
- **Commands are never shown,** only Claude's description of them, as a command may hold a secret.

The [guide](https://github.com/room-elephant/ambertile/blob/main/docs/guide.md) covers the settings, pinned sessions and what to do when something doesn't work. The [README](https://github.com/room-elephant/ambertile#uninstall) explains how to uninstall it.

Ambertile isn't made by Anthropic.
