const {createNodes} = require("./create-nodes")

const createLogger = ({reporter, debug}) => ({
  info: (message) => debug && reporter.info(`source-google-mymaps: ${message}`),
  warn: (message) => reporter.warn(`source-google-mymaps: ${message}`),
  error: (message) => reporter.error(`source-google-mymaps: ${message}`),
})

exports.sourceNodes = async (
  {actions, createContentDigest, createNodeId, reporter},
  pluginOptions = {}
) => {
  if (!Array.isArray(pluginOptions.ids)) {
    return
  }

  try {
    const {fetchGoogleMymaps} = await import("google-mymaps")
    const {maps} = await fetchGoogleMymaps({
      mapId: pluginOptions.ids,
      debug: pluginOptions.debug,
      logger: createLogger({reporter, debug: pluginOptions.debug}),
    })

    await createNodes({
      maps,
      name: pluginOptions.name,
      transform: pluginOptions.transform,
      actions,
      createContentDigest,
      createNodeId,
    })
  } catch (e) {
    if (pluginOptions.debug) {
      reporter.panic(`source-google-mymaps: `, e)
    } else {
      reporter.panic(`source-google-mymaps: ${e.message}`)
    }
  }
}
