import {readFile} from "node:fs/promises"
import {resolve} from "node:path"

import {resolvePaths} from "./options.js"

/**
 * @typedef {import("./options.js").PathOptions} PathOptions
 * @typedef {import("google-mymaps").GoogleMymaps} GoogleMymaps The map as Google My Maps describes it: its layers hold lines and points
 */

/**
 * The maps fetched when `next dev` or `next build` started, in the order of
 * the `mapId` option.
 *
 * @param {PathOptions} [paths]
 * @returns {Promise<GoogleMymaps[]>}
 */
export const getMaps = async (paths) => {
  const {dataFile} = resolvePaths(paths)

  try {
    return JSON.parse(
      await readFile(resolve(/*turbopackIgnore: true*/ dataFile), "utf8")
    )
  } catch (e) {
    if (e.code === "ENOENT") {
      throw new Error(
        `${dataFile} does not exist: wrap the Next.js config with withGoogleMymaps()`,
        {cause: e}
      )
    }

    throw e
  }
}

/**
 * @param {string} id The id of the map
 * @param {PathOptions} [paths]
 * @returns {Promise<GoogleMymaps | null>}
 */
export const getMap = async (id, paths) =>
  (await getMaps(paths)).find((map) => map.id === id) ?? null
