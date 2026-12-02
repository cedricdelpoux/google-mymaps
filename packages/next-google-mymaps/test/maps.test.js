import {mkdtemp, rm, writeFile} from "node:fs/promises"
import {tmpdir} from "node:os"
import {join} from "node:path"

import {afterEach, beforeEach, expect, test} from "vitest"

import {getMap, getMaps} from "../lib/maps.js"

let directory
let dataFile

beforeEach(async () => {
  directory = await mkdtemp(join(tmpdir(), "next-google-mymaps-maps-"))
  dataFile = join(directory, "maps.json")
  delete process.env.NEXT_GOOGLE_MYMAPS_OPTIONS
  await writeFile(
    dataFile,
    JSON.stringify([
      {id: "m1", name: "One", layers: []},
      {id: "m2", name: "Two", layers: []},
    ])
  )
})

afterEach(async () => {
  await rm(directory, {recursive: true, force: true})
})

test("reads the file the caller chooses", async () => {
  expect((await getMaps({dataFile})).map(({id}) => id)).toEqual(["m1", "m2"])
})

test("reads the file set by the config", async () => {
  process.env.NEXT_GOOGLE_MYMAPS_OPTIONS = JSON.stringify({dataFile})

  expect((await getMaps()).map(({id}) => id)).toEqual(["m1", "m2"])
})

test("explains a missing file", async () => {
  await expect(
    getMaps({dataFile: join(directory, "none.json")})
  ).rejects.toThrow("wrap the Next.js config with withGoogleMymaps()")
})

test("finds a map by its id", async () => {
  expect((await getMap("m2", {dataFile}))?.name).toBe("Two")
  expect(await getMap("nope", {dataFile})).toBeNull()
})
