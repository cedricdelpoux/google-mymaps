/**
 * @typedef {object} Logger
 * @property {(message: string) => void} info
 * @property {(message: string) => void} warn
 * @property {(message: string) => void} error
 */

/**
 * @typedef {object} FetchOptions
 * @property {string | string[]} mapId The id(s) of the maps to sync, found in their URL: https://www.google.com/maps/d/edit?mid=MAP_ID. The maps must be shared with "anyone with the link".
 * @property {boolean} [debug] Log the progress of every step
 * @property {Logger} [logger] Receives the messages of the fetch, `console` by default
 */

/** @param {string | string[] | undefined} mapId */
export const toIds = (mapId) =>
  [mapId ?? []]
    .flat()
    .flatMap((value) => String(value).split(","))
    .map((value) => value.trim())
    .filter(Boolean)
