// Copies the Draco decoder that ships with three.js into /public/draco
// so compressed GLB files can be decoded without relying on a third-party CDN.
// Run: npm run copy:draco  (only needed after upgrading three)
import { cpSync, mkdirSync } from 'node:fs'
const src = 'node_modules/three/examples/jsm/libs/draco/gltf/'
const dest = 'public/draco/'
mkdirSync(dest, { recursive: true })
cpSync(src, dest, { recursive: true })
console.log(`Draco decoder copied to ${dest}`)
