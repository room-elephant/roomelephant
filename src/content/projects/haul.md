---
title: Haul
seoTitle: "Haul: Docker Hub and ghcr.io pull count badge for GitHub"
tagline: All your Docker pulls in one badge.
description: A README badge that adds up your image's pulls from Docker Hub and the GitHub Container Registry, and runs for free on GitHub.
started: 2026-12-28
stack: [JavaScript, GitHub Actions, GitHub Pages]
category: DeveloperApplication
runsOn: GitHub Actions
repo: room-elephant/haul
links:
  - label: Use this template
    url: https://github.com/new?template_owner=room-elephant&template_name=haul
  - label: Live demo
    url: https://haul.roomelephant.com/
socialImage: ../../assets/projects/haul-social.png
socialImageAlt: "Pluck's 1,008 pulls from Docker Hub and 107 from ghcr.io, added up in a badge that says docker/ghcr pulls 1.1k"
quickstart:
  label: List your images in projects.json
  code: |-
    {
      "pluck": {
        "name": "Pluck",
        "dockerHub": "roomelephant/pluck",
        "ghcr": "room-elephant/pluck/pkgs/container/pluck",
        "link": "https://roomelephant.com/projects/pluck/"
      }
    }
features:
  - title: Counts every source
    text: Reads your pulls from Docker Hub and from ghcr.io, which has no badge or API of its own for them.
  - title: One badge
    text: Adds them up, so your README shows all your pulls and not half of them.
  - title: No server
    text: A GitHub Action updates the counts every 6 hours, and GitHub Pages serves the badges.
  - title: See it grow
    text: Get a page with every project, its count on each registry and a graph over time.
  - title: Keeps working
    text: If a registry doesn't answer, the badge keeps its last number instead of showing an error.
order: 7
tags: [docker, github-actions, badges, javascript]
---

Haul makes a badge with the total pulls of your Docker image. It adds up Docker Hub and the GitHub Container Registry (ghcr.io), or shows just the one you use.

You run your own copy: a small public repository on GitHub that updates itself. The [live demo](https://haul.roomelephant.com/) is the one behind the badges of [Porthole](/projects/porthole/), [Pluck](/projects/pluck/) and [ElephLink](/projects/elephlink/).

## 🏃 Quick start

1. [Create a public repository from the template](https://github.com/new?template_owner=room-elephant&template_name=haul).
2. In **Settings → Pages**, under **Source**, choose **GitHub Actions**. Then open the failed run in the **Actions** tab and re-run it: it started before Pages was on.
3. Replace the projects in `projects.json` with yours and commit.
4. Open `https://<you>.github.io/<repository>/` and copy the code of each badge to your README.

There is nothing to install, and GitHub Actions and Pages are free for public repositories.

## ⚙️ Configuration

Each project in `projects.json` has a key, which names its badge (`pluck` becomes `pluck.svg`), and these fields:

| Field       | Description                                                                                                                                             |
|-------------|---------------------------------------------------------------------------------------------------------------------------------------------------------|
| `name`      | The name shown on the page.                                                                                                                             |
| `dockerHub` | The image on Docker Hub, such as `roomelephant/pluck`.                                                                                                  |
| `ghcr`      | The path of the package's page on GitHub, such as `room-elephant/pluck/pkgs/container/pluck`.                                                           |
| `link`      | Where a click on the badge goes. Leave it out for just an image.                                                                                        |
| `badge`     | How the badge looks, such as `{ "color": "orange", "style": "flat-square" }`. Takes any option of [Shields.io](https://shields.io/badges/static-badge). |

A project needs a `name` and at least one of `dockerHub` and `ghcr`. Haul checks the file before it does anything else, and tells you what to fix.

## 🔢 What it counts

The badge shows every pull since the image was first published, of all its versions. That includes updates and automated pulls, as on Docker Hub, so read it as how often the image was pulled, not as how many people use it.

GitHub has no API for its count, so Haul reads it from the package's page. If GitHub changes that page, the badge keeps its last number until Haul is updated.

The graphs start on the day you set Haul up, because Docker Hub doesn't share past counts.

## 🎯 Scope

Haul reads public images on Docker Hub and ghcr.io. A copy doesn't get later changes to Haul by itself.
