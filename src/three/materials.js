/**
 * Shared PBR materials for the placeholder villa.
 * Created once and reused (fewer GPU programs, fewer draw-state changes).
 * Textures are tiny procedurally generated canvases: no downloads.
 */
import * as THREE from 'three'

function noiseTexture({ size = 256, base = 200, spread = 26, streaks = false, repeat = 4 } = {}) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  const img = ctx.createImageData(size, size)
  for (let y = 0; y < size; y++) {
    const row = streaks ? Math.sin(y * 0.35) * 8 + Math.sin(y * 0.07) * 10 : 0
    for (let x = 0; x < size; x++) {
      const v = base + row + (Math.random() - 0.5) * spread
      const i = (y * size + x) * 4
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v
      img.data[i + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(repeat, repeat)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

let cache = null

export function getMaterials() {
  if (cache) return cache
  const concreteMap = noiseTexture({ base: 225, spread: 22, repeat: 3 })
  const woodMap = noiseTexture({ base: 205, spread: 30, streaks: true, repeat: 2 })

  cache = {
    concrete: new THREE.MeshStandardMaterial({ color: '#dcd6cb', map: concreteMap, roughness: 0.92 }),
    concreteDark: new THREE.MeshStandardMaterial({ color: '#8e887d', map: concreteMap, roughness: 0.95 }),
    stone: new THREE.MeshStandardMaterial({ color: '#a39684', map: concreteMap, roughness: 0.85 }),
    charcoal: new THREE.MeshStandardMaterial({ color: '#232220', roughness: 0.6, metalness: 0.2 }),
    wood: new THREE.MeshStandardMaterial({ color: '#9a7350', map: woodMap, roughness: 0.65 }),
    woodLight: new THREE.MeshStandardMaterial({ color: '#c39d72', map: woodMap, roughness: 0.6 }),
    floor: new THREE.MeshStandardMaterial({ color: '#d8ccb6', map: concreteMap, roughness: 0.55 }),
    gold: new THREE.MeshStandardMaterial({ color: '#b89b5e', roughness: 0.28, metalness: 1 }),
    fabric: new THREE.MeshStandardMaterial({ color: '#cdc4b3', roughness: 1 }),
    fabricDark: new THREE.MeshStandardMaterial({ color: '#5d574e', roughness: 1 }),
    travertine: new THREE.MeshStandardMaterial({ color: '#e3d8c4', map: concreteMap, roughness: 0.5 }),
    glass: new THREE.MeshStandardMaterial({
      color: '#9fb3b6',
      roughness: 0.05,
      metalness: 0.6,
      transparent: true,
      opacity: 0.2,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    glassDark: new THREE.MeshStandardMaterial({ color: '#2b3235', roughness: 0.08, metalness: 0.7 }),
    water: new THREE.MeshStandardMaterial({ color: '#5f7a7d', roughness: 0.04, metalness: 0.85 }),
    foliage: new THREE.MeshStandardMaterial({ color: '#6f7660', roughness: 0.95, flatShading: true }),
    foliageLight: new THREE.MeshStandardMaterial({ color: '#8b8f6d', roughness: 0.95, flatShading: true }),
    trunk: new THREE.MeshStandardMaterial({ color: '#4a433a', roughness: 1 }),
    ground: new THREE.MeshStandardMaterial({ color: '#d9d0c0', roughness: 1 }),
    lawn: new THREE.MeshStandardMaterial({ color: '#a7a689', roughness: 1 }),
    lamp: new THREE.MeshStandardMaterial({ color: '#f3d9a4', emissive: '#ffcf86', emissiveIntensity: 2, roughness: 0.4 }),
  }
  return cache
}
