import {expect, test} from "vitest"

import {parseKml} from "../lib/kml.js"
import {KML, MAP} from "./fixtures.js"

test("parses the layers, the lines and the points", () => {
  expect(parseKml(KML, "m1")).toEqual(MAP)
})

test("keeps a numeric name as a string", () => {
  expect(parseKml(KML, "m1").layers[0].points[0].name).toBe("2024")
})

test("handles a map without a layer", () => {
  const kml = "<kml><Document><name>Empty</name></Document></kml>"

  expect(parseKml(kml, "m2")).toEqual({
    id: "m2",
    name: "Empty",
    description: undefined,
    layers: [],
  })
})

test("handles a single layer with a single placemark", () => {
  const kml = `<kml><Document><name>A</name><Folder><name>L</name>
    <Placemark><name>P</name><Point><coordinates>1,2,0</coordinates></Point></Placemark>
  </Folder></Document></kml>`

  expect(parseKml(kml, "m3").layers).toEqual([
    {
      name: "L",
      lineStrings: [],
      points: [{name: "P", coordinates: {longitude: 1, latitude: 2}}],
    },
  ])
})

test("rejects what is not a KML document", () => {
  expect(() => parseKml("<html></html>", "m4")).toThrow(
    "Invalid Google My Maps m4"
  )
})
