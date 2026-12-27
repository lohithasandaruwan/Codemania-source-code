# Hackathon Website (Unofficial Project)

This is not the official event site and is not affiliated with its organisers.

**Live site:** https://codemaniav7.vercel.app/

## Project overview

This is a single-page website for a university hackathon. It presents the event in one scroll, from the introduction to the timeline, prizes, workshops, sponsors, common questions and contacts.

**Goal:** learn front-end web development by building a complete, animated website and putting it online.

**Intended users:** students who want to find out about a hackathon, and possible sponsors.

**Design:** a dark, futuristic theme with blue and cyan highlights, motion effects and layouts that adapt to the screen size.

**Process:** planned and built section by section, saved with Git, hosted on GitHub and deployed with Vercel.

**Limits:** front end only. There is no database or online registration form, and some content is placeholder text.

## Features

* Animated loading screen and cursor glow
* Menu with a scroll progress line
* Timeline with a scroll-controlled dot and tilting cards
* Rewards, workshops, sponsors, FAQ and contact sections
* Layouts for phones and desktops

## Built with

React, Vite, Tailwind CSS and Vitest

## Run it locally

You need Node.js (LTS version).

```bash
npm install
npm run dev
```

Then open the address shown in the terminal, usually http://localhost:5173.

## Commands

|Command|What it does|
|-|-|
|`npm run dev`|Starts the development server|
|`npm test`|Runs the tests|
|`npm run build`|Creates the production build|
|`npm run preview`|Previews the production build|

## Project structure

```
public/           Images
src/App.jsx       Puts the sections together
src/index.css     Shared styles and animations
src/data.js       Event details
src/\\\\\\\*.jsx         One file for each section or effect
```

## Deployment

Hosted on Vercel. Every push to `main` redeploys the site.

## Author

Lohitha Sandaruwan

