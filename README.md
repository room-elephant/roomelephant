# roomelephant

Source for [roomelephant.com](https://roomelephant.com), built with [Astro](https://astro.build) and deployed to GitHub Pages.

```sh
npm install
npm run dev      # http://localhost:4321 (drafts are visible here)
npm run build    # output in dist/ (drafts are left out)
```

The previous Hugo site is preserved at the `hugo-final` tag.

## Writing a post

Add a Markdown (`.md`) or MDX (`.mdx`) file to `src/content/blog/`. The file name becomes the URL.

```yaml
---
title: Moving Elephlink to Java 25
description: One line shown under the title and in lists.
pubDate: 2026-12-20
tags: [java, self-hosting]
project: elephlink          # optional: shows the post in that project's devlog
series: { name: Homelab diaries, part: 2 }   # optional
heroImage: ../../assets/my-cover.jpg          # optional
featured: true              # optional: pin as the homepage's featured post
draft: true                 # optional: only visible in `npm run dev`
toc: false                  # optional: hide "On this page"
---
```

## Adding a project

Add a file to `src/content/projects/`. The page shows the body as a case study, with a fact sheet beside it.

```yaml
---
title: Elephlink
description: One-line summary.
status: active              # active | ongoing | paused | done | archived
started: 2025-06-24
stack: [Java 21, Docker]
role: Solo
repo: Room-Elephant/ElephLink   # stars, last commit, licence and release are fetched at build time
links:
  - { label: Docker image, url: https://hub.docker.com/r/roomelephant/elephlink }
logo: ../../assets/projects/elephlink.png
featured: true              # list on the homepage
order: 1                    # lower comes first
tags: [java, dns]
---
```

GitHub figures come from the public API without a token (60 requests an hour). If a request fails, the build carries on without them.

## Settings

`src/consts.ts` holds the site title, intro line, author and links. To turn on comments, enable Discussions on a repository, get the values from [giscus.app](https://giscus.app) and fill in `GISCUS`.
