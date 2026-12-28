---
title: Pluck
seoTitle: "Pluck: hardlink Transmission downloads by label"
tagline: Label a torrent, find it in the right folder.
description: A small self-hosted service that watches Transmission for completed downloads and places them in the right folder, based on their label.
started: 2026-03-08
stack: [Go, Docker, Transmission RPC]
category: UtilitiesApplication
runsOn: Docker
repo: room-elephant/pluck
pulls: https://haul.roomelephant.com/pluck.json
links:
  - label: Docker image
    url: https://hub.docker.com/r/roomelephant/pluck
socialImage: ../../assets/projects/pluck-social.png
socialImageAlt: "The word Pluck in green block letters"
quickstart:
  label: Run it with Docker
  code: |-
    docker run -d \
      --name pluck \
      --restart unless-stopped \
      -e PLUCK_CLIENT_URL=http://YOUR_SERVER_IP:9091 \
      -e PLUCK_WATCH_DIR=/data/downloads/complete \
      -v ./config:/config \
      -v /data:/data \
      roomelephant/pluck:latest
features:
  - title: One rule per line
    text: Write a label and a folder in a text file, and every download with that label goes there.
  - title: No extra disk space
    text: Hardlinks by default, so a file sits in its new folder and keeps seeding for others without being stored twice.
  - title: Label now or later
    text: Reacts when new files land in your downloads folder, and rescans every hour for torrents you labeled afterwards.
  - title: Keeps file ownership
    text: Placed files and folders keep the user and group of the original download.
  - title: Remembers its work
    text: Keeps a record of what it has placed, so something you delete from its folder doesn't come back.
order: 6
tags: [go, docker, transmission, bittorrent, self-hosting]
---

Linux distributions, research datasets, public domain audiobooks and open movies are all shared as torrents, and they all land in the same downloads folder. Pluck sorts them for you. Label a torrent `linux` or `dataset`, and when the download completes Pluck places it in the folder you chose for that label, while the original keeps seeding.

## 🏃 Quick start

### 1. Write your rules

Create a `config` folder with a `rules.conf` file in it. Each line is a label and a destination folder:

```ini
# Lines starting with # are comments
linux:/data/isos
dataset:/data/datasets
librivox:/data/media/audiobooks
open-movie:/data/media/movies
```

The labels are yours to choose. Upper and lower case don't matter: `Linux` and `linux` match the same rule.

### 2. Run it

The image is published for amd64 and arm64, to Docker Hub as `roomelephant/pluck` and to the GitHub Container Registry as `ghcr.io/room-elephant/pluck`. With Docker Compose:

```yml
services:
  pluck:
    image: roomelephant/pluck:latest
    restart: unless-stopped
    environment:
      PLUCK_CLIENT_URL: http://transmission:9091
      PLUCK_WATCH_DIR: /data/downloads/complete
    volumes:
      - ./config:/config
      - /data:/data
```

Two things to get right with the volumes:

- **Mount one common parent.** Docker treats each mount as a separate filesystem, and hardlinks can't cross filesystems. Mount `/data`, not `/data/downloads` and `/data/isos` separately.
- **Use the same paths as Transmission.** Pluck looks for each download at the path Transmission reports, so both containers must see the downloads folder at the same place.

### 3. Label your torrents

Add a label in Transmission. Once the download is complete, Pluck places it and logs a line like this:

```
[pluck] plucked (hardlink): ubuntu-24.04-desktop-amd64.iso -> /data/isos
```

A torrent with several labels is placed once for each label that has a rule.

### Try it without touching any files

Set `PLUCK_DRY_RUN` to `true` and Pluck only logs what it would do:

```
[pluck] [dry-run] would hardlink: ubuntu-24.04-desktop-amd64.iso -> /data/isos
```

## 📂 Placement modes

| Mode       | What it does                                | Across filesystems | Extra disk space |
|------------|---------------------------------------------|--------------------|------------------|
| `hardlink` | Links the files to the same data on disk    | no                 | none             |
| `symlink`  | Creates a symbolic link to the download     | yes                | none             |
| `copy`     | Copies the files                            | yes                | a full copy      |

The original download stays where it is in every mode. With `symlink`, any other container that reads the files must also mount the downloads folder at the same path, or the links won't resolve.

## ⚙️ Configuration

Pluck is configured with environment variables:

| Environment variable    | Default                    | Description                                               |
|-------------------------|----------------------------|-----------------------------------------------------------|
| `PLUCK_CLIENT`          | `transmission`             | Torrent client. Only `transmission` is supported.         |
| `PLUCK_CLIENT_URL`      | `http://transmission:9091` | Address of the torrent client.                            |
| `PLUCK_CLIENT_USER`     |                            | Username, if Transmission asks for a login.               |
| `PLUCK_CLIENT_PASS`     |                            | Password, if Transmission asks for a login.               |
| `PLUCK_MODE`            | `hardlink`                 | `hardlink`, `symlink` or `copy`.                          |
| `PLUCK_WATCH_DIR`       | `/data/downloads`          | Folder to watch for new files, including its subfolders.  |
| `PLUCK_RULES_FILE`      | `/config/rules.conf`       | Path to the rules file.                                   |
| `PLUCK_STATE_FILE`      | `/config/state.txt`        | Where Pluck records what it has already placed.           |
| `PLUCK_RESCAN_INTERVAL` | `3600`                     | Seconds between periodic rescans.                         |
| `PLUCK_DRY_RUN`         | `false`                    | Set to `true` to log actions without doing them.          |
| `PLUCK_LOG_LEVEL`       | `info`                     | `debug`, `info` or `error`.                               |

Rules are read at startup, so restart the container after changing them.

## 🎯 Scope

Pluck works with Transmission only. It places files under their original names: it doesn't search for torrents, rename files or fetch metadata.

It does what it was built for, and no more features are planned.
