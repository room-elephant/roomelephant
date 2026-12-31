# roomelephant

Source for [roomelephant.com](https://roomelephant.com), built with [Astro](https://astro.build) and deployed to GitHub Pages.

```sh
npm install
npm run dev      # http://localhost:4321 (drafts are visible here)
npm run build    # output in dist/ (drafts are left out)
npm run check    # type check; pull requests must pass this and the build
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

Add a file to `src/content/projects/`. A project page is the product page: a pitch at the top (tagline, buttons, screenshots or quick-start command, feature cards), then the file's body (the README: what it does and how to use it) beside a fact sheet, then the devlog. The backstory (the problem, how you built it, what you learned) goes in blog posts with `project:` set, and they appear in the devlog.

```yaml
---
title: Elephlink
seoTitle: "Elephlink: Cloudflare DDNS client for Docker"   # title in search results: what it does, in about 60 characters
tagline: Your home network, on your own domain.   # big line at the top
description: One-line summary.   # also shown in search results
draft: true                 # optional: only visible in `npm run dev`
started: 2025-06-24
stack: [Java 21, Docker]
category: UtilitiesApplication   # or DeveloperApplication; for search engines
runsOn: Docker              # for search engines, e.g. "macOS, Linux"
repo: Room-Elephant/ElephLink   # stars, last commit, licence and release are fetched at build time
pulls: https://haul.roomelephant.com/elephlink.json   # optional, Docker pulls from Haul, fetched at build time
links:                      # pitch buttons; the first one is the main call to action
  - { label: Docker image, url: https://hub.docker.com/r/roomelephant/elephlink }
logo: ../../assets/projects/elephlink.png
screenshots:                # optional, shown beside the pitch; several make a slideshow, so give them the same proportions
  - { image: ../../assets/projects/preview.png, alt: What the screenshot shows. }
cover: ../../assets/projects/cover.png          # optional, wide picture under the features
coverAlt: What the cover shows.                 # required with cover
socialImage: ../../assets/projects/social.png   # optional, 1280×640, for shared links and project cards
socialImageAlt: What the social image shows.    # required with socialImage
quickstart:                 # optional, shown when there are no screenshots
  label: Run it with Docker
  code: docker run roomelephant/elephlink:latest
features:                   # selling points, shown as cards
  - { title: No static IP needed, text: Keeps your DNS in step with your home IP. }
featured: true              # list on the homepage
order: 1                    # lower comes first
tags: [java, dns]
---
```

### Docs

A project with a user guide in its repository can show it at `/projects/<project>/docs/`. Add the guide to `guides` in `src/content.config.ts`; both pages then get Overview and Docs tabs, and the guide is included in the site search. The guide itself stays in the project's repository and is fetched from its default branch at build time, so changes appear here at the next deploy. It must start with a `# ` title. Its list of contents and its "← Back" link are left out, and relative links point to GitHub.

If a guide can't be fetched, the build uses the copy from an earlier build, and fails if there is none.

### Figures

GitHub figures come from the public API without a token (60 requests an hour). Docker pulls come from [Haul](https://haul.roomelephant.com/). If a request fails, the build carries on without them. The site also deploys every Monday to refresh these figures.

## Search engines

Pages with `noindex` on their layout stay out of search results and the sitemap: search, 404, the tag pages, and the blog index until there is a post. `public/robots.txt` must not block them, or search engines never see the tag.

## Logo

`scripts/logo.mjs` draws the logo. Change its colours or shapes there, then run `npm run logo` to update the favicon and the iPhone icon in `public/`. To export it as a PNG of any size: `npm run logo -- 1024 ~/Desktop/logo.png`.

## Settings

`src/consts.ts` holds the site title, intro line, author and links. To turn on comments, enable Discussions on a repository, get the values from [giscus.app](https://giscus.app) and fill in `GISCUS`.
