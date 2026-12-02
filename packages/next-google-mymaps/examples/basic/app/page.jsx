import {getMaps} from "next-google-mymaps/maps"

export default async function Page() {
  const maps = await getMaps()

  return (
    <>
      <h1>Google My Maps</h1>
      <ul>
        {maps.map(({id, name, layers}) => (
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
