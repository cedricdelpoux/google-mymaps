import {afterEach, expect, test, vi} from "vitest"

import {fetchMap, getKmlUrl} from "../lib/google-mymaps.js"
import {KML, MAP} from "./fixtures.js"

afterEach(() => {
  vi.unstubAllGlobals()
})

const stubFetch = (response) => {
  const fetch = vi.fn().mockResolvedValue(response)

  vi.stubGlobal("fetch", fetch)

  return fetch
}

test("builds the URL of the KML export", () => {
  expect(getKmlUrl("a b")).toBe(
    "https://www.google.com/maps/d/kml?forcekml=1&mid=a%20b"
  )
})

test("downloads and parses a map", async () => {
  const fetch = stubFetch(new Response(KML))

  expect(await fetchMap("m1")).toEqual(MAP)
  expect(fetch).toHaveBeenCalledWith(getKmlUrl("m1"))
})

test.each([
  [404, "Unknown Google My Maps m1"],
  [403, "Forbidden Google My Maps m1"],
  [500, "Google My Maps m1 answered 500"],
])("fails on a %i answer", async (status, message) => {
  stubFetch(new Response("", {status}))

  await expect(fetchMap("m1")).rejects.toThrow(message)
})
