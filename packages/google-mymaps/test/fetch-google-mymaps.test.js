import {afterEach, beforeEach, expect, test, vi} from "vitest"

import {fetchGoogleMymaps} from "../lib/fetch-google-mymaps.js"
import {KML} from "./fixtures.js"

const logger = {info: vi.fn(), warn: vi.fn(), error: vi.fn()}

beforeEach(() => {
  vi.clearAllMocks()
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url) =>
      url.endsWith("missing")
        ? new Response("", {status: 404})
        : new Response(KML)
    )
  )
})

afterEach(() => {
  vi.unstubAllGlobals()
})

test("fetches the maps in the order of the ids", async () => {
  const {maps, mapsCount} = await fetchGoogleMymaps({mapId: "b, a", logger})

  expect(mapsCount).toBe(2)
  expect(maps.map(({id}) => id)).toEqual(["b", "a"])
})

test("fetches again on every call", async () => {
  await fetchGoogleMymaps({mapId: "a", logger})
  await fetchGoogleMymaps({mapId: "a", logger})

  expect(fetch).toHaveBeenCalledTimes(2)
})

test("fails when a map fails", async () => {
  await expect(
    fetchGoogleMymaps({mapId: ["a", "missing"], logger})
  ).rejects.toThrow("Unknown Google My Maps missing")
})

test("logs the progress in debug mode only", async () => {
  await fetchGoogleMymaps({mapId: "a", logger})
  expect(logger.info).not.toHaveBeenCalled()

  await fetchGoogleMymaps({mapId: "a", logger, debug: true})
  expect(logger.info).toHaveBeenCalledWith('"Iceland": 2 layers, 1 points')
})

test("requires a map id", async () => {
  await expect(fetchGoogleMymaps({logger})).rejects.toThrow(
    "`mapId` option is required"
  )
})
