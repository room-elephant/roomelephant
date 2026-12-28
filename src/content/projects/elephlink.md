---
title: ElephLink
seoTitle: "ElephLink: lightweight Cloudflare DDNS client for Docker"
tagline: Your home network, on your own domain.
description: A small Dynamic DNS client for Cloudflare that keeps your domain pointing at your home network, even when your ISP changes your IP.
started: 2025-06-24
stack: [Java 25, GraalVM Native Image, Docker, Cloudflare API]
category: UtilitiesApplication
runsOn: Docker
repo: Room-Elephant/ElephLink
pulls: https://haul.roomelephant.com/elephlink.json
links:
  - label: Docker image
    url: https://hub.docker.com/r/roomelephant/elephlink
logo: ../../assets/projects/elephlink.png
socialImage: ../../assets/projects/elephlink-social.png
socialImageAlt: "The ElephLink logo, a cloud with an arrow and the letters DNS, beside the words “Dynamic DNS for Cloudflare”"
quickstart:
  label: Run it with Docker
  code: |-
    docker run -d \
      --name elephlink \
      --restart unless-stopped \
      -e ELEPHLINK_CLOUDFLARE_KEY=YOUR_CLOUDFLARE_API_TOKEN \
      -e ELEPHLINK_CLOUDFLARE_ZONE_ID=YOUR_ZONE_ID \
      -e ELEPHLINK_DNS_RECORDS=subdomain.yourdomain.com \
      roomelephant/elephlink:latest
features:
  - title: Always up to date
    text: Checks your public IP every 5 minutes and updates your Cloudflare records when it changes.
  - title: Homelab ready
    text: Runs in Docker, like the rest of your homelab. Just one container.
  - title: Tiny footprint
    text: A native binary that uses about 8 MB of memory, light enough for a Raspberry Pi or a NAS.
  - title: Set it and forget it
    text: Rides out IP service and Cloudflare outages, and puts back records that someone changed by hand.
  - title: Keeps your secrets
    text: Scoped API tokens, secrets read from files, and never running as root.
order: 4
tags: [java, dns, cloudflare, dns-updater, self-hosting]
---

ElephLink watches your public IP address and updates your Cloudflare DNS records when it changes, so your NAS, media server or smart home hub stays reachable at your own domain without paying for a static IP.

## 🏃 Quick start

### Prerequisites

1. A domain managed by [Cloudflare](https://dash.cloudflare.com/sign-up).
2. An `A` record for each name you want to keep updated. The initial IP can be a placeholder:

   | Type | Name       | Content | Proxy status | TTL  |
   |------|------------|---------|--------------|------|
   | A    | domain.com | 1.1.1.1 | Proxied      | Auto |

3. A [Cloudflare API token](https://dash.cloudflare.com/profile/api-tokens) with the `Zone.DNS: Edit` permission.
4. Your Zone ID, found on the domain's "Overview" page in the Cloudflare dashboard.

### Run it

The image is published to Docker Hub as `roomelephant/elephlink` and to the GitHub Container Registry as `ghcr.io/room-elephant/elephlink`.

To run it with Docker Compose, keeping the token in a secret:

```yml
services:
  elephlink:
    image: roomelephant/elephlink:latest
    restart: unless-stopped
    environment:
      ELEPHLINK_CLOUDFLARE_KEY_FILE: /run/secrets/cloudflare_key
      ELEPHLINK_CLOUDFLARE_ZONE_ID: YOUR_ZONE_ID
      ELEPHLINK_DNS_RECORDS: subdomain.yourdomain.com,another.yourdomain.com
    secrets:
      - cloudflare_key

secrets:
  cloudflare_key:
    file: ./cloudflare_key.txt
```

ElephLink checks your configuration and records, updates them right away, then keeps running on the schedule. When it works, the logs (`docker compose logs elephlink`) show:

```
Starting Elephlink ...
Running now, then on the schedule '*/5 * * * *'.
Current external IP address is 203.0.113.7.
Successfully updated cloudflare record 'subdomain.yourdomain.com' to use ip 203.0.113.7 instead of 1.1.1.1.
```

## ⚙️ Configuration

ElephLink is configured with environment variables. Any of them can also be read from a file by adding `_FILE` to its name, e.g. `ELEPHLINK_CLOUDFLARE_KEY_FILE=/run/secrets/cloudflare_key`.

| Environment variable                 | Required | Default       | Description                                                                                                                                                                                                     |
|--------------------------------------|----------|---------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `ELEPHLINK_CLOUDFLARE_KEY`           | yes      |               | A Cloudflare API token with the `Zone.DNS: Edit` permission for the zone. Global API keys are not supported.                                                                                                    |
| `ELEPHLINK_CLOUDFLARE_ZONE_ID`       | yes      |               | The Zone ID of your domain.                                                                                                                                                                                     |
| `ELEPHLINK_DNS_RECORDS`              | yes      |               | Comma-separated DNS records to keep updated. They must all belong to the zone.                                                                                                                                  |
| `ELEPHLINK_CRON_EXPRESSION`          | no       | `*/5 * * * *` | UNIX cron expression for the update schedule. The default runs every 5 minutes.                                                                                                                                 |
| `ELEPHLINK_DNS_TIMEOUT_SECONDS`      | no       | `5`           | Timeout for requesting and updating DNS records.                                                                                                                                                                |
| `ELEPHLINK_REFRESH_INTERVAL_SECONDS` | no       | `3600`        | How often to re-check the records in Cloudflare when the IP has not changed. Records are always checked when the IP changes.                                                                                    |
| `ELEPHLINK_IP_SERVICES`              | no       | `https://api.ipify.org, https://ipv4.icanhazip.com, https://ipinfo.io/ip`    | Comma-separated web services that return your public IP address as plain text, tried in order until one succeeds. |
| `ELEPHLINK_IP_TIMEOUT_SECONDS`       | no       | `5`           | Timeout for requesting the external IP.                                                                                                                                                                         |

A quick guide to cron expressions:

```
 ┌───────────── minute (0 - 59)
 │ ┌───────────── hour (0 - 23)
 │ │ ┌───────────── day of month (1 - 31)
 │ │ │ ┌───────────── month (1 - 12 or JAN-DEC)
 │ │ │ │ ┌───────────── day of week (0 - 6 or SUN-SAT, 0 = Sunday)
 │ │ │ │ │
 * * * * *
```

## 🎯 Scope

ElephLink updates IPv4 `A` records in one Cloudflare zone, with exactly one `A` record per name. IPv6 (`AAAA`) records are left untouched.

If you choose your own IP services, pick ones that answer over IPv4, like `api.ipify.org`.
