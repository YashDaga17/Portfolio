"use client"

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { CarFront, MapPin, Menu, Navigation, Trophy, X } from "lucide-react"

type WorldProps = { onArtifact: (index: number) => void }
type GameStatus = { location: string; driving: boolean; visited: string[]; nearby: string | null; lastFound: string | null; x: number; z: number }

const destinations = [
  { id: "forge", name: "ForgeOS garage", label: "FORGEOS", x: -13, z: -12, accent: 0x73ebaf, index: 0 },
  { id: "auralis", name: "Auralis creator studio", label: "AURALIS", x: 13, z: -12, accent: 0xd4a9ff, index: 1 },
  { id: "fit", name: "Fit AI Chain park", label: "FIT AI CHAIN", x: 13, z: 13, accent: 0xffa276, index: 2 },
]

const storyBeats = [
  { eyebrow: "CHAPTER 01 / THE FOUNDATION", title: "Computer Science at VIT–AP", summary: "A B.Tech in Computer Science (2020–24) gave me the foundations. I started turning curiosity into working interfaces, apps, and prototypes." },
  { eyebrow: "CHAPTER 02 / PRODUCT ENGINEERING", title: "Learning to ship for real users", summary: "Early work across Applib, EJY Health, and Timechain Labs led into software engineering at Elanco, building and improving production TypeScript and Next.js experiences." },
  { eyebrow: "CHAPTER 03 / AI SYSTEMS", title: "From experiments to AI pipelines", summary: "At Vaia × Hack2Skill I built AI-assisted financial analysis. Today at Sutra AI, I work on Python and Gemini verification pipelines, with a focus on latency and accuracy." },
]

function makeMaterial(value: number, roughness = 0.9) {
  return new THREE.MeshStandardMaterial({ color: value, roughness, metalness: 0.04 })
}

/** Owns keyboard state separately from the WebGL scene lifecycle. */
function useGameInput() {
  const keysRef = useRef(new Set<string>())

  useEffect(() => {
    const keyDown = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement || event.target instanceof HTMLButtonElement) return
      const key = event.key.toLowerCase()
      if (["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright", "shift", "e", "f"].includes(key)) event.preventDefault()
      keysRef.current.add(key)
    }
    const keyUp = (event: KeyboardEvent) => keysRef.current.delete(event.key.toLowerCase())
    const clearKeys = () => keysRef.current.clear()
    const onVisibilityChange = () => { if (document.hidden) clearKeys() }

    window.addEventListener("keydown", keyDown)
    window.addEventListener("keyup", keyUp)
    window.addEventListener("blur", clearKeys)
    document.addEventListener("visibilitychange", onVisibilityChange)
    return () => {
      window.removeEventListener("keydown", keyDown)
      window.removeEventListener("keyup", keyUp)
      window.removeEventListener("blur", clearKeys)
      document.removeEventListener("visibilitychange", onVisibilityChange)
      clearKeys()
    }
  }, [])

  return keysRef
}

export default function InteractiveWorld({ onArtifact }: WorldProps) {
  const mount = useRef<HTMLDivElement>(null)
  const selectRef = useRef(onArtifact)
  const keysRef = useGameInput()
  const [loading, setLoading] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [endingDismissed, setEndingDismissed] = useState(false)
  const [status, setStatus] = useState<GameStatus>({ location: "Koramangala", driving: false, visited: [], nearby: null, lastFound: null, x: 0, z: 6 })
  selectRef.current = onArtifact

  useEffect(() => {
    const host = mount.current
    if (!host) return
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x8a5a71)
    scene.fog = new THREE.FogExp2(0x8a5a71, 0.006)

    const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 180)
    camera.position.set(0, 5, 13)
    const renderer = new THREE.WebGLRenderer({ alpha: false, antialias: true, powerPreference: "high-performance" })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.28
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    host.appendChild(renderer.domElement)

    scene.add(new THREE.HemisphereLight(0xffd5b0, 0x41504c, 2.15))
    const sun = new THREE.DirectionalLight(0xffb45c, 4.1)
    sun.position.set(-24, 35, 20)
    sun.castShadow = true
    sun.shadow.mapSize.set(2048, 2048)
    sun.shadow.camera.left = -52; sun.shadow.camera.right = 52
    sun.shadow.camera.top = 52; sun.shadow.camera.bottom = -52
    sun.shadow.camera.near = 1; sun.shadow.camera.far = 110
    sun.shadow.camera.updateProjectionMatrix()
    // Increase depth precision on broad, nearly flat street surfaces.
    sun.shadow.bias = -0.00035
    sun.shadow.normalBias = 0.035
    scene.add(sun)
    const fill = new THREE.PointLight(0x62d9f2, 110, 75, 2)
    fill.position.set(4, 8, -8)
    scene.add(fill)

    const city = new THREE.Group()
    scene.add(city)
    const asphalt = makeMaterial(0x79554c)
    const pavement = makeMaterial(0xc18a5d)
    const lanePaint = new THREE.MeshBasicMaterial({ color: 0xffcf60 })
    const whitePaint = new THREE.MeshBasicMaterial({ color: 0xffeed5 })
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), makeMaterial(0x66824e))
    ground.rotation.x = -Math.PI / 2
    ground.position.y = -0.13
    ground.receiveShadow = true
    city.add(ground)

    const plane = (width: number, depth: number, x: number, z: number, material: THREE.Material, y = 0) => {
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), material)
      mesh.rotation.x = -Math.PI / 2
      mesh.position.set(x, y, z)
      mesh.receiveShadow = true
      city.add(mesh)
      return mesh
    }
    // A small, explorable street grid gives the scene its Bengaluru neighborhood scale.
    for (const road of [-25, 0, 25]) {
      // Offset perpendicular planes slightly to prevent z-fighting at junctions.
      plane(9, 112, road, 0, asphalt, 0.012)
      plane(112, 9, 0, road, asphalt, 0)
      plane(2.4, 112, road - 5.8, 0, pavement, 0.018)
      plane(2.4, 112, road + 5.8, 0, pavement, 0.018)
      plane(112, 2.4, 0, road - 5.8, pavement, 0.006)
      plane(112, 2.4, 0, road + 5.8, pavement, 0.006)
      for (let dash = -52; dash <= 52; dash += 8) {
        const lineA = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 3.6), lanePaint)
        lineA.rotation.x = -Math.PI / 2; lineA.position.set(road, 0.025, dash); city.add(lineA)
        const lineB = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.13), lanePaint)
        lineB.rotation.x = -Math.PI / 2; lineB.position.set(dash, 0.025, road); city.add(lineB)
      }
    }
    // Zebra crossings at the central junctions.
    for (const crossing of [-5, -3.8, -2.6, -1.4, 1.4, 2.6, 3.8, 5]) {
      for (const z of [-4.9, 4.9]) {
        const stripe = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 3.5), whitePaint)
        stripe.rotation.x = -Math.PI / 2; stripe.position.set(crossing, 0.032, z); city.add(stripe)
      }
      for (const x of [-4.9, 4.9]) {
        const stripe = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 0.75), whitePaint)
        stripe.rotation.x = -Math.PI / 2; stripe.position.set(x, 0.032, crossing); city.add(stripe)
      }
    }

    const facadeColors = [0xc66d58, 0x7968aa, 0xd29a55, 0x438277, 0xa65f70, 0x527c9c, 0xd28558]
    const windowMaterials = [0x80bad1, 0xf2c573, 0xbad5c6].map((tone) => new THREE.MeshStandardMaterial({ color: tone, emissive: tone, emissiveIntensity: 0.13, roughness: 0.38 }))
    let buildingNumber = 0
    for (const bx of [-38, -13, 13, 38]) {
      for (const bz of [-38, -13, 13, 38]) {
        if (Math.abs(bx) < 16 && Math.abs(bz) < 16) continue
        const width = 7.5 + ((buildingNumber * 7) % 4)
        const depth = 7.5 + ((buildingNumber * 3) % 4)
        const floors = 2 + (buildingNumber % 4)
        const height = 2 + floors * 1.55
        const facade = makeMaterial(facadeColors[buildingNumber % facadeColors.length])
        const block = new THREE.Group()
        block.position.set(bx, 0, bz)
        const shell = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), facade)
        shell.position.y = height / 2
        block.add(shell)
        const roof = new THREE.Mesh(new THREE.BoxGeometry(width + 0.3, 0.24, depth + 0.3), makeMaterial(0x393944))
        roof.position.y = height + 0.11
        block.add(roof)
        // Windows facing the street grid.
        const windowGeo = new THREE.BoxGeometry(0.9, 0.65, 0.08)
        for (let floorIndex = 0; floorIndex < floors; floorIndex++) {
          for (let column = -1; column <= 1; column++) {
            const windowMesh = new THREE.Mesh(windowGeo, windowMaterials[(buildingNumber + floorIndex + column + 9) % windowMaterials.length])
            windowMesh.position.set(column * 1.8, 1.1 + floorIndex * 1.55, depth / 2 + 0.045)
            block.add(windowMesh)
          }
        }
        if (buildingNumber % 3 === 0) {
          const awning = new THREE.Mesh(new THREE.BoxGeometry(width * 0.8, 0.34, 0.6), makeMaterial(buildingNumber % 2 ? 0x1d8a76 : 0xd67a47))
          awning.position.set(0, 1.3, depth / 2 + 0.3)
          block.add(awning)
          const sign = new THREE.Mesh(new THREE.BoxGeometry(width * 0.72, 0.55, 0.12), makeMaterial(0xe3b34f))
          sign.position.set(0, 2.05, depth / 2 + 0.08)
          block.add(sign)
        }
        block.traverse((part) => { if (part instanceof THREE.Mesh) { part.castShadow = true; part.receiveShadow = true } })
        city.add(block)
        buildingNumber++
      }
    }

    // Trees, warm street lamps, and a little neighborhood traffic bring the streets to life.
    const trunkMaterial = makeMaterial(0x594439)
    const leafMaterials = [makeMaterial(0x3d8955), makeMaterial(0x65a44f), makeMaterial(0x8b9a43)]
    for (const road of [-25, 0, 25]) {
      for (let z = -46; z <= 46; z += 12) {
        for (const side of [-1, 1]) {
          const x = road + side * 7.7
          if (Math.abs(z - road) < 8) continue
          const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.27, 2.1, 7), trunkMaterial)
          trunk.position.set(x, 1.05, z); trunk.castShadow = true; trunk.receiveShadow = true; city.add(trunk)
          const canopy = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15, 1), leafMaterials[(Math.abs(z) + road + 100) % 3])
          canopy.position.set(x, 2.45, z); canopy.scale.set(1.1, 1.15, 1); canopy.castShadow = true; city.add(canopy)
          if (z % 24 === 0) {
            const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 4.5, 8), makeMaterial(0x39434b, 0.5))
            pole.position.set(x + side * 1.1, 2.25, z + 2); city.add(pole)
            const arm = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.09, 0.09), makeMaterial(0x39434b, 0.5))
            arm.position.set(x + side * 1.7, 4.25, z + 2); city.add(arm)
            const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffd583 }))
            lamp.position.set(x + side * 2.35, 4.1, z + 2); city.add(lamp)
          }
        }
      }
    }

    const makeJeep = () => {
      const jeep = new THREE.Group()
      const rubber = makeMaterial(0x171a20, 0.55)
      const red = makeMaterial(0xd83f42, 0.42)
      const glass = new THREE.MeshStandardMaterial({ color: 0x394d68, metalness: 0.34, roughness: 0.25, emissive: 0x101e34 })
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.56, 3.45), makeMaterial(0x242932, 0.55))
      chassis.position.y = 0.82; jeep.add(chassis)
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.62, 3.15), red)
      body.position.y = 1.13; jeep.add(body)
      const hood = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.25, 0.86), red)
      hood.position.set(0, 1.48, -1.02); jeep.add(hood)
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.76, 1.44), red)
      cabin.position.set(0, 1.73, 0.23); jeep.add(cabin)
      const roof = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.18, 1.52), makeMaterial(0xa82737, 0.42))
      roof.position.set(0, 2.16, 0.23); jeep.add(roof)
      for (const side of [-1, 1]) {
        const windowMesh = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.48, 1.15), glass)
        windowMesh.position.set(side * 0.7, 1.78, 0.23); jeep.add(windowMesh)
        const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.12, 0.24), rubber)
        mirror.position.set(side * 0.95, 1.5, -0.55); jeep.add(mirror)
      }
      const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.47, 0.06), glass)
      windshield.position.set(0, 1.79, -0.52); windshield.rotation.x = -0.13; jeep.add(windshield)
      const rearGlass = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.43, 0.06), glass)
      rearGlass.position.set(0, 1.79, 0.98); jeep.add(rearGlass)
      const wheelGeo = new THREE.TorusGeometry(0.43, 0.18, 8, 12)
      const hubGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.12, 10)
      for (const x of [-0.92, 0.92]) for (const z of [-1.08, 1.08]) {
        const wheel = new THREE.Mesh(wheelGeo, rubber); wheel.rotation.y = Math.PI / 2; wheel.position.set(x, 0.57, z); jeep.add(wheel)
        const hub = new THREE.Mesh(hubGeo, makeMaterial(0xc1a777, 0.4)); hub.rotation.z = Math.PI / 2; hub.position.set(x * 1.04, 0.57, z); jeep.add(hub)
      }
      const bumper = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.18, 0.18), rubber)
      bumper.position.set(0, 0.72, -1.78); jeep.add(bumper)
      for (const x of [-0.58, 0.58]) {
        const headlamp = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.2, 0.08), new THREE.MeshBasicMaterial({ color: 0xffe2a0 }))
        headlamp.position.set(x, 1.36, -1.64); jeep.add(headlamp)
        const tail = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.25, 0.08), new THREE.MeshBasicMaterial({ color: 0xff5350 }))
        tail.position.set(x, 1.27, 1.63); jeep.add(tail)
      }
      return jeep
    }
    const vehicle = makeJeep()
    vehicle.position.set(2.05, 0, 6)
    vehicle.traverse((part) => { if (part instanceof THREE.Mesh) { part.castShadow = true; part.receiveShadow = true } })
    city.add(vehicle)

    const player = new THREE.Group()
    const shirt = makeMaterial(0x287e84, 0.82)
    const pants = makeMaterial(0x303a50, 0.9)
    const skin = makeMaterial(0xb87854, 0.94)
    const hair = makeMaterial(0x211c21)
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.37, 0.65, 4, 7), shirt)
    torso.position.y = 1.12; player.add(torso)
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.31, 10, 8), skin)
    head.position.y = 1.93; player.add(head)
    const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.32, 9, 7, 0, Math.PI * 2, 0, Math.PI * 0.54), hair)
    hairCap.position.y = 2.02; player.add(hairCap)
    const legGeo = new THREE.CapsuleGeometry(0.13, 0.55, 3, 6)
    const leftLeg = new THREE.Mesh(legGeo, pants); leftLeg.position.set(-0.19, 0.48, 0); player.add(leftLeg)
    const rightLeg = new THREE.Mesh(legGeo, pants); rightLeg.position.set(0.19, 0.48, 0); player.add(rightLeg)
    const armGeo = new THREE.CapsuleGeometry(0.105, 0.48, 3, 6)
    const leftArm = new THREE.Mesh(armGeo, shirt); leftArm.position.set(-0.46, 1.22, 0); leftArm.rotation.z = -0.22; player.add(leftArm)
    const rightArm = new THREE.Mesh(armGeo, shirt); rightArm.position.set(0.46, 1.22, 0); rightArm.rotation.z = 0.22; player.add(rightArm)
    player.position.set(0, 0, 6)
    city.add(player)
    player.traverse((part) => { if (part instanceof THREE.Mesh) part.castShadow = true })

    const missionMarkers: THREE.Group[] = []
    destinations.forEach((destination, index) => {
      const landmark = new THREE.Group()
      landmark.position.set(destination.x, 0, destination.z)
      const accentMaterial = makeMaterial(destination.accent, 0.42)
      const stone = makeMaterial(index === 2 ? 0x49815d : 0xd1a16a, 0.9)
      const plinth = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.35, 0.32, 12), stone)
      plinth.position.y = 0.12; plinth.castShadow = true; plinth.receiveShadow = true; landmark.add(plinth)
      const trim = new THREE.Mesh(new THREE.CylinderGeometry(2.18, 2.18, 0.12, 12), accentMaterial)
      trim.position.y = 0.31; landmark.add(trim)
      for (const side of [-1, 1]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.05, 0.24), accentMaterial)
        post.position.set(side * 1.48, 1.36, 0.52); post.castShadow = true; landmark.add(post)
      }
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.3, 0.3), stone)
      lintel.position.set(0, 2.52, 0.52); lintel.castShadow = true; landmark.add(lintel)
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(3.75, 0.18, 2.55), accentMaterial)
      canopy.position.set(0, 2.78, 0.12); canopy.castShadow = true; landmark.add(canopy)
      if (index === 0) {
        const garage = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.2, 0.12), makeMaterial(0x24393a, 0.65))
        garage.position.set(0, 1.15, 0.69); landmark.add(garage)
        for (let stripe = -2; stripe <= 2; stripe++) {
          const panel = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.08, 0.025), makeMaterial(0x55716a, 0.55))
          panel.position.set(stripe * 0.28, 1.15, 0.77); landmark.add(panel)
        }
      } else if (index === 1) {
        const creatorOrb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.55, 1), new THREE.MeshStandardMaterial({ color: 0xe0c4ff, emissive: destination.accent, emissiveIntensity: 0.6, roughness: 0.25, metalness: 0.2 }))
        creatorOrb.position.set(0, 1.45, 0.15); creatorOrb.castShadow = true; landmark.add(creatorOrb)
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.07, 8, 32), accentMaterial)
        ring.position.set(0, 1.45, 0.15); ring.rotation.y = 0.4; landmark.add(ring)
      } else {
        const parkTree = new THREE.Mesh(new THREE.IcosahedronGeometry(0.85, 1), makeMaterial(0x65a44f))
        parkTree.position.set(0, 1.72, 0.25); parkTree.scale.y = 1.15; parkTree.castShadow = true; landmark.add(parkTree)
      }
      landmark.traverse((part) => { if (part instanceof THREE.Mesh) { part.castShadow = true; part.receiveShadow = true } })
      city.add(landmark)

      const marker = new THREE.Group()
      marker.position.set(destination.x, 0, destination.z)
      const halo = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.08, 8, 40), new THREE.MeshBasicMaterial({ color: destination.accent, transparent: true, opacity: 0.88 }))
      halo.rotation.x = -Math.PI / 2; halo.position.y = 0.08; marker.add(halo)
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.18, 2.6, 8, 1, true), new THREE.MeshBasicMaterial({ color: destination.accent, transparent: true, opacity: 0.17, side: THREE.DoubleSide }))
      beam.position.y = 1.3; marker.add(beam)
      const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.3, 1), new THREE.MeshStandardMaterial({ color: destination.accent, emissive: destination.accent, emissiveIntensity: 1.3, roughness: 0.3 }))
      orb.position.y = 2.8; marker.add(orb)
      const badge = document.createElement("canvas")
      badge.width = 512; badge.height = 128
      const context = badge.getContext("2d")
      if (context) {
        context.fillStyle = "rgba(13,18,27,.9)"
        context.beginPath(); context.roundRect(8, 8, 496, 112, 24); context.fill()
        context.strokeStyle = `#${destination.accent.toString(16).padStart(6, "0")}`; context.lineWidth = 4; context.stroke()
        context.fillStyle = `#${destination.accent.toString(16).padStart(6, "0")}`; context.font = "700 38px monospace"; context.fillText("PROJECT STOP", 30, 48)
        context.fillStyle = "#f5f0e5"; context.font = "700 43px sans-serif"; context.fillText(destination.label, 30, 96)
      }
      const badgeTexture = new THREE.CanvasTexture(badge)
      badgeTexture.colorSpace = THREE.SRGBColorSpace
      const label = new THREE.Sprite(new THREE.SpriteMaterial({ map: badgeTexture, transparent: true, depthWrite: false }))
      label.position.set(0, 4.15, 0); label.scale.set(5.2, 1.3, 1); marker.add(label)
      marker.userData.destination = index
      city.add(marker); missionMarkers.push(marker)
    })

    // A distant skyline and sunset disc frame the neighborhood beyond the playable blocks.
    const skyline = new THREE.Group()
    for (let i = 0; i < 18; i++) {
      const h = 8 + (i * 13 % 17)
      const tower = new THREE.Mesh(new THREE.BoxGeometry(3 + (i % 3), h, 2.5), makeMaterial([0x424358, 0x515064, 0x394958][i % 3]))
      tower.position.set(-46 + i * 5.4, h / 2 - 0.2, -54)
      skyline.add(tower)
    }
    city.add(skyline)
    const sunset = new THREE.Mesh(new THREE.CircleGeometry(8, 48), new THREE.MeshBasicMaterial({ color: 0xffad69, transparent: true, opacity: 0.72 }))
    sunset.position.set(-18, 22, -58); scene.add(sunset)

    const raycaster = new THREE.Raycaster()
    const pointer = new THREE.Vector2()
    let yaw = 0
    let driving = false
    let lastInteract = false
    const visited = new Set<string>()
    let currentNearby: string | null = null
    const onCanvasMove = (event: PointerEvent) => {
      const bounds = host.getBoundingClientRect()
      pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
      pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1
      raycaster.setFromCamera(pointer, camera)
      host.style.cursor = raycaster.intersectObjects(missionMarkers, true).length ? "pointer" : "crosshair"
    }
    const onCanvasClick = (event: PointerEvent) => {
      const bounds = host.getBoundingClientRect()
      pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
      pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1
      raycaster.setFromCamera(pointer, camera)
      const hit = raycaster.intersectObjects(missionMarkers, true)[0]
      let target: THREE.Object3D | null = hit?.object ?? null
      while (target && typeof target.userData.destination !== "number") target = target.parent
      const destinationIndex = target?.userData.destination
      if (typeof destinationIndex === "number") {
        const found = destinations[destinationIndex]
        selectRef.current(found.index)
        if (!visited.has(found.id)) {
          visited.add(found.id)
          setStatus((old) => ({ ...old, visited: [...visited], lastFound: found.name }))
        }
      }
    }
    host.addEventListener("click", onCanvasClick)
    host.addEventListener("pointermove", onCanvasMove)

    const clock = new THREE.Clock()
    const cameraTarget = new THREE.Vector3()
    const cameraPosition = new THREE.Vector3()
    const locationName = (x: number, z: number) => {
      if (Math.abs(x) < 8 && Math.abs(z) < 8) return "MG Road Junction"
      if (z < -8) return Math.abs(x) < 18 ? "Brigade Road" : "Indiranagar"
      if (z > 8) return x < 0 ? "Jayanagar" : "Koramangala"
      return "Bengaluru"
    }
    const resize = () => {
      const { width, height } = host.getBoundingClientRect()
      renderer.setSize(width, height)
      camera.aspect = width / Math.max(height, 1)
      camera.updateProjectionMatrix()
    }
    resize()
    window.addEventListener("resize", resize)
    let raf = 0
    let frameCount = 0
    let lastHudSnapshot = ""
    const animate = () => {
      raf = requestAnimationFrame(animate)
      const delta = Math.min(clock.getDelta(), 0.04)
      const keys = keysRef.current
      const turning = Number(keys.has("a") || keys.has("arrowleft")) - Number(keys.has("d") || keys.has("arrowright"))
      const moving = Number(keys.has("w") || keys.has("arrowup")) - Number(keys.has("s") || keys.has("arrowdown"))
      const speed = driving ? (keys.has("shift") ? 15 : 9) : (keys.has("shift") ? 5.2 : 3.1)
      yaw += turning * delta * (driving ? 1.9 : 2.35)
      player.rotation.y = yaw
      vehicle.rotation.y = yaw
      const wasInteract = keys.has("e") || keys.has("f")
      const interactPressed = wasInteract && !lastInteract
      const canInteract = Math.hypot(player.position.x - vehicle.position.x, player.position.z - vehicle.position.z) < 3.4
      let nearest: typeof destinations[number] | null = null
      let nearestDistance = 4.2
      for (const destination of destinations) {
        const distance = Math.hypot(player.position.x - destination.x, player.position.z - destination.z)
        if (distance < nearestDistance && !visited.has(destination.id)) { nearest = destination; nearestDistance = distance }
      }
      if (interactPressed && nearest) {
        const found = nearest
        visited.add(found.id)
        selectRef.current(found.index)
        setStatus((old) => ({ ...old, visited: [...visited], nearby: null, lastFound: found.name }))
      } else if (interactPressed && (canInteract || driving)) {
        driving = !driving
        if (driving) {
          vehicle.position.set(player.position.x, 0, player.position.z)
        } else {
          player.position.set(vehicle.position.x + Math.cos(yaw) * 2, 0, vehicle.position.z - Math.sin(yaw) * 2)
        }
        setStatus((old) => ({ ...old, driving }))
      }
      lastInteract = wasInteract
      if (moving !== 0) {
        const direction = moving > 0 ? 1 : -1
        player.position.x -= Math.sin(yaw) * speed * delta * direction
        player.position.z -= Math.cos(yaw) * speed * delta * direction
        player.position.x = THREE.MathUtils.clamp(player.position.x, -49, 49)
        player.position.z = THREE.MathUtils.clamp(player.position.z, -49, 49)
        if (driving) {
          vehicle.position.x = player.position.x
          vehicle.position.z = player.position.z
          vehicle.rotation.y = yaw
        }
      }
      if (driving) vehicle.position.set(player.position.x, 0, player.position.z)
      player.visible = !driving
      leftLeg.rotation.x = moving && !driving ? Math.sin(clock.elapsedTime * 10) * 0.55 : 0
      rightLeg.rotation.x = moving && !driving ? -Math.sin(clock.elapsedTime * 10) * 0.55 : 0
      leftArm.rotation.x = moving && !driving ? -Math.sin(clock.elapsedTime * 10) * 0.35 : 0
      rightArm.rotation.x = moving && !driving ? Math.sin(clock.elapsedTime * 10) * 0.35 : 0

      currentNearby = nearest?.id ?? (canInteract && !driving ? "vehicle" : null)
      missionMarkers.forEach((marker, index) => {
        const destination = destinations[index]
        const complete = visited.has(destination.id)
        marker.visible = !complete
        marker.children[0].rotation.z += reducedMotion ? 0 : delta * 0.5
        marker.children[2].position.y = 2.8 + (reducedMotion ? 0 : Math.sin(clock.elapsedTime * 2 + index) * 0.16)
      })

      cameraPosition.set(player.position.x + Math.sin(yaw) * (driving ? 11 : 9), driving ? 11 : 9, player.position.z + Math.cos(yaw) * (driving ? 11 : 9))
      camera.position.lerp(cameraPosition, 1 - Math.pow(0.002, delta))
      cameraTarget.set(player.position.x, 0.9, player.position.z - 1.2)
      camera.lookAt(cameraTarget)
      if (frameCount++ % 12 === 0) {
        const location = locationName(player.position.x, player.position.z)
        const x = Math.round(player.position.x * 2) / 2
        const z = Math.round(player.position.z * 2) / 2
        const snapshot = `${location}|${driving}|${currentNearby}|${x}|${z}|${visited.size}`
        if (snapshot !== lastHudSnapshot) {
          lastHudSnapshot = snapshot
          setStatus((old) => ({ ...old, location, driving, nearby: currentNearby, x, z, visited: [...visited] }))
        }
      }
      renderer.render(scene, camera)
    }
    animate()
    const introTimer = window.setTimeout(() => setLoading(false), reducedMotion ? 450 : 1800)

    return () => {
      window.clearTimeout(introTimer)
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
      host.removeEventListener("click", onCanvasClick)
      host.removeEventListener("pointermove", onCanvasMove)
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose()
          const materials = Array.isArray(object.material) ? object.material : [object.material]
          materials.forEach((material) => material.dispose())
        } else if (object instanceof THREE.Sprite) {
          object.material.map?.dispose()
          object.material.dispose()
        }
      })
      renderer.dispose()
      if (host.contains(renderer.domElement)) host.removeChild(renderer.domElement)
    }
  }, [])

  const press = (key: string) => keysRef.current.add(key)
  const release = (key: string) => keysRef.current.delete(key)
  const holdButton = (key: string, label: string) => <button key={key} aria-label={label} onPointerDown={(event) => { event.preventDefault(); press(key) }} onPointerUp={() => release(key)} onPointerLeave={() => release(key)} onPointerCancel={() => release(key)}>{key === "w" ? "▲" : key === "s" ? "▼" : key === "a" ? "◀" : "▶"}</button>
  const nextDestination = destinations.find((destination) => !status.visited.includes(destination.id))
  const currentBeat = storyBeats[Math.min(status.visited.length, storyBeats.length - 1)]
  const showEnding = status.visited.length === destinations.length && !endingDismissed

  return <div className="game-stage">
    <div ref={mount} className="interactive-world" aria-label="Playable low-poly Bengaluru neighborhood" />
    {loading && <div className="game-loading"><div className="game-loading-brand"><span>✳</span><div><small>PORTFOLIO STORY / 01</small><b>NAMMA<br />BENGALURU</b></div></div><p>Warming up the city...</p><div className="game-loading-track"><i /></div><small>LOADING KORAMANGALA · {new Date().getFullYear()}</small></div>}
    <button className="game-menu-toggle" aria-label={menuOpen ? "Close game menu" : "Open game menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={17} /> : <Menu size={17} />}<span>{menuOpen ? "CLOSE" : "MENU"}</span></button>
    {menuOpen && <nav className="game-menu-panel" aria-label="Story menu"><small>YOUR PORTFOLIO ROUTE</small><a href="#home" onClick={() => setMenuOpen(false)}>Meet Yash <span>01 ↗</span></a><a href="#projects" onClick={() => setMenuOpen(false)}>Project archive <span>02 ↗</span></a><a href="#journey" onClick={() => setMenuOpen(false)}>The journey <span>03 ↗</span></a><a href="#contact" onClick={() => setMenuOpen(false)}>Say hello <span>04 ↗</span></a><p><kbd>W A S D</kbd> move <kbd>F</kbd> interact</p></nav>}
    <div className="game-topline"><span><i /> STORY MODE</span><span><MapPin size={12} /> {status.location.toUpperCase()}</span><b>₹ <strong>{status.visited.length * 250}</strong></b></div>
    <div className="game-objective"><small>{currentBeat.eyebrow}</small><b>{currentBeat.title}</b><p>{currentBeat.summary}</p><span><i style={{ width: `${(status.visited.length / destinations.length) * 100}%` }} /></span><em>{status.visited.length}/{destinations.length} STOPS FOUND · {nextDestination ? `NEXT: ${nextDestination.label}` : "TOUR COMPLETE"}</em></div>
    {status.lastFound && <div className="game-discovery"><span>✦</span><div><small>NEW PROJECT STORY</small><b>{status.lastFound}</b></div><button onClick={() => { document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); onArtifact(destinations.find((destination) => destination.name === status.lastFound)?.index ?? 0) }}>SEE THE PROJECT ↗</button></div>}
    {status.nearby && <div className="game-interact"><kbd>F</kbd> {status.nearby === "vehicle" ? (status.driving ? "Park and get out" : "Get in the jeep") : `Explore ${destinations.find((item) => item.id === status.nearby)?.name}`}</div>}
    {showEnding && <div className="game-ending-backdrop"><section className="game-ending" aria-label="The story of Yash Daga"><div className="game-ending-kicker"><span>THE LAST STOP / BENGALURU</span><button aria-label="Close story ending" onClick={() => setEndingDismissed(true)}><X size={17} /></button></div><small className="game-ending-eyebrow">STORY COMPLETE · BUILT IN BENGALURU</small><h2>From first builds<br />to <em>AI systems.</em></h2><p className="game-ending-intro">I&apos;m Yash Daga, a software engineer in Bengaluru. I studied Computer Science at VIT–AP, learned to ship products across internships and industry, and now build AI pipelines at Sutra AI.</p><div className="game-ending-timeline"><article><small>2020—24</small><b>VIT–AP</b><span>B.Tech, Computer Science</span></article><article><small>2021—23</small><b>First builds</b><span>Applib · EJY Health · Timechain Labs</span></article><article><small>2024—25</small><b>Elanco</b><span>Software Engineer · TypeScript / Next.js</span></article><article><small>2025—NOW</small><b>AI systems</b><span>Vaia × Hack2Skill → Sutra AI</span></article></div><div className="game-ending-note"><Trophy size={15} /><span><b>RASEED · 3rd Prize</b> at Google Agentic AI Day, 2025</span></div><div className="game-ending-actions"><button onClick={() => { setEndingDismissed(true); document.getElementById("journey")?.scrollIntoView({ behavior: "smooth" }) }}>READ THE FULL JOURNEY ↗</button><button onClick={() => setEndingDismissed(true)}>KEEP EXPLORING</button></div></section></div>}
    <div className="game-minimap" aria-label={`Map of Bengaluru, you are near ${status.location}`}>
      <div className="minimap-title">NORTH / NAMMA BENGALURU <Navigation size={11} /></div>
      <svg viewBox="0 0 150 112" aria-hidden="true">
        <rect width="150" height="112" rx="8" fill="#111925" />
        <path d="M0 25h150M0 53h150M0 82h150M25 0v112M54 0v112M82 0v112M111 0v112" stroke="#283544" strokeWidth="8" />
        <path d="M54 0v112M0 53h150" stroke="#c6b08a" strokeOpacity=".75" strokeWidth="3" />
        {destinations.map((spot) => <circle key={spot.id} cx={75 + spot.x * 1.16} cy={54 + spot.z * 1.2} r={status.visited.includes(spot.id) ? 2.5 : 3.5} fill={status.visited.includes(spot.id) ? "#7f9c83" : `#${spot.accent.toString(16).padStart(6, "0")}`} />)}
        <circle cx={75 + status.x * 1.16} cy={54 + status.z * 1.2} r="5" fill="#f8c35b" stroke="#fff4d9" strokeWidth="2" />
      </svg>
      <small><i /> YOU ARE HERE</small>
    </div>
    <div className="game-health"><span>♥</span><i><b /></i><strong>100</strong></div>
    <div className="game-help"><span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> WALK / DRIVE</span><span><kbd>SHIFT</kbd> RUN</span><span><kbd>F</kbd> INTERACT</span></div>
    <div className="game-touch-pad" aria-label="Touch controls"><div>{holdButton("w", "Move forward")}</div><div>{holdButton("a", "Turn left")}{holdButton("s", "Move backward")}{holdButton("d", "Turn right")}</div><button className="touch-ride" onPointerDown={(event) => { event.preventDefault(); press("f") }} onPointerUp={() => release("f")} onPointerLeave={() => release("f")}><CarFront size={15} /> {status.driving ? "PARK" : "DRIVE"}</button></div>
    <div className="game-progress"><Trophy size={12} /> THREE STOPS · ONE CITY · MY STORY</div>
  </div>
}
