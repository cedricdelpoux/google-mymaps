import {mkdtemp, readFile, rm} from "node:fs/promises"
import {tmpdir} from "node:os"
import {join} from "node:path"

import {afterEach, beforeEach, expect, test, vi} from "vitest"

vi.mock("google-mymaps", () => ({fetchGoogleMymaps: vi.fn()}))

let directory
let fetchGoogleMymaps
let withGoogleMymaps

const sleep = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds))

beforeEach(async () => {
  directory = await mkdtemp(join(tmpdir(), "next-google-mymaps-"))
  // The config fetches once per process: every test needs a fresh module
  vi.resetModules()
  ;({fetchGoogleMymaps} = await import("google-mymaps"))
  ;({withGoogleMymaps} = await import("../index.js"))
  vi.spyOn(console, "log").mockImplementation(() => {})
  delete process.env.NEXT_GOOGLE_MYMAPS_FETCHED
  fetchGoogleMymaps.mockResolvedValue({maps: [{id: "m1"}], mapsCount: 1})
})

afterEach(async () => {
  vi.restoreAllMocks()
  await rm(directory, {recursive: true, force: true})
})

test("fetches when the dev server starts and writes the maps", async () => {
  const dataFile = join(directory, "data", "maps.json")

  await withGoogleMymaps({}, {mapId: "m1,m2", dataFile})(
    "phase-development-server",
    {}
  )

  expect(fetchGoogleMymaps).toHaveBeenCalledWith({
    mapId: "m1,m2",
    logger: expect.any(Object),
  })
  expect(JSON.parse(await readFile(dataFile, "utf8"))).toEqual([{id: "m1"}])
})

test("does not fetch for another phase", async () => {
  await withGoogleMymaps({}, {mapId: "m1"})("phase-production-server", {})

  expect(fetchGoogleMymaps).not.toHaveBeenCalled()
})

test("fetches once for the workers that load the config again", async () => {
  await withGoogleMymaps(
    {},
    {mapId: "m1", dataFile: join(directory, "maps.json")}
  )("phase-production-build", {})
  await sleep(0)
  await withGoogleMymaps(
    {},
    {mapId: "m1", dataFile: join(directory, "maps.json")}
  )("phase-production-build", {})

  expect(fetchGoogleMymaps).toHaveBeenCalledTimes(1)
})

test("returns the config it wraps", async () => {
  const nextConfig = {reactStrictMode: true}
  const options = {mapId: "m1"}

  expect(
    await withGoogleMymaps(nextConfig, options)("phase-production-server", {})
  ).toBe(nextConfig)
  expect(
    await withGoogleMymaps((phase) => ({phase}), options)(
      "phase-production-server",
      {}
    )
  ).toEqual({phase: "phase-production-server"})
})
