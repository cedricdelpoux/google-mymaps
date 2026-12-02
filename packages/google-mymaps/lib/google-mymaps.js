import {parseKml} from "./kml.js"

/** @param {string} id */
export const getKmlUrl = (id) =>
  `https://www.google.com/maps/d/kml?forcekml=1&mid=${encodeURIComponent(id)}`

/**
 * Download a map as KML and parse it. The map must be shared with "anyone with
 * the link".
 *
 * @param {string} id
 * @returns {Promise<import("./kml.js").GoogleMymaps>}
 */
export const fetchMap = async (id) => {
  const response = await fetch(getKmlUrl(id))

  if (response.status === 404) throw new Error(`Unknown Google My Maps ${id}`)
  if (response.status === 403) {
    throw new Error(`Forbidden Google My Maps ${id}`)
  }
  if (!response.ok) {
    throw new Error(`Google My Maps ${id} answered ${response.status}`)
  }

  return parseKml(await response.text(), id)
}
