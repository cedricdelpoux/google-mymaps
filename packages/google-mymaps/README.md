<div align="center">
  <h1>google-mymaps</h1>
  <br/>
  <p>
    <img src="./logo.svg" alt="google-mymaps" height="100px">
  </p>
  <br/>

[![Npm][badge-npm]][npm]
[![Build Status][badge-build]][actions]
[![Coverage][badge-coverage]][codecov]
[![Downloads][badge-downloads]][npm]
[![PRs welcome][badge-prs]][contributing]
[![MIT license][badge-licence]][licence]
[![Sponsor][badge-sponsor]][sponsor]

</div>

---

`google-mymaps` fetches your [Google My Maps](https://www.google.com/maps/d/) on every build: their layers, lines and points.

It powers [gatsby-source-google-mymaps](https://github.com/cedricdelpoux/google-mymaps/tree/main/packages/gatsby-source-google-mymaps), [astro-loader-google-mymaps](https://github.com/cedricdelpoux/google-mymaps/tree/main/packages/astro-loader-google-mymaps) and [next-google-mymaps](https://github.com/cedricdelpoux/google-mymaps/tree/main/packages/next-google-mymaps), and it works without a framework too, for any static site generator or script.

## Features

- The maps you list by id, in the order you list them
- The layers of each map, with their lines (the coordinates of a route) and their points (the places you marked)
- No account, no token and no quota: it downloads the public KML export of a map
- Everything is fetched fresh on every run: nothing is kept between two runs

## Installation

It requires Node.js 22.12 or later. Download the package from the npm registry:

```shell
npm install google-mymaps
```

## Sharing

A map is downloaded without any credential, so it must be shared with "anyone with the link". In Google My Maps, click "Share" and set the access to "Anyone with the link can view".

The id of a map is the `mid` parameter of its URL: `google.com/maps/d/edit?mid=MAP_ID`.

## Usage

### Node API

```js
import {fetchGoogleMymaps} from "google-mymaps"

const {maps, mapsCount} = await fetchGoogleMymaps({
  mapId: ["MAP_ID_1", "MAP_ID_2"],
})

for (const {name, layers} of maps) {
  console.log(name, layers.length)
}
```

Each map is returned as `{id, name, description, layers}`. A layer holds its `name`, its `lineStrings` (each one with a `name` and the `coordinates` of the route) and its `points` (each one with a `name` and its `coordinates`). A coordinate is `{longitude, latitude}`.

### Command line

```shell
npx google-mymaps --map-id MAP_ID_1,MAP_ID_2 --debug
```

| Option           | Description                                     |
| ---------------- | ----------------------------------------------- |
| `--map-id <ids>` | Comma-separated map ids (or `GOOGLE_MYMAPS_ID`) |
| `--out <file>`   | Write the maps as JSON                          |
| `--debug`        | Log the progress of every step                  |

The command reads your `.env` file.

### Options

| Option   | Default   | Description                                                                  |
| -------- | --------- | ---------------------------------------------------------------------------- |
| `mapId`  |           | The id(s) of the maps to fetch. A string, separated with commas, or an array |
| `debug`  | `false`   | Log the progress of every step                                               |
| `logger` | `console` | Receives the messages of the fetch, as `{info, warn, error}`                 |

## Support this project

<p align="center">
  <a href="https://github.com/cedricdelpoux"><img src="https://images.weserv.nl/?url=github.com/cedricdelpoux.png&w=128&h=128&fit=cover&mask=circle" width="64" height="64" alt="Cédric Delpoux"></a>
</p>

<p align="center">
  Hi, I'm <a href="https://cedricdelpoux.fr/en">Cédric</a>.<br>
  Between my three kids, I maintain <a href="https://github.com/cedricdelpoux?tab=repositories">open source projects</a> during my free time.<br>
  If my work is useful to you, a star, a one-time tip or a monthly sponsorship all help a lot.<br>
  Thank you very much!
</p>

<p align="center">
  <a href="https://thanks.dev/u/gh/cedricdelpoux"><img src="https://img.shields.io/badge/thanks.dev-000000?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyMCI%2BPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjIuNiIgZD0iTTkgMkM2IDIgNS41IDMgNS41IDUuNVY4QzUuNSA5LjMgNC41IDEwIDIgMTBDNC41IDEwIDUuNSAxMC43IDUuNSAxMlYxNC41QzUuNSAxNyA2IDE4IDkgMThNMTUgMkMxOCAyIDE4LjUgMyAxOC41IDUuNVY4QzE4LjUgOS4zIDE5LjUgMTAgMjIgMTBDMTkuNSAxMCAxOC41IDEwLjcgMTguNSAxMlYxNC41QzE4LjUgMTcgMTggMTggMTUgMTgiLz48L3N2Zz4%3D" alt="thanks.dev"></a>
  <a href="https://github.com/sponsors/cedricdelpoux"><img src="https://img.shields.io/badge/GitHub%20Sponsors-ea4aaa?style=for-the-badge&logo=githubsponsors&logoColor=white" alt="GitHub Sponsors"></a>
  <a href="https://ko-fi.com/cedricdelpoux"><img src="https://img.shields.io/badge/Ko--fi-FF5E5B?style=for-the-badge&logo=kofi&logoColor=white" alt="Ko-fi"></a>
  <a href="https://paypal.me/cedricdelpoux"><img src="https://img.shields.io/badge/PayPal-00457C?style=for-the-badge&logo=paypal&logoColor=white" alt="PayPal"></a>
</p>

[badge-npm]: https://img.shields.io/npm/v/google-mymaps.svg?style=flat-square
[badge-downloads]: https://img.shields.io/npm/dt/google-mymaps.svg?style=flat-square
[badge-build]: https://img.shields.io/github/actions/workflow/status/cedricdelpoux/google-mymaps/ci.yml?branch=main&style=flat-square
[badge-coverage]: https://img.shields.io/codecov/c/github/cedricdelpoux/google-mymaps/main.svg?flag=google-mymaps&style=flat-square
[badge-prs]: https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square
[badge-licence]: https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square
[badge-sponsor]: https://img.shields.io/badge/sponsor-%E2%99%A5-ea4aaa.svg?style=flat-square
[npm]: https://www.npmjs.com/package/google-mymaps
[actions]: https://github.com/cedricdelpoux/google-mymaps/actions/workflows/ci.yml
[codecov]: https://app.codecov.io/gh/cedricdelpoux/google-mymaps/tree/main/packages/google-mymaps
[contributing]: https://github.com/cedricdelpoux/google-mymaps/blob/main/CONTRIBUTING.md
[licence]: https://github.com/cedricdelpoux/google-mymaps/blob/main/LICENCE.md
[sponsor]: #support-this-project
