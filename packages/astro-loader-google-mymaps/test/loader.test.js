import {beforeEach, expect, test, vi} from "vitest"

import {fetchGoogleMymaps} from "google-mymaps"

import {googleMymapsLoader} from "../index.js"

vi.mock("google-mymaps", () => ({fetchGoogleMymaps: vi.fn()}))

const map = (id, extra = {}) => ({id, name: `Map ${id}`, layers: [], ...extra})

const createStore = (entries = {}) => {
  const entriesById = new Map(Object.entries(entries))

  return {
    get: (id) => entriesById.get(id),
    set: vi.fn((entry) => entriesById.set(entry.id, entry)),
    delete: vi.fn((id) => entriesById.delete(id)),
    keys: () => [...entriesById.keys()],
  }
}

const createContext = (store = createStore()) => ({
  store,
  parseData: vi.fn(async ({data}) => data),
  generateDigest: vi.fn((data) => JSON.stringify(data)),
  logger: {info: vi.fn(), warn: vi.fn(), error: vi.fn()},
})

beforeEach(() => {
  vi.clearAllMocks()
  fetchGoogleMymaps.mockResolvedValue({maps: [map("m1"), map("m2")]})
})

test("fetches the maps with the options", async () => {
  await googleMymapsLoader({mapId: "m1,m2"}).load(createContext())

  expect(fetchGoogleMymaps).toHaveBeenCalledWith({
    mapId: "m1,m2",
    logger: expect.objectContaining({info: expect.any(Function)}),
  })
})

test("stores one entry per map", async () => {
  const context = createContext()

  await googleMymapsLoader({mapId: "m1,m2"}).load(context)

  expect(context.store.keys()).toEqual(["m1", "m2"])
  expect(context.store.get("m2").data).toMatchObject({
    id: "m2",
    name: "Map m2",
  })
})

test("leaves an unchanged entry alone", async () => {
  const context = createContext(
    createStore({m1: {id: "m1", digest: JSON.stringify(map("m1"))}})
  )

  await googleMymapsLoader({mapId: "m1,m2"}).load(context)

  expect(context.store.set).toHaveBeenCalledTimes(1)
  expect(context.store.set).toHaveBeenCalledWith(
    expect.objectContaining({id: "m2"})
  )
})

test("removes the entries of the maps that are gone", async () => {
  const context = createContext(createStore({gone: {id: "gone"}}))

  await googleMymapsLoader({mapId: "m1,m2"}).load(context)

  expect(context.store.delete).toHaveBeenCalledWith("gone")
  expect(context.store.keys()).toEqual(["m1", "m2"])
})

test("forwards the logs of the fetch to Astro", async () => {
  const context = createContext()

  fetchGoogleMymaps.mockImplementation(async ({logger}) => {
    logger.info("hello")
    return {maps: []}
  })
  await googleMymapsLoader({mapId: "m1"}).load(context)

  expect(context.logger.info).toHaveBeenCalledWith("hello")
})
