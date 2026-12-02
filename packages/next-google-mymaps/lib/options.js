const ENV_NAME = "NEXT_GOOGLE_MYMAPS_OPTIONS"

/**
 * @typedef {object} PathOptions
 * @property {string} [dataFile] JSON file the maps are written to when `next dev` or `next build` starts, ".google-mymaps/maps.json" by default. It is rewritten by every run, never reused.
 */

/**
 * @typedef {Omit<import("google-mymaps").Options, "logger"> & PathOptions} Options
 */

export const DEFAULT_PATHS = {
  dataFile: ".google-mymaps/maps.json",
}

/**
 * The next.config process hands the path to the server code that reads the
 * maps, which is bundled apart and does not see the config.
 *
 * @param {PathOptions} paths
 */
export const setPaths = ({dataFile}) => {
  process.env[ENV_NAME] = JSON.stringify({dataFile})
}

/** @param {PathOptions} [overrides] */
export const resolvePaths = (overrides = {}) => ({
  ...DEFAULT_PATHS,
  ...JSON.parse(process.env[ENV_NAME] || "{}"),
  ...overrides,
})
