---
title: Elephlink
tagline: Your home network, on your own domain.
description: A lightweight Dynamic DNS client that uses the Cloudflare API to keep your domain pointing at your home network.
status: active
started: 2025-06-24
stack: [Java 21, Docker, Cloudflare API]
role: Solo
repo: Room-Elephant/ElephLink
links:
  - label: Docker image
    url: https://hub.docker.com/r/roomelephant/elephlink
logo: ../../assets/projects/elephlink.png
quickstart:
  label: Run it with Docker
  code: |-
    docker run -d \
      --name elephlink \
      --restart unless-stopped \
      -v /path/to/config:/config \
      roomelephant/elephlink:latest
features:
  - title: No static IP needed
    text: Skip paying your ISP for a static address. Elephlink keeps your DNS records in step with whatever IP you get.
  - title: Set and forget
    text: Runs on a cron schedule, spots IP changes and updates your Cloudflare records in seconds.
  - title: Flexible
    text: Multiple domains and records, and your own choice of IP detection services.
  - title: Secure
    text: Works with scoped Cloudflare API tokens, so it only touches what it needs to.
  - title: Tiny footprint
    text: Runs comfortably in a 15 MB Java heap, light enough for a small home server.
featured: true
order: 1
tags: [java, dns, cloudflare, dns-updater, self-hosting]
---

Elephlink lets you reliably reach self-hosted services (a NAS, a media server, a smart home hub) through a custom domain, even when your Internet Service Provider gives you a dynamic IP address.

## 🚀 Features

- Seamless integration with the Cloudflare v4 API.
- Supports multiple DNS records across different domains.
- Periodic IP checking with cron-based scheduling.
- Pluggable IP detection services using a configurable list of providers.
- All configuration is external, making it perfect for containerized deployments.

## ⚙️ How it Works

1. **IP Detection**: Regularly checks your public IP using one or more external services (at your choice).
2. **Cloudflare Validation**: Authenticates with Cloudflare and verifies your DNS records.
3. **DNS Update**: If your public IP changes, automatically updates the specified Cloudflare DNS records.
4. **Scheduling**: Runs on a user-defined schedule (e.g. every few minutes) using cron expressions.

## 🏃 Getting Started

### Prerequisites

- A Cloudflare account: https://dash.cloudflare.com/sign-up
- A registered domain name managed by Cloudflare.
- An `A` record created in your Cloudflare DNS dashboard that you want to keep updated. The initial IP can be a placeholder like `1.1.1.1`.
- A Cloudflare API Token: https://dash.cloudflare.com/profile/api-tokens

| Type | Name       | Content | Proxy status | TTL  | 
|------|------------|---------|--------------|------|
| A    | domain.com | 1.1.1.1 | Proxied      | Auto |

### Running on Docker

1. **Running in Docker**

```bash
docker run \
  --name elephlink \
  --restart unless-stopped \
  -v /path/to/config/dir/:/config \
  -e JAVA_OPTS=-Xmx15m \
  roomelephant/elephlink:latest
```

or

```yml
services:
  elephlink:
    image: roomelephant/elephlink:latest
    volumes:
      - /path/to/config/dir/cloudflare.yml:/config/cloudflare.yml
      - /path/to/config/dir/ip-services.yml:/config/ip-services.yml
      - /path/to/config/dir/dns-records.yml:/config/dns-records.yml
```

2. **Configuration**

The application will validate your configuration, verify the DNS records in Cloudflare and start the update schedule.

Create three YAML configuration files. You can start by copying the examples from `src/main/resources/`.

[cloudflare.yml](https://github.com/Room-Elephant/ElephLink/blob/main/src/main/resources/cloudflare.yml): This file handles your Cloudflare API credentials.

```yml
# The email associated with your Cloudflare account.
email: user@example.com
# Your Cloudflare API token or Global API key.
key: YOUR_CLOUDFLARE_API_TOKEN
# The Zone Identifier for your domain, found on the "Overview" page in the Cloudflare dashboard.
zoneIdentifier: YOUR_ZONE_ID
```

[dns-records.yml](https://github.com/Room-Elephant/ElephLink/blob/main/src/main/resources/dns-records.yml): This file defines which DNS records to update and how often.

```yml
# A list of DNS records you want ElephLink to manage.
records:
  - subdomain.yourdomain.com
  - another.yourdomain.com
# UNIX Cron Expression for the update schedule.
# This example runs every day at 04:00 AM
cron-expression: "0 4 * * *"
# Timeout for requesting and updating dns records
timeout-in-milliseconds: 3000 # default 1000 milliseconds
```

A quick guide to cron expressions:

```
 ┌───────────── minute (0 - 59)
 │ ┌───────────── hour (0 - 23)
 │ │ ┌───────────── day of month (1 - 31)
 │ │ │ ┌───────────── month (1 - 12 or JAN-DEC)
 │ │ │ │ ┌───────────── day of week (0 - 6 or SUN-SAT, 0 = Sunday)
 │ │ │ │ │
 │ │ │ │ │
 * * * * *
```

[ip-services.yml](https://github.com/Room-Elephant/ElephLink/blob/main/src/main/resources/ip-services.yml): A list of web services that return your public IP address as plain text. ElephLink will try them in order until one succeeds.

```yml
# A list of plaintext IP reflector services.
services:
  - https://api.ipify.org
  - https://icanhazip.com
  - https://ipinfo.io/ip
# Timeout for requesting external ip
timeout-in-milliseconds: 1000 # default 1000 milliseconds
```

### Running Java

1. **Download jar**

Download jar from the release notes: https://github.com/Room-Elephant/ElephLink/releases

```bash
wget https://github.com/Room-Elephant/ElephLink/releases/download/v1.0.1/elephlink-1.0.1.jar
```

2. **Run the Application**

Requires Java 21 or higher.

```bash
java -jar elephlink-1.0.1.jar \
   --cloudflare-file=path/to/cloudflare.yaml \
   --dns-records-file=path/to/dns-records.yaml \
   --ip-service-file=path/to/ip-services.yaml
```

If your configuration files are in the same directory as the JAR, you can omit the arguments:

```bash
java -jar elephlink-1.0.1.jar
```

### Build locally

1. **Build from Source**

```bash
git clone https://github.com/Room-Elephant/ElephLink.git
cd ElephLink
mvn clean install
```

2. **Run java application**

Use IntelliJ configuration [.run/Main.run.xml](https://github.com/Room-Elephant/ElephLink/blob/main/.run/Main.run.xml) to run locally.
Or use the configuration provided above.

2. **Build the Docker image**

```bash
docker build -t elephlink .
```

3. **Run the container**
   Place your configuration files (cloudflare.yaml, dns-records.yaml, ip-services.yaml) in a single directory (e.g., ./config). Then, run the
   container with that directory mounted as a volume.

```bash
docker run --name elephlink \
  -v $(pwd)/src/main/resources:/config \
  --restart always \
  -e JAVA_OPTS=-Xmx15m -XX:+UseSerialGC \
  elephlink
```

### Troubleshooting

You can use `-Dlog.level=DEBUG` to activate debugging logs. On docker, you can use the env variable `JAVA_OPTS` to pass the logging level.

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

## 🙇‍♂️ Acknowledgments

This project was inspired by the functionality of
the [K0p1-Git/cloudflare-ddns-updater](https://github.com/K0p1-Git/cloudflare-ddns-updater) bash script.

## License

This project is licensed under the MIT License. See the LICENSE file for details.
