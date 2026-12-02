import {createRequire} from "node:module"

import {afterEach, beforeEach, describe, expect, it, vi} from "vitest"

const require = createRequire(import.meta.url)
const {createSchemaCustomization, sourceNodes} = require("../gatsby-node.js")
const {createNodes} = require("../utils/create-nodes.js")

const KML = `<kml><Document><name>Iceland</name><description>Ring road</description>
  <Folder><name>Day 1</name>
    <Placemark><name>Road</name><LineString><coordinates>
      -21.9,64.1,0
      -21.8,64.2,0
    </coordinates></LineString></Placemark>
    <Placemark><name>Start</name><Point><coordinates>-21.9,64.1,0</coordinates></Point></Placemark>
  </Folder></Document></kml>`

const MAPS = [
  {
    id: "m1",
    name: "Iceland",
    description: "Ring road",
    layers: [{name: "Day 1", lineStrings: [], points: []}],
  },
]

const createApi = () => ({
  actions: {createNode: vi.fn(), createTypes: vi.fn()},
  createContentDigest: (value) => `digest-${value.name}`,
  createNodeId: (value) => `node-${value}`,
  reporter: {info: vi.fn(), warn: vi.fn(), error: vi.fn(), panic: vi.fn()},
})

const getNodes = ({actions}) =>
  actions.createNode.mock.calls.map(([node]) => node)

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response(KML))
  )
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe("createNodes", () => {
  it("creates one node per map, without the id of the map", async () => {
    const api = createApi()

    await createNodes({maps: MAPS, name: "travel", ...api})

    expect(getNodes(api)).toEqual([
      {
        id: "node-GoogleMyMaps-Iceland",
        internal: {
          type: "GoogleMyMaps",
          content: JSON.stringify({
            name: "Iceland",
            description: "Ring road",
            layers: MAPS[0].layers,
          }),
          contentDigest: "digest-Iceland",
        },
        sourceName: "travel",
        name: "Iceland",
        description: "Ring road",
        layers: MAPS[0].layers,
      },
    ])
  })

  it("lets the site transform a map", async () => {
    const api = createApi()

    await createNodes({
      maps: MAPS,
      transform: (map) => Object.assign(map, {polyline: "abc"}),
      ...api,
    })

    expect(getNodes(api)[0]).toMatchObject({polyline: "abc"})
    expect(getNodes(api)[0].sourceName).toBeUndefined()
  })
})

describe("sourceNodes", () => {
  it("creates the nodes of the downloaded maps", async () => {
    const api = createApi()

    await sourceNodes(api, {ids: ["m1"], name: "travel"})

    const [node] = getNodes(api)

    expect(node).toMatchObject({name: "Iceland", sourceName: "travel"})
    expect(node.layers[0].lineStrings[0].coordinates).toEqual([
      {longitude: -21.9, latitude: 64.1},
      {longitude: -21.8, latitude: 64.2},
    ])
    expect(node.layers[0].points[0].name).toBe("Start")
    expect(api.reporter.panic).not.toHaveBeenCalled()
  })

  it("does nothing without ids", async () => {
    const api = createApi()

    await sourceNodes(api, {})

    expect(fetch).not.toHaveBeenCalled()
    expect(getNodes(api)).toEqual([])
  })

  it("stops with the message of the error", async () => {
    const api = createApi()

    fetch.mockResolvedValue(new Response("", {status: 404}))
    await sourceNodes(api, {ids: ["gone"]})

    expect(api.reporter.panic).toHaveBeenCalledWith(
      "source-google-mymaps: Unknown Google My Maps gone"
    )
  })

  it("stops with the error when the plugin is in debug mode", async () => {
    const api = createApi()

    fetch.mockResolvedValue(new Response("", {status: 404}))
    await sourceNodes(api, {ids: ["gone"], debug: true})

    expect(api.reporter.panic).toHaveBeenCalledWith(
      "source-google-mymaps: ",
      expect.any(Error)
    )
  })
})

describe("createSchemaCustomization", () => {
  it("declares the types of the map", () => {
    const api = createApi()

    createSchemaCustomization(api)

    expect(api.actions.createTypes).toHaveBeenCalledWith(
      expect.stringContaining("type GoogleMyMaps implements Node")
    )
  })
})
