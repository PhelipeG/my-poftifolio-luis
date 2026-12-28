import {
  AmbientLight,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  Fog,
  Group,
  IcosahedronGeometry,
  LineBasicMaterial,
  LineSegments,
  MathUtils,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Quaternion,
  Scene,
  Sprite,
  SpriteMaterial,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from "three"
import type { SkillGroup } from "@/data/skills-data"

const COLORS = { background: "#0B0B0C", accent: "#1ED760", disc: "#17181A", idle: "#7D7D7D", active: "#FFFFFF", core: "#D6FBE2" }
const RADIUS = 2.3
const FRONT = new Vector3(0, 0, 1)
const MAX_PIXEL_RATIO = 1.75
const COLUMN_HEIGHT = 2.4
const TEXTURE_SIZE = 160
const HALF_FOV = MathUtils.degToRad(20)
const MIN_HIT_RADIUS = 14
const TOOLTIP_GAP = 12

interface SceneOptions {
  container: HTMLElement
  labels: HTMLElement[]
  tooltip: HTMLElement
  groups: SkillGroup[]
  initial: number
  reducedMotion: boolean
  onHover: (index: number | null) => void
}

export interface SkillScene {
  select: (index: number) => void
  dispose: () => void
}

// Pseudoaleatório com semente fixa: o mapa é igual em toda visita.
function seeded(seed: number) {
  let state = seed
  return () => {
    state = (state * 16807) % 2147483647
    return state / 2147483647
  }
}

// Disco escuro com contorno verde e a logo na cor da marca; o material só escurece os inativos.
function createLogoTexture(svg: SVGElement | null, onLoad: () => void) {
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = TEXTURE_SIZE
  const context = canvas.getContext("2d")
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  if (!context) return texture

  const center = TEXTURE_SIZE / 2
  context.beginPath()
  context.arc(center, center, center - 6, 0, Math.PI * 2)
  context.fillStyle = COLORS.disc
  context.fill()
  context.lineWidth = 7
  context.strokeStyle = COLORS.accent
  context.stroke()
  if (!svg) return texture

  const size = TEXTURE_SIZE * 0.56
  const copy = svg.cloneNode(true) as SVGElement
  copy.removeAttribute("class")
  copy.setAttribute("width", String(size))
  copy.setAttribute("height", String(size))
  const image = new Image()
  image.onload = () => {
    context.drawImage(image, center - size / 2, center - size / 2, size, size)
    texture.needsUpdate = true
    onLoad()
  }
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`
  return texture
}

export function createSkillScene(options: SceneOptions): SkillScene {
  const { container, labels, tooltip, groups, initial, reducedMotion, onHover } = options
  const random = seeded(42)

  const renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO))
  renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%"
  container.prepend(renderer.domElement)

  const scene = new Scene()
  const fog = new Fog(COLORS.background)
  scene.fog = fog
  const camera = new PerspectiveCamera(MathUtils.radToDeg(HALF_FOV * 2), 1, 0.1, 30)
  const key = new DirectionalLight("#ffffff", 2.6)
  key.position.set(3, 4, 6)
  scene.add(new AmbientLight("#ffffff", 0.9), key)

  const world = new Group()
  scene.add(world)

  // Um centro por área, espalhado na esfera (espiral de Fibonacci).
  const centers = groups.map((_, i) => {
    const y = (1 - ((i + 0.5) / groups.length) * 2) * 0.75
    const ring = Math.sqrt(1 - y * y)
    const angle = i * Math.PI * (3 - Math.sqrt(5))
    return new Vector3(Math.cos(angle) * ring, y, Math.sin(angle) * ring)
  })
  // Rotação que traz cada área para a frente da câmera.
  const facing = centers.map((c) => new Quaternion().setFromUnitVectors(c, FRONT))

  const nodes: { group: number; position: Vector3; side: number; size: number }[] = []
  groups.forEach((group, g) => {
    const toWorld = facing[g].clone().invert()
    const count = group.skills.length
    const column = Math.min(COLUMN_HEIGHT, (count - 1) * 0.42)
    // Áreas com mais tecnologias usam discos menores para caber na coluna.
    const size = Math.min(0.36, ((column * 2) / (count - 1)) * 0.82)
    group.skills.forEach((_, i) => {
      // Linhas alternadas à esquerda e à direita para os rótulos não se sobreporem.
      const side = i % 2 === 0 ? -1 : 1
      const local = new Vector3(
        side * (0.3 + random() * 0.32),
        MathUtils.lerp(0.5, -0.5, i / (count - 1)) * column,
        RADIUS + (random() - 0.5) * 0.7
      )
      nodes.push({ group: g, position: local.applyQuaternion(toWorld), side, size })
    })
  })

  let disposed = false
  let frame = 0
  const sprites = nodes.map((node, i) => {
    const map = createLogoTexture(labels[i].querySelector("svg"), () => {
      if (!disposed && !frame) update(0, 0)
    })
    const sprite = new Sprite(new SpriteMaterial({ map, depthWrite: false }))
    sprite.position.copy(node.position)
    sprite.renderOrder = 1
    world.add(sprite)
    return sprite
  })

  const dustCount = 420
  const dustPositions = new Float32Array(dustCount * 3)
  for (let i = 0; i < dustCount; i++) {
    const point = centers[i % centers.length].clone().multiplyScalar(RADIUS)
    point.x += (random() + random() - 1) * 1.7
    point.y += (random() + random() - 1) * 1.7
    point.z += (random() + random() - 1) * 1.7
    point.toArray(dustPositions, i * 3)
  }
  const dustGeometry = new BufferGeometry()
  dustGeometry.setAttribute("position", new BufferAttribute(dustPositions, 3))
  const dustMaterial = new PointsMaterial({ color: COLORS.accent, size: 0.024, transparent: true, opacity: 0.55 })
  world.add(new Points(dustGeometry, dustMaterial))

  // A "consulta": parte do centro do mapa e se liga aos vizinhos da área.
  const queryGeometry = new IcosahedronGeometry(0.13, 1)
  const queryMaterial = new MeshStandardMaterial({ color: COLORS.core, roughness: 0.3, flatShading: true })
  const query = new Mesh(queryGeometry, queryMaterial)
  world.add(query)

  const maxLinks = Math.max(...groups.map((group) => group.skills.length))
  const linkPositions = new BufferAttribute(new Float32Array(maxLinks * 6), 3)
  const linkGeometry = new BufferGeometry()
  linkGeometry.setAttribute("position", linkPositions)
  const linkMaterial = new LineBasicMaterial({ color: COLORS.accent, transparent: true, opacity: 0.65 })
  const links = new LineSegments(linkGeometry, linkMaterial)
  links.frustumCulled = false
  world.add(links)

  let selected = initial
  let linkProgress = reducedMotion ? 1 : 0
  const weights = nodes.map(() => 0)
  const baseRotation = facing[selected].clone()
  const queryTarget = new Vector3()
  const pointer = { x: 0, y: 0 }
  const sway = { x: 0, y: 0 }

  const end = new Vector3()
  const idleColor = new Color(COLORS.idle)
  const activeColor = new Color(COLORS.active)
  const swayRotation = new Quaternion()
  const axisX = new Vector3(1, 0, 0)
  const axisY = new Vector3(0, 1, 0)
  const labelWidths = labels.map(() => 0)
  let width = 1
  let height = 1

  // Posição de cada disco na tela, em pixels, usada para achar o que está sob o mouse.
  const discs = nodes.map(() => ({ x: 0, y: 0, radius: 0, depth: 0 }))
  const hoverWeights = nodes.map(() => 0)
  const cursor = { x: 0, y: 0, inside: false }
  const tooltipSize = { width: 0, height: 0 }
  let hovered = -1
  let tooltipNode = -1
  let driftTime = 0

  function findDisc() {
    if (!cursor.inside) return -1
    const distance = (i: number) => Math.hypot(discs[i].x - cursor.x, discs[i].y - cursor.y)
    // Folga para o tooltip não piscar na borda do disco.
    if (hovered >= 0 && distance(hovered) <= Math.max(discs[hovered].radius, MIN_HIT_RADIUS) + 4) {
      const covered = discs.some(
        (disc, i) => i !== hovered && disc.depth < discs[hovered].depth && distance(i) <= disc.radius
      )
      if (!covered) return hovered
    }
    let found = -1
    discs.forEach((disc, i) => {
      if (distance(i) > Math.max(disc.radius, MIN_HIT_RADIUS)) return
      if (found < 0 || disc.depth < discs[found].depth) found = i
    })
    return found
  }

  function placeTooltip() {
    if (tooltipNode < 0) return
    const { x, y, radius } = discs[tooltipNode]
    const half = tooltipSize.width / 2
    const left = MathUtils.clamp(x, half, Math.max(half, width - half))
    const above = y - radius - TOOLTIP_GAP - tooltipSize.height
    const below = above < 0
    const top = below ? y + radius + TOOLTIP_GAP : above
    tooltip.dataset.side = below ? "bottom" : "top"
    tooltip.style.setProperty("--arrow-x", `${(x - left + half).toFixed(1)}px`)
    tooltip.style.transform = `translate3d(${(left - half).toFixed(1)}px, ${top.toFixed(1)}px, 0)`
  }

  function update(delta: number, time: number) {
    const next = findDisc()
    if (next !== hovered) {
      hovered = next
      if (hovered >= 0) tooltipNode = hovered
      onHover(hovered < 0 ? null : hovered)
    }
    // O balanço para enquanto a pessoa lê o tooltip.
    if (hovered < 0) driftTime += delta

    const ease = (speed: number) => (reducedMotion ? 1 : 1 - Math.exp(-speed * delta))

    baseRotation.slerp(facing[selected], ease(3.2))
    const drift = reducedMotion ? 0 : Math.sin(driftTime * 0.35) * 0.13
    sway.x += (pointer.y * 0.12 - sway.x) * ease(4)
    sway.y += (pointer.x * 0.2 + drift - sway.y) * ease(4)
    world.quaternion
      .copy(baseRotation)
      .premultiply(swayRotation.setFromAxisAngle(axisY, sway.y))
      .premultiply(swayRotation.setFromAxisAngle(axisX, sway.x))

    queryTarget.copy(centers[selected]).multiplyScalar(RADIUS * 0.62)
    query.position.lerp(queryTarget, ease(3.2))
    if (!reducedMotion) query.rotation.y = time * 0.5
    linkProgress += (1 - linkProgress) * ease(3.5)

    let link = 0
    nodes.forEach((node, i) => {
      const active = node.group === selected
      weights[i] += ((active ? 1 : 0) - weights[i]) * ease(5)
      hoverWeights[i] += ((i === hovered ? 1 : 0) - hoverWeights[i]) * ease(12)
      const scale = MathUtils.lerp(0.2, node.size, weights[i])
      sprites[i].scale.setScalar(MathUtils.lerp(scale, Math.max(scale * 1.18, 0.32), hoverWeights[i]))
      sprites[i].material.color.copy(idleColor).lerp(activeColor, Math.max(weights[i], hoverWeights[i]))
      sprites[i].renderOrder = i === hovered ? 2 : 1
      if (active) {
        end.copy(query.position).lerp(node.position, linkProgress)
        linkPositions.setXYZ(link * 2, query.position.x, query.position.y, query.position.z)
        linkPositions.setXYZ(link * 2 + 1, end.x, end.y, end.z)
        link++
      }
    })
    linkPositions.needsUpdate = true
    linkGeometry.setDrawRange(0, link * 2)

    world.updateMatrixWorld()
    nodes.forEach((node, i) => {
      const label = labels[i]
      end.copy(node.position).applyMatrix4(world.matrixWorld)
      const pixelsPerUnit = height / (2 * Math.tan(HALF_FOV) * (camera.position.z - end.z))
      const disc = discs[i]
      disc.depth = camera.position.z - end.z
      end.project(camera)
      disc.x = (end.x * 0.5 + 0.5) * width
      disc.y = (-end.y * 0.5 + 0.5) * height
      disc.radius = pixelsPerUnit * sprites[i].scale.x * 0.5

      // Com o tooltip aberto, o rótulo ao lado repetiria o nome.
      const opacity = MathUtils.clamp((weights[i] - 0.5) * 2, 0, 1) * (1 - hoverWeights[i])
      label.style.opacity = opacity.toFixed(3)
      if (opacity === 0) return
      // Encosta o rótulo fora do disco, sem deixar que saia do quadro.
      const gap = node.side * (pixelsPerUnit * node.size * 0.5 + 8)
      const wanted = disc.x + gap
      const x =
        node.side < 0 ? Math.max(wanted, labelWidths[i]) : Math.min(wanted, width - labelWidths[i])
      const anchor = node.side < 0 ? "-100%" : "0%"
      label.style.transform = `translate3d(${x.toFixed(1)}px, ${disc.y.toFixed(1)}px, 0) translate(${anchor}, -50%)`
    })
    placeTooltip()

    renderer.render(scene, camera)
  }

  let last = 0
  let onScreen = false

  function tick(now: number) {
    const delta = Math.min((now - last) / 1000, 0.05)
    last = now
    update(delta, now / 1000)
    frame = requestAnimationFrame(tick)
  }

  // O laço só roda com o mapa visível e a aba ativa.
  function sync() {
    const shouldRun = onScreen && !document.hidden && !reducedMotion
    if (shouldRun && !frame) {
      last = performance.now()
      frame = requestAnimationFrame(tick)
    } else if (!shouldRun && frame) {
      cancelAnimationFrame(frame)
      frame = 0
    }
  }

  function resize() {
    width = container.clientWidth
    height = container.clientHeight
    if (!width || !height) return
    labels.forEach((label, i) => {
      // Mede o texto, não a caixa, que fica mais larga quando o rótulo quebra linha.
      const range = document.createRange()
      range.selectNodeContents(label)
      labelWidths[i] = range.getBoundingClientRect().width
    })
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    // Afasta a câmera em telas estreitas para caber os rótulos.
    camera.position.z = 6.9 + Math.max(0, 1.15 - camera.aspect) * 8
    // A névoa acompanha a câmera para só apagar o fundo do mapa.
    fog.near = camera.position.z - 1.4
    fog.far = camera.position.z + 4.6
    camera.updateProjectionMatrix()
    if (!frame) update(0, 0)
  }

  function onPointerMove(event: PointerEvent) {
    if (event.pointerType !== "mouse") return
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1
    pointer.y = (event.clientY / window.innerHeight) * 2 - 1
  }

  function moveCursor(event: PointerEvent) {
    const bounds = container.getBoundingClientRect()
    cursor.x = event.clientX - bounds.left
    cursor.y = event.clientY - bounds.top
    cursor.inside = true
    if (!frame) update(0, 0)
  }

  function clearCursor() {
    cursor.inside = false
    if (!frame) update(0, 0)
  }

  function onMouseMove(event: PointerEvent) {
    if (event.pointerType === "mouse") moveCursor(event)
  }

  function onMouseLeave(event: PointerEvent) {
    if (event.pointerType === "mouse") clearCursor()
  }

  // No toque, um disco abre o tooltip e qualquer outro ponto da página fecha.
  function onPointerDown(event: PointerEvent) {
    if (container.contains(event.target as Node)) moveCursor(event)
    else clearCursor()
  }

  const tooltipObserver = new ResizeObserver(() => {
    tooltipSize.width = tooltip.offsetWidth
    tooltipSize.height = tooltip.offsetHeight
    placeTooltip()
  })
  tooltipObserver.observe(tooltip)
  container.addEventListener("pointermove", onMouseMove, { passive: true })
  container.addEventListener("pointerleave", onMouseLeave)
  document.addEventListener("pointerdown", onPointerDown, { passive: true })

  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(container)
  const visibility = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting
    sync()
  })
  visibility.observe(container)
  document.addEventListener("visibilitychange", sync)
  if (!reducedMotion) window.addEventListener("pointermove", onPointerMove, { passive: true })
  resize()

  return {
    select(index) {
      if (index === selected) return
      selected = index
      linkProgress = 0
      if (!frame) update(0, 0)
    },
    dispose() {
      disposed = true
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      tooltipObserver.disconnect()
      container.removeEventListener("pointermove", onMouseMove)
      container.removeEventListener("pointerleave", onMouseLeave)
      document.removeEventListener("pointerdown", onPointerDown)
      visibility.disconnect()
      document.removeEventListener("visibilitychange", sync)
      window.removeEventListener("pointermove", onPointerMove)
      for (const item of [dustGeometry, queryGeometry, linkGeometry]) item.dispose()
      for (const item of [dustMaterial, queryMaterial, linkMaterial]) item.dispose()
      for (const { material } of sprites) {
        material.map?.dispose()
        material.dispose()
      }
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
