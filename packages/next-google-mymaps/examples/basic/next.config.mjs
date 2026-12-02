import {resolve} from "node:path"

import {withGoogleMymaps} from "next-google-mymaps"

const nextConfig = {
  // The adapter is linked from the monorepo, outside of this folder
  turbopack: {root: resolve(import.meta.dirname, "../../../..")},
}

export default withGoogleMymaps(nextConfig, {
  mapId: process.env.GOOGLE_MYMAPS_ID,
})
