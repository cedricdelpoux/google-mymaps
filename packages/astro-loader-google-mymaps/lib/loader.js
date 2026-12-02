import {fetchGoogleMymaps} from "google-mymaps"

import {createGoogleMymapsSchema} from "./schema.js"

const createLogger = (logger) => ({
  info: (message) => logger.info(message),
  warn: (message) => logger.warn(message),
  error: (message) => logger.error(message),
})

/**
 * Fetch the maps on every build and store one entry per map, its id being the id of the map.
 *
 * @param {Omit<import("google-mymaps").Options, "logger">} options The options of `google-mymaps`
 * @returns {import("astro/loaders").Loader}
 */
export function googleMymapsLoader(options) {
  return {
    name: "google-mymaps-loader",
    schema: createGoogleMymapsSchema(),
    load: async ({store, parseData, generateDigest, logger}) => {
      const {maps} = await fetchGoogleMymaps({
        ...options,
        logger: createLogger(logger),
      })

      for (const map of maps) {
        const digest = generateDigest(map)

        if (store.get(map.id)?.digest === digest) continue

        store.set({
          id: map.id,
          data: await parseData({id: map.id, data: map}),
          digest,
        })
      }

      const ids = new Set(maps.map(({id}) => id))

      for (const id of store.keys()) {
        if (!ids.has(id)) store.delete(id)
      }
    },
  }
}
