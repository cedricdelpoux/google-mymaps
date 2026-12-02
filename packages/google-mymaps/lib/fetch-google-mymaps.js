import {fetchMap} from "./google-mymaps.js"
import {toIds} from "./options.js"

/**
 * Fetch the maps of Google My Maps. Everything is fetched again on every
 * call: nothing is kept between two runs.
 *
 * @param {import("./options.js").FetchOptions} options
 * @returns {Promise<{maps: import("./kml.js").GoogleMymaps[], mapsCount: number}>}
 */
export async function fetchGoogleMymaps({
  mapId,
  debug = false,
  logger = console,
}) {
  const ids = toIds(mapId)

  if (ids.length === 0) {
    throw new Error("Google My Maps: the `mapId` option is required")
  }

  const maps = await Promise.all(
    ids.map(async (id) => {
      const map = await fetchMap(id)

      if (debug) {
        const pointsCount = map.layers.reduce(
          (count, {points}) => count + points.length,
          0
        )

        logger.info(
          `"${map.name}": ${map.layers.length} layers, ${pointsCount} points`
        )
      }

      return map
    })
  )

  return {maps, mapsCount: maps.length}
}
