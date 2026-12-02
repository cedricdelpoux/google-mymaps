import {XMLParser} from "fast-xml-parser"

/**
 * @typedef {{longitude: number, latitude: number}} Coordinates
 * @typedef {{name: string, coordinates: Coordinates[]}} LineString
 * @typedef {{name: string, coordinates: Coordinates}} Point
 * @typedef {{name: string, lineStrings: LineString[], points: Point[]}} Layer
 * @typedef {{id: string, name: string, description?: string, layers: Layer[]}} GoogleMymaps The map as Google My Maps describes it: its layers hold lines and points
 */

const parser = new XMLParser({parseTagValue: false})

const toArray = (value) => (value === undefined ? [] : [value].flat())

/** @param {string} text "longitude,latitude[,altitude]" */
const toCoordinates = (text) => {
  const [longitude, latitude] = text.trim().split(",")

  return {longitude: parseFloat(longitude), latitude: parseFloat(latitude)}
}

const toLineString = ({name, LineString}) => ({
  name,
  coordinates: String(LineString.coordinates)
    .split("\n")
    .filter((line) => line.trim())
    .map(toCoordinates),
})

const toPoint = ({name, Point}) => ({
  name,
  coordinates: toCoordinates(String(Point.coordinates)),
})

const toLayer = ({name, Placemark}) => {
  const placemarks = toArray(Placemark)

  return {
    name,
    lineStrings: placemarks
      .filter(({LineString}) => LineString)
      .map(toLineString),
    points: placemarks.filter(({Point}) => Point).map(toPoint),
  }
}

/**
 * Turn the KML export of a map into its layers, lines and points.
 *
 * @param {string} kml
 * @param {string} id
 * @returns {GoogleMymaps}
 */
export const parseKml = (kml, id) => {
  const Document = parser.parse(kml)?.kml?.Document

  if (!Document) throw new Error(`Invalid Google My Maps ${id}`)

  return {
    id,
    name: Document.name,
    description: Document.description,
    layers: toArray(Document.Folder).map(toLayer),
  }
}
