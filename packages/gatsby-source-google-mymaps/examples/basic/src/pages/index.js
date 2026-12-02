import {graphql} from "gatsby"
import React from "react"

const PageIndex = ({data: {allGoogleMyMaps}}) => {
  return (
    <>
      <h1>Google My Maps</h1>
      <ul>
        {allGoogleMyMaps.nodes.map(({id, name, layers}) => (
          <li key={id}>
            {name}: {layers.length} layers,{" "}
            {layers.reduce((count, {points}) => count + points.length, 0)}{" "}
            points
          </li>
        ))}
      </ul>
    </>
  )
}

export default PageIndex

export const pageQuery = graphql`
  query IndexQuery {
    allGoogleMyMaps {
      nodes {
        id
        name
        layers {
          name
          points {
            name
          }
        }
      }
    }
  }
`
