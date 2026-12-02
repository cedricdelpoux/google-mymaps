<div align="center">
  <h1>gatsby-source-google-mymaps</h1>
  <br/>
  <p>
    <img src="./logo.svg" alt="gatsby-source-google-mymaps" height="100px">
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

Gatsby plugin to use Google My Maps as a data source

The download is done by [google-mymaps](https://github.com/cedricdelpoux/google-mymaps/tree/main/packages/google-mymaps), which works without Gatsby too. Every build fetches the maps again, and this plugin turns them into Gatsby nodes. The maps must be [shared](https://github.com/cedricdelpoux/google-mymaps/tree/main/packages/google-mymaps#sharing) with "anyone with the link".

## Usage

1. Download `gatsby-source-google-mymaps` from the npm registry. It requires Node.js 22.12 or later.

```shell
npm install gatsby-source-google-mymaps
```

2. Add the plugin in your `gatsby-config.js` file

```js
module.exports = {
  plugins: [
    {
      resolve: "gatsby-source-google-mymaps",
      options: {
        // The ids of your maps
        ids: ["MAP_ID_1", "MAP_ID_2"],
        // Optional: the `sourceName` of the nodes
        name: "travels",
        // Optional: change a map before its node is created
        transform: (map) => {
          map.route = map.layers.flatMap(({lineStrings}) =>
            lineStrings.flatMap(({coordinates}) => coordinates)
          )
        },
        // Optional: for a better stack trace and more information
        debug: true,
      },
    },
  ],
}
```

## Nodes

| Node           | Fields                                                                   |
| -------------- | ------------------------------------------------------------------------ |
| `GoogleMyMaps` | `name`, `description`, `layers`, `sourceName`, and what `transform` adds |

A layer holds its `name`, its `lineStrings` (a `name` and the `coordinates` of the route) and its `points` (a `name` and its `coordinates`). A coordinate is `{longitude, latitude}`.

```graphql
{
  allGoogleMyMaps {
    nodes {
      name
      layers {
        name
        lineStrings {
          coordinates {
            longitude
            latitude
          }
        }
        points {
          name
        }
      }
    }
  }
}
```

## Showcase

You are using `gatsby-source-google-mymaps` for your website?
Thank you!

Please add your website to the [Showcase](./showcase.yml)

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

[badge-npm]: https://img.shields.io/npm/v/gatsby-source-google-mymaps.svg?style=flat-square
[badge-downloads]: https://img.shields.io/npm/dt/gatsby-source-google-mymaps.svg?style=flat-square
[badge-build]: https://img.shields.io/github/actions/workflow/status/cedricdelpoux/google-mymaps/ci.yml?branch=main&style=flat-square
[badge-coverage]: https://img.shields.io/codecov/c/github/cedricdelpoux/google-mymaps/main.svg?flag=gatsby-source-google-mymaps&style=flat-square
[badge-prs]: https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square
[badge-licence]: https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square
[badge-sponsor]: https://img.shields.io/badge/sponsor-%E2%99%A5-ea4aaa.svg?style=flat-square
[npm]: https://www.npmjs.com/package/gatsby-source-google-mymaps
[actions]: https://github.com/cedricdelpoux/google-mymaps/actions/workflows/ci.yml
[codecov]: https://app.codecov.io/gh/cedricdelpoux/google-mymaps/tree/main/packages/gatsby-source-google-mymaps
[contributing]: https://github.com/cedricdelpoux/google-mymaps/blob/main/CONTRIBUTING.md
[licence]: https://github.com/cedricdelpoux/google-mymaps/blob/main/LICENCE.md
[sponsor]: #support-this-project
