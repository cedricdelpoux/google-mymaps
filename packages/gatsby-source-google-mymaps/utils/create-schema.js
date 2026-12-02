exports.createSchema = ({actions}) => {
  actions.createTypes(`
    type GoogleMyMaps implements Node {
      name: String!
      description: String
      layers: [Layer!]!
    }

    type Layer {
      name: String!
      lineStrings: [LineString!]!
      points: [Point!]!
    }

    type LineString {
      name: String!
      coordinates: [Coordinate]
    }

    type Point {
      name: String!
      coordinates: Coordinate
    }

    type Coordinate {
      longitude: Float!
      latitude: Float!
    }
  `)
}
