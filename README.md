# mkhan.dev

Personal site and blog, built with [Astro](https://astro.build) and hosted on Netlify.

## Write a post

Go to [/admin](https://www.mkhan.dev/admin/) and sign in with GitHub. Publishing commits to `main`, and Netlify deploys it.

You can also add a Markdown file to `src/content/writing/`. The file name becomes the address:

```md
---
title: My post
date: 2026-01-31
description: One line shown under the title in lists.
draft: false
---
```

## Run it locally

Needs Node 22.23.4 or later.

```sh
npm install
npm run dev
```

`npm run build` type-checks the site and builds it to `dist/`.

## Where things are

- `src/pages/`: Home, About, Writing and Projects
- `src/site.ts`: name, description, profile links and analytics ID
- `src/styles/global.css`: colors and layout
- `public/admin/config.yml`: fields in the web editor
- `public/_redirects`: addresses from the previous site
