import {defineCollection} from "astro:content"
import {
  createGoogleMymapsSchema,
  googleMymapsLoader,
} from "astro-loader-google-mymaps"

const maps = defineCollection({
  loader: googleMymapsLoader({mapId: process.env.GOOGLE_MYMAPS_ID}),
  schema: createGoogleMymapsSchema(),
})

export const collections = {maps}
