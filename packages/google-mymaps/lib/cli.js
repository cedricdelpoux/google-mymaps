import {mkdir, writeFile} from "node:fs/promises"
import {dirname} from "node:path"
import {parseArgs} from "node:util"

import {fetchGoogleMymaps} from "./fetch-google-mymaps.js"

const USAGE = `Usage: google-mymaps [options]

Fetch Google My Maps and print a summary. The maps must be shared with
"anyone with the link".

Options:
  --map-id <ids>  Comma-separated map ids (or GOOGLE_MYMAPS_ID)
  --out <file>    Write the maps as JSON
  --debug         Log the progress of every step
  --help          Show this help
`

/**
 * @param {string[]} args
 * @param {{env?: Record<string, string | undefined>, logger?: import("./options.js").Logger}} [context]
 */
export async function runCli(args, {env = process.env, logger = console} = {}) {
  const {values} = parseArgs({
    args,
    options: {
      "map-id": {type: "string"},
      out: {type: "string"},
      debug: {type: "boolean"},
      help: {type: "boolean"},
    },
  })

  if (values.help) {
    logger.info(USAGE)
    return
  }

  const {maps, mapsCount} = await fetchGoogleMymaps({
    logger,
    mapId: values["map-id"] ?? env.GOOGLE_MYMAPS_ID,
    debug: values.debug,
  })

  if (values.out) {
    await mkdir(dirname(values.out), {recursive: true})
    await writeFile(values.out, JSON.stringify(maps))
  }

  logger.info(`${mapsCount} maps`)
}
