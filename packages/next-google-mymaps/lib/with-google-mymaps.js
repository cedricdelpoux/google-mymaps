import {mkdir, writeFile} from "node:fs/promises"
import {dirname, resolve} from "node:path"

import {fetchGoogleMymaps} from "google-mymaps"

import {DEFAULT_PATHS, setPaths} from "./options.js"

const FETCH_PHASES = ["phase-development-server", "phase-production-build"]
const FETCHED_ENV_NAME = "NEXT_GOOGLE_MYMAPS_FETCHED"

const logger = {
  info: (message) => console.log(`google-mymaps: ${message}`),
  warn: (message) => console.warn(`google-mymaps: ${message}`),
  error: (message) => console.error(`google-mymaps: ${message}`),
}

/** @param {import("./options.js").Options} settings */
const fetchMaps = async ({dataFile, ...options}) => {
  const {maps, mapsCount} = await fetchGoogleMymaps({...options, logger})
  const file = resolve(dataFile)

  await mkdir(dirname(file), {recursive: true})
  await writeFile(file, JSON.stringify(maps))
  logger.info(`${mapsCount} maps fetched in ${dataFile}`)
}

let fetching

/**
 * Wrap a Next.js config so that the maps are fetched once when `next dev` or
 * `next build` starts.
 *
 * @param {object | ((phase: string, context: object) => object | Promise<object>)} nextConfig
 * @param {import("./options.js").Options} options
 */
export const withGoogleMymaps = (nextConfig = {}, options) => {
  const settings = {...DEFAULT_PATHS, ...options}

  return async (phase, context) => {
    setPaths(settings)

    // Next loads the config again in its workers, which inherit the environment
    const isFetched = fetching || process.env[FETCHED_ENV_NAME]

    if (FETCH_PHASES.includes(phase) && !isFetched) {
      process.env[FETCHED_ENV_NAME] = "1"
      fetching = fetchMaps(settings)
    }
    await fetching

    return typeof nextConfig === "function"
      ? nextConfig(phase, context)
      : nextConfig
  }
}
