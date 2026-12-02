import {z} from "astro/zod"

const coordinates = z.object({
  longitude: z.number(),
  latitude: z.number(),
})

const layer = z.object({
  name: z.string(),
  lineStrings: z.array(
    z.object({name: z.string(), coordinates: z.array(coordinates)})
  ),
  points: z.array(z.object({name: z.string(), coordinates})),
})

/** The data of a map: its name, its description and its layers of lines and points. */
export const createGoogleMymapsSchema = () =>
  z.object({
    id: z.string(),
    name: z.string(),
    description: z.string().optional(),
    layers: z.array(layer),
  })
