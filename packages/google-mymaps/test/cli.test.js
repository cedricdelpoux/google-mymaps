import {mkdtemp, readFile, rm} from "node:fs/promises"
import {tmpdir} from "node:os"
import {join} from "node:path"

import {beforeEach, expect, test, vi} from "vitest"

import {runCli} from "../lib/cli.js"
import {fetchGoogleMymaps} from "../lib/fetch-google-mymaps.js"

vi.mock("../lib/fetch-google-mymaps.js", () => ({fetchGoogleMymaps: vi.fn()}))

const logger = {info: vi.fn(), warn: vi.fn(), error: vi.fn()}

beforeEach(() => {
  vi.clearAllMocks()
  fetchGoogleMymaps.mockResolvedValue({
    maps: [{id: "a"}, {id: "b"}],
    mapsCount: 2,
  })
})

test("syncs with the options it is given", async () => {
  await runCli(["--map-id", "a,b", "--debug"], {env: {}, logger})

  expect(fetchGoogleMymaps).toHaveBeenCalledWith({
    logger,
    mapId: "a,b",
    debug: true,
  })
  expect(logger.info).toHaveBeenCalledWith("2 maps")
})

test("reads the ids from the environment", async () => {
  await runCli([], {env: {GOOGLE_MYMAPS_ID: "c"}, logger})

  expect(fetchGoogleMymaps).toHaveBeenCalledWith(
    expect.objectContaining({mapId: "c"})
  )
})

test("prints the usage", async () => {
  await runCli(["--help"], {env: {}, logger})

  expect(fetchGoogleMymaps).not.toHaveBeenCalled()
  expect(logger.info).toHaveBeenCalledWith(
    expect.stringContaining("Usage: google-mymaps")
  )
})

test("writes the maps as JSON", async () => {
  const directory = await mkdtemp(join(tmpdir(), "gm-cli-"))
  const out = join(directory, "data", "maps.json")

  try {
    await runCli(["--map-id", "a,b", "--out", out], {env: {}, logger})

    expect(JSON.parse(await readFile(out, "utf8"))).toEqual([
      {id: "a"},
      {id: "b"},
    ])
  } finally {
    await rm(directory, {recursive: true, force: true})
  }
})
