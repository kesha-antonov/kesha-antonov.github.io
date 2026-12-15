// Countries Kesha has visited, drawn at build time from Natural Earth (world-atlas, 110m).
// The map is served as two static SVG files, one per theme (src/pages/world-map*.svg.ts), so
// the 120 KB of paths stay out of the page HTML and load only when the map scrolls into view.
// An <img> cannot read the page's CSS variables, so each file carries its theme's colors.
import { feature } from 'topojson-client'
import { geoEqualEarth, geoPath } from 'd3-geo'
import world from 'world-atlas/countries-110m.json'

// ISO 3166 numeric codes of the 23 visited countries.
const VISITED = [643, 840, 112, 360, 702, 458, 704, 818, 376, 352, 792, 616, 276, 380, 250, 724, 499, 8, 756, 300, 246, 51, 764]

export const MAP_WIDTH = 960
export const MAP_HEIGHT = 470

// The --ink, --paper-deep and --sea values of src/styles/global.css.
export const MAP_THEMES = {
  light: { ink: '#141414', other: '#ece6cf', visited: '#6fa36a' },
  dark: { ink: '#ece5d3', other: '#1b1e24', visited: '#2f5d3a' },
}

function drawShapes () {
  const W = MAP_WIDTH, H = MAP_HEIGHT
  const countries = (feature(world as any, (world as any).objects.countries) as any).features.filter((f: any) => f.id !== '010') // no Antarctica
  const projection = geoEqualEarth().fitExtent([[6, 6], [W - 6, H - 6]], { type: 'FeatureCollection', features: countries } as any)
  const path = geoPath(projection).digits(1)

  // France in this dataset includes French Guiana; only European France was visited.
  const part = (f: any, keep: (x: number) => boolean) =>
    ({ ...f, geometry: { ...f.geometry, coordinates: f.geometry.coordinates.filter((poly: any) => keep(poly[0][0][0])) } })
  const shapes = countries.flatMap((f: any) => {
    const id = +f.id
    if (id !== 250) return [{ d: path(f) ?? '', kind: VISITED.includes(id) ? 'visited' : 'other' }]
    return [{ d: path(part(f, (x) => x > -30)) ?? '', kind: 'visited' }, { d: path(part(f, (x) => x <= -30)) ?? '', kind: 'other' }]
  })
  // Singapore is too small for the 110m map: mark it with a dot.
  const [sx, sy] = projection([103.82, 1.35]) ?? [0, 0]
  return { shapes, sx, sy }
}

export function worldMapSvg (theme: keyof typeof MAP_THEMES) {
  const c = MAP_THEMES[theme]
  const { shapes, sx, sy } = drawShapes()
  const style = `path{stroke:${c.ink};stroke-width:.9;stroke-linejoin:round}.other{fill:${c.other}}.visited{fill:${c.visited}}.dot{stroke:${c.ink};stroke-width:2}`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MAP_WIDTH} ${MAP_HEIGHT}" width="${MAP_WIDTH}" height="${MAP_HEIGHT}"><style>${style}</style>`
    + shapes.map((s: any) => `<path d="${s.d}" class="${s.kind}"/>`).join('')
    + `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="6" class="visited dot"/></svg>\n`
}
