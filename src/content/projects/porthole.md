---
title: Porthole
seoTitle: "Porthole: self-hosted Docker dashboard with auto-discovery"
tagline: Every container, one click away.
description: A dashboard for your Docker containers that finds their web pages on its own, so you never have to remember a port number again.
started: 2025-12-09
stack: [Java 25, Spring Boot, GraalVM Native Image, React, Docker]
category: UtilitiesApplication
runsOn: Docker
repo: Room-Elephant/porthole
pulls: https://haul.roomelephant.com/porthole.json
links:
  - label: Docker image
    url: https://github.com/Room-Elephant/porthole/pkgs/container/porthole
logo: ../../assets/projects/porthole.svg
cover: ../../assets/projects/porthole-preview.png
coverAlt: "The Porthole dashboard, showing Docker containers from two hosts grouped by Compose project, with their health and available updates"
socialImage: ../../assets/projects/porthole-social.png
socialImageAlt: "The Porthole logo, a ship’s porthole on top of an anchor"
quickstart:
  label: Run it with Docker
  code: |-
    docker run -d \
      --name porthole \
      --restart unless-stopped \
      -p 9753:9753 \
      -v /var/run/docker.sock:/var/run/docker.sock \
      -e PORTHOLE_DOCKER_CONNECTIONS_0_ID=local \
      -e PORTHOLE_DOCKER_CONNECTIONS_0_NAME=Local \
      -e PORTHOLE_DOCKER_CONNECTIONS_0_HOST=unix:///var/run/docker.sock \
      -e PORTHOLE_DOCKER_CONNECTIONS_0_PUBLISHEDHOST=docker.example.com \
      ghcr.io/room-elephant/porthole:latest
features:
  - title: Fills itself in
    text: Finds your running containers and works out their links from published ports and Traefik labels.
  - title: All your hosts together
    text: Shows containers from several Docker hosts on one page, grouped by host or by Compose project.
  - title: Spots updates
    text: Checks Docker Hub and the GitHub Container Registry for newer versions of the images you run.
  - title: Health at a glance
    text: A colored dot on every container tells you if it is running, starting or in trouble.
  - title: Make it yours
    text: Change names, icons and links, and add pages that aren't containers, like your router or NAS.
featured: true
order: 2
tags: [java, react, docker, dashboard, traefik, self-hosting]
---

Porthole watches your Docker hosts and turns the containers it finds into a page of links. Start a new service and it shows up by itself, with its icon, its health and a link to open it.

## 🏃 Quick start

With Docker Compose, give each Docker host its own numbered connection. This example has two. If you only have one, leave out the `CONNECTIONS_1` lines:

```yml
services:
  porthole:
    image: ghcr.io/room-elephant/porthole:latest
    restart: unless-stopped
    ports:
      - "9753:9753"
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
    environment:
      # The host Porthole runs on
      PORTHOLE_DOCKER_CONNECTIONS_0_ID: local
      PORTHOLE_DOCKER_CONNECTIONS_0_NAME: Local
      PORTHOLE_DOCKER_CONNECTIONS_0_HOST: unix:///var/run/docker.sock
      PORTHOLE_DOCKER_CONNECTIONS_0_PUBLISHEDHOST: docker.example.com
      # Another host (optional)
      PORTHOLE_DOCKER_CONNECTIONS_1_ID: remote
      PORTHOLE_DOCKER_CONNECTIONS_1_NAME: Remote
      PORTHOLE_DOCKER_CONNECTIONS_1_HOST: tcp://docker2.example.com:2375
      PORTHOLE_DOCKER_CONNECTIONS_1_PUBLISHEDHOST: docker2.example.com
```

Replace `docker.example.com` and `docker2.example.com` with the hostname of each host, run `docker compose up -d`, and open `http://docker.example.com:9753`.

If you change names, icons or links in Porthole, mount a volume at `/app/data` to keep those changes when the container is replaced.

Porthole has no login of its own and needs access to the Docker socket, so keep it on your home network or behind a proxy that asks for one.

Porthole must already be able to reach the second host's Docker API, for example through a socket proxy. Don't expose that port beyond your own network. If a host goes down, its last known containers stay on the dashboard for 24 hours.

## 🔗 How links are found

Porthole looks in two places:

- **Published ports** become `http://<published host>:<port>`.
- **Traefik labels** with a simple `Host(...)` rule, optionally with a `Path` or `PathPrefix`, become the matching URL.

When a container has both, the Traefik URL wins. If there is no clear winner, clicking the tile opens its settings so you can pick one. You can also type your own URL, or mark a container as having no web UI.

## ⚙️ Configuration

Porthole is configured with environment variables or a mounted `application.yml`. For each Docker connection, replace `0` with its number:

| Environment variable                              | Required | Default     | Description                                                           |
|---------------------------------------------------|----------|-------------|-----------------------------------------------------------------------|
| `PORTHOLE_DOCKER_CONNECTIONS_0_ID`                | yes      |             | A unique ID. Keep it stable, since saved settings are tied to it.     |
| `PORTHOLE_DOCKER_CONNECTIONS_0_NAME`              | yes      |             | The name shown on the dashboard.                                      |
| `PORTHOLE_DOCKER_CONNECTIONS_0_HOST`              | yes      |             | The Docker socket (`unix://`) or TCP address (`tcp://`).              |
| `PORTHOLE_DOCKER_CONNECTIONS_0_PUBLISHEDHOST`     | no       | `127.0.0.1` | Hostname or IP used in published port links, without scheme or port.  |

These apply to the whole dashboard:

| Environment variable                | Default | Description                                                       |
|-------------------------------------|---------|-------------------------------------------------------------------|
| `PORTHOLE_DOCKER_POLLINTERVAL`      | `30s`   | How often to list containers, on top of reacting to Docker events. |
| `PORTHOLE_DOCKER_SNAPSHOTRETENTION` | `24h`   | How long to keep showing the containers of an unreachable host.   |
| `PORTHOLE_VERSIONS_REFRESHINTERVAL` | `1h`    | How often to check for image updates.                             |

Icons come from [Dashboard Icons](https://dashboardicons.com), matched by image name. You can choose another one, or upload your own, in each container's settings.

The [configuration guide](https://github.com/Room-Elephant/porthole/blob/main/docs/CONFIGURATION.md) covers every option.

## 🎯 Scope

Porthole shows and links to your containers. It doesn't start, stop or update them.

Update checks cover public images on Docker Hub and the GitHub Container Registry. Private images and other registries are skipped.
