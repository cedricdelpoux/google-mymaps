/**
 * One `GoogleMyMaps` node per map. The `transform` option can add fields to
 * the map before its node is created.
 */
exports.createNodes = async ({
  maps,
  name,
  transform,
  actions,
  createContentDigest,
  createNodeId,
}) => {
  for (const synced of maps) {
    // The id of the map would replace the id of the node
    const map = {...synced}

    delete map.id

    if (typeof transform === "function") {
      transform(map)
    }

    await actions.createNode({
      id: createNodeId(`GoogleMyMaps-${map.name}`),
      internal: {
        type: "GoogleMyMaps",
        content: JSON.stringify(map),
        contentDigest: createContentDigest(map),
      },
      sourceName: name || undefined,
      ...map,
    })
  }
}
