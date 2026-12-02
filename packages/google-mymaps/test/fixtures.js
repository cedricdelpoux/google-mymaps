export const KML = `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>Iceland</name>
    <description><![CDATA[Ring road]]></description>
    <Folder>
      <name>Day 1</name>
      <Placemark>
        <name>Road</name>
        <LineString>
          <tessellate>1</tessellate>
          <coordinates>
            -21.9,64.1,0
            -21.8,64.2,0
          </coordinates>
        </LineString>
      </Placemark>
      <Placemark>
        <name>2024</name>
        <Point><coordinates>-21.9,64.1,0</coordinates></Point>
      </Placemark>
    </Folder>
    <Folder>
      <name>Empty</name>
    </Folder>
  </Document>
</kml>`

export const MAP = {
  id: "m1",
  name: "Iceland",
  description: "Ring road",
  layers: [
    {
      name: "Day 1",
      lineStrings: [
        {
          name: "Road",
          coordinates: [
            {longitude: -21.9, latitude: 64.1},
            {longitude: -21.8, latitude: 64.2},
          ],
        },
      ],
      points: [{name: "2024", coordinates: {longitude: -21.9, latitude: 64.1}}],
    },
    {name: "Empty", lineStrings: [], points: []},
  ],
}
