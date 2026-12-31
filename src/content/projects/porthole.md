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
coverAlt: "The Porthole dashboard, showing Docker containers from two hosts and links to a router and a NAS, grouped by Compose stack, with their health and available updates"
socialImage: ../../assets/projects/porthole-social.png
socialImageAlt: "The Porthole logo, a ship’s porthole on top of an anchor"
quickstart:
  label: Try it on your machine
  code: |-
    docker run -d \
      --name porthole \
      -p 9753:9753 \
      -v /var/run/docker.sock:/var/run/docker.sock \
      -v porthole-data:/app/data \
      ghcr.io/room-elephant/porthole:latest
features:
  - title: Fills itself in
    text: Finds your running containers and works out their links from published ports and Traefik labels.
  - title: All your hosts together
    text: Shows containers from several Docker hosts on one page, grouped by host, by Compose stack, or both.
  - title: Spots updates
    text: Checks Docker Hub, LinuxServer.io and the GitHub Container Registry for newer versions and rebuilt images.
  - title: Health at a glance
    text: A colored dot on every container tells you if it is running, starting, stopped or in trouble.
  - title: Make it yours
    text: Change names, icons and links, hide what you don't need, and add pages that aren't containers, like your router or NAS.
featured: true
order: 2
tags: [java, react, docker, dashboard, traefik, self-hosting]
---

Porthole watches your Docker hosts and turns the containers it finds into a page of links. Start a new service and it shows up by itself, with its icon, its health and a link to open it.

## 🏃 Quick start

The command at the top of this page is enough to try Porthole on the machine that runs Docker. Open `http://localhost:9753`. Links to published ports only work on that machine, because Porthole doesn't know its address yet.

To keep it running and open it from other devices, use Docker Compose. Replace `docker.example.com` with your Docker host's hostname or IP address:

```yml
services:
  porthole:
    image: ghcr.io/room-elephant/porthole:latest
    restart: unless-stopped
    ports:
      - "9753:9753"
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
      - porthole-data:/app/data
    environment:
      PORTHOLE_DOCKER_CONNECTIONS_0_ID: local
      PORTHOLE_DOCKER_CONNECTIONS_0_NAME: Local
      PORTHOLE_DOCKER_CONNECTIONS_0_HOST: unix:///var/run/docker.sock
      PORTHOLE_DOCKER_CONNECTIONS_0_PUBLISHEDHOST: docker.example.com
      # Another host (optional)
      # PORTHOLE_DOCKER_CONNECTIONS_1_ID: remote
      # PORTHOLE_DOCKER_CONNECTIONS_1_NAME: Remote
      # PORTHOLE_DOCKER_CONNECTIONS_1_HOST: tcp://docker2.example.com:2375
      # PORTHOLE_DOCKER_CONNECTIONS_1_PUBLISHEDHOST: docker2.example.com

volumes:
  porthole-data:
```

Run `docker compose up -d` and open `http://docker.example.com:9753`. The names, icons and links you change are saved in the `porthole-data` volume.

Porthole has no login of its own and needs access to the Docker socket, so keep it on your home network or behind a proxy that asks for one.

To add a second host, Porthole must be able to reach its Docker API, for example through a socket proxy. Don't expose that port beyond a network you trust. If a host goes down, its last known containers stay on the dashboard for 24 hours. The docs have [more about Docker connections](/projects/porthole/docs/#docker-connections).

## 🔗 How links are found

Porthole looks in two places:

- **Published ports** become `http://<published host>:<port>`.
- **Traefik labels** with a simple `Host(...)` rule, optionally with a `Path` or `PathPrefix`, become the matching URL.

When a container has both, the Traefik URL wins. If there is no clear winner, clicking the tile opens its settings so you can pick one. You can also type your own URL, or mark a container as having no web UI. The docs list [which Traefik rules are supported](/projects/porthole/docs/#traefik-labels).

## ⚙️ Settings

Change a container's name, icon or link from the **⋮** menu on its tile. You can also turn off its update badge or hide it. These settings are saved on the server, so every browser sees them.

Everything else is set with environment variables or a mounted `application.yml`, and has a default: how often to look for containers and updates, how long to keep showing a host that is down, and so on.

The [docs](/projects/porthole/docs/) cover every setting.

## 🎯 Scope

Porthole shows and links to your containers. It doesn't start, stop or update them.

Update checks cover public images on Docker Hub, LinuxServer.io (`lscr.io`) and the GitHub Container Registry. Private images and other registries are skipped.
