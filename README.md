# Wanderlust Adventures

A responsive travel website with destination discovery, tour browsing, stays, stories and trip planning.

## Features

- Home page with featured adventures, search and an animated star
- Searchable destinations, tours and stays
- Travel stories and brand information
- Trip request and contact forms
- Account registration, sign in and saved favorites
- Surprise me play kit with a Mini Passport, bingo, packing checklist and more
- React Toastify notifications

## Getting started

Install Node.js 18 or newer. On Windows, double-click `start-site.bat` and keep the terminal open. Visit http://127.0.0.1:4173/ in your browser.

You can also run `powershell -ExecutionPolicy Bypass -File ./start-site.ps1` from PowerShell in the project folder. Internet access is needed for remote photos, fonts and React modules.

## Project structure

```text
index.html           Home page
destinations.html    Destination directory
tours.html           Tour directory
stays.html           Accommodation directory
stories.html         Travel stories
about.html           Brand information
contact.html         Contact form
booking.html         Trip request form
account.html         Account page
assets/              Styles and browser scripts
server.mjs           Local Node.js server
start-site.bat       Windows launcher
start-site.ps1       Server launcher
data/                Local runtime data, excluded from Git
```

## Data and deployment

The local server stores account and form data in `data/`. The launcher creates a local JWT signing secret there. This directory is excluded by `.gitignore` and should remain private. Favorites and play kit progress are also stored in the browser.

The project runs locally with Node.js. GitHub can host the source code, and GitHub Pages can serve static files. Account and form features require a backend. For public deployment, configure HTTPS, a managed database and an externally managed JWT secret. Email delivery and payments are not included.
