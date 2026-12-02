<div align="center">
  <h1>astro-loader-google-mymaps</h1>
  <br/>
  <p>
    <img src="./logo.svg" alt="astro-loader-google-mymaps" height="100px">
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

Astro content loader to use Google My Maps as a data source

The download is done by [google-mymaps](https://github.com/cedricdelpoux/google-mymaps/tree/main/packages/google-mymaps), which works without Astro too. This loader fetches the maps again on every build and turns them into a content collection with one entry per map. The maps must be [shared](https://github.com/cedricdelpoux/google-mymaps/tree/main/packages/google-mymaps#sharing) with "anyone with the link".

## Installation

It requires Node.js 22.12 or later. Download the package from the npm registry:

```shell
npm install astro-loader-google-mymaps
```

## Usage

```ts
// src/content.config.ts
import {defineCollection} from "astro:content"
import {
  createGoogleMymapsSchema,
  googleMymapsLoader,
} from "astro-loader-google-mymaps"

const maps = defineCollection({
  loader: googleMymapsLoader({mapId: ["MAP_ID_1", "MAP_ID_2"]}),
  schema: createGoogleMymapsSchema(),
})

export const collections = {maps}
```

The loader takes the options of [google-mymaps](https://github.com/cedricdelpoux/google-mymaps/tree/main/packages/google-mymaps#options), except `logger`.

```astro
---
import {getCollection} from "astro:content"

const maps = await getCollection("maps")
---

{maps.map(({data}) => <p>{data.name}: {data.layers.length} layers</p>)}
```

## Entries

The id of an entry is the id of the map. Its data holds the `name`, the `description` and the `layers` of the map. A layer holds its `name`, its `lineStrings` (a `name` and the `coordinates` of the route) and its `points` (a `name` and its `coordinates`). A coordinate is `{longitude, latitude}`.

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

[badge-npm]: https://img.shields.io/npm/v/astro-loader-google-mymaps.svg?style=flat-square
[badge-downloads]: https://img.shields.io/npm/dt/astro-loader-google-mymaps.svg?style=flat-square
[badge-build]: https://img.shields.io/github/actions/workflow/status/cedricdelpoux/google-mymaps/ci.yml?branch=main&style=flat-square
[badge-coverage]: https://img.shields.io/codecov/c/github/cedricdelpoux/google-mymaps/main.svg?flag=astro-loader-google-mymaps&style=flat-square
[badge-prs]: https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square
[badge-licence]: https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square
[badge-sponsor]: https://img.shields.io/badge/sponsor-%E2%99%A5-ea4aaa.svg?style=flat-square
[npm]: https://www.npmjs.com/package/astro-loader-google-mymaps
[actions]: https://github.com/cedricdelpoux/google-mymaps/actions/workflows/ci.yml
[codecov]: https://app.codecov.io/gh/cedricdelpoux/google-mymaps/tree/main/packages/astro-loader-google-mymaps
[contributing]: https://github.com/cedricdelpoux/google-mymaps/blob/main/CONTRIBUTING.md
[licence]: https://github.com/cedricdelpoux/google-mymaps/blob/main/LICENCE.md
[sponsor]: #support-this-project
