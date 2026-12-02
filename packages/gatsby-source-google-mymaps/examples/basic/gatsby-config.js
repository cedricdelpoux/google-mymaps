try {
  process.loadEnvFile()
} catch (e) {
  if (e.code !== "ENOENT") throw e
}

module.exports = {
  plugins: [
    {
      resolve: require.resolve(`../..`),
      options: {
        // Comma-separated ids of maps shared with "anyone with the link"
        ids: (process.env.GOOGLE_MYMAPS_ID || "").split(","),
        name: "travel",
        debug: true,
      },
    },
  ],
}
