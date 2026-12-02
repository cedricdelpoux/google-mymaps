import {expect, test} from "vitest"

import {createGoogleMymapsSchema} from "../lib/schema.js"

const DATA = {
  id: "m1",
  name: "Iceland",
  layers: [
    {
      name: "Day 1",
      lineStrings: [
        {name: "Road", coordinates: [{longitude: -21.9, latitude: 64.1}]},
      ],
      points: [
        {name: "Start", coordinates: {longitude: -21.9, latitude: 64.1}},
      ],
    },
  ],
}

test("parses the data of a map", () => {
  expect(createGoogleMymapsSchema().parse(DATA)).toEqual(DATA)
})

test("accepts a description", () => {
  expect(
    createGoogleMymapsSchema().parse({...DATA, description: "Ring road"})
      .description
  ).toBe("Ring road")
})

test("rejects a point without coordinates", () => {
  expect(() =>
    createGoogleMymapsSchema().parse({
      ...DATA,
      layers: [{name: "Day 1", lineStrings: [], points: [{name: "Start"}]}],
    })
  ).toThrow()
})
