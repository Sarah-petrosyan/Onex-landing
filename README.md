# ONEX Landing Page

A responsive landing page for ONEX, a package-forwarding service that lets people in Armenia
shop from online stores abroad that don't ship there directly.

**[▶ Live demo](https://onex-landing.vercel.app)**

![screenshot](./public/preview.png)

## What it does

A multi-section marketing page built from 19 typed React components — header, hero, service
sections, blog cards and footer. The blog section has a live search box that filters posts as
you type, with no page reload and no submit button.

Built as a practice exercise: recreating an existing site from scratch in React + TypeScript to
practise component architecture and typed props.
*Not affiliated with ONEX.*

## Built with

React 19 · TypeScript · Vite · Vercel

## Known limits

- The search matches post **titles** only — not the text inside a post.
- Content is hardcoded in a local data file. A production version would fetch it from an API or CMS.
- Buttons and card links are presentational; navigation isn't wired up yet.

## Run it locally

```bash
npm install
npm run dev
```