import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { useReducedMotion } from 'motion/react'

/**
 * 专为赵镜打造的纯白水晶棱镜与相机光圈环 3D 舞台（单 Pass 120 FPS + 视口外自动休眠）：
 * - 中央：多面切割高定水晶双锥体（Octahedron / Gem-cut Prism）与微细银线晶棱
 * - 外环：精密拉丝银光圈双环 + 翡翠青（#0A6B5C）光学刻度环
 * - 滚出首屏后自动停止 rAF，确保下方作品画廊与摄影灯箱全程锁死 120 FPS。
 */
export function CrystalPrism3D() {
  const mountRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    let width = container.clientWidth || window.innerWidth
    let height = container.clientHeight || window.innerHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100)
    camera.position.set(0, 0.05, 6.6)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.setSize(width, height)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    container.appendChild(renderer.domElement)

    const pmrem = new THREE.PMREMGenerator(renderer)
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = envTex

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4)
    keyLight.position.set(5, 7, 6)
    scene.add(keyLight)

    const viridianLight = new THREE.PointLight(0x0a6b5c, 16, 18)
    viridianLight.position.set(-4.0, 2.2, 3.5)
    scene.add(viridianLight)

    const rimLight = new THREE.DirectionalLight(0xeef6f4, 1.6)
    rimLight.position.set(4, -4, -3)
    scene.add(rimLight)

    const rootGroup = new THREE.Group()
    rootGroup.position.x = width >= 1024 ? 1.25 : 0
    scene.add(rootGroup)

    // 1. 中央切割宝石水晶棱镜（纵向修长双锥，呼应珠宝水晶与光学棱镜）
    const prismGeo = new THREE.OctahedronGeometry(1.32, 0)
    prismGeo.scale(0.86, 1.38, 0.86)
    const prismMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#E2ECEA'),
      metalness: 0.44,
      roughness: 0.13,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      iridescence: 0.85,
      iridescenceIOR: 1.42,
      iridescenceThicknessRange: [180, 480],
      flatShading: true,
      envMapIntensity: 1.6,
    })
    const prismMesh = new THREE.Mesh(prismGeo, prismMat)
    rootGroup.add(prismMesh)

    // 极细切割晶棱线
    const edgesGeo = new THREE.EdgesGeometry(prismGeo)
    const edgesMat = new THREE.LineBasicMaterial({
      color: 0x0c0d10,
      transparent: true,
      opacity: 0.22,
    })
    const prismEdges = new THREE.LineSegments(edgesGeo, edgesMat)
    rootGroup.add(prismEdges)

    // 2. 精密相机光圈金属双环（拉丝铂银 + 翡翠青刻度环）
    const silverRingMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#E3E7EC'),
      metalness: 0.78,
      roughness: 0.2,
    })
    const apertureOuter = new THREE.Mesh(
      new THREE.TorusGeometry(2.16, 0.02, 16, 100),
      silverRingMat
    )
    apertureOuter.rotation.set(Math.PI * 0.42, Math.PI * 0.15, 0)
    rootGroup.add(apertureOuter)

    const emeraldRingMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#0A6B5C'),
      metalness: 0.5,
      roughness: 0.24,
    })
    const apertureInner = new THREE.Mesh(
      new THREE.TorusGeometry(1.72, 0.015, 16, 96),
      emeraldRingMat
    )
    apertureInner.rotation.set(-Math.PI * 0.3, Math.PI * 0.36, 0)
    rootGroup.add(apertureInner)

    // 3. 悬浮微距水晶碎片
    const shardGroup = new THREE.Group()
    const shardGeo = new THREE.OctahedronGeometry(0.14, 0)
    shardGeo.scale(0.8, 1.4, 0.8)
    const shardMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#EDF4F2'),
      metalness: 0.4,
      roughness: 0.14,
      flatShading: true,
    })
    ;[
      [2.05, 0.85, 0.4],
      [-1.85, -0.95, 0.5],
      [0.95, 1.95, -0.4],
      [-1.4, 1.45, -0.3],
    ].forEach(([sx, sy, sz]) => {
      const m = new THREE.Mesh(shardGeo, shardMat)
      m.position.set(sx, sy, sz)
      shardGroup.add(m)
    })
    rootGroup.add(shardGroup)

    // 4. 微距星尘
    const count = 120
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      const r = 2.6 + Math.random() * 3.6
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)
    }
    const dustGeo = new THREE.BufferGeometry()
    dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const dustMat = new THREE.PointsMaterial({
      color: 0x0a6b5c,
      size: 0.025,
      transparent: true,
      opacity: 0.28,
      sizeAttenuation: true,
    })
    const dust = new THREE.Points(dustGeo, dustMat)
    rootGroup.add(dust)

    const pointer = { tx: 0, ty: 0, x: 0, y: 0 }
    let visible = true
    let rafId = 0
    const clock = new THREE.Clock()

    const onMove = (e: MouseEvent) => {
      if (!visible) return
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1
      pointer.ty = -((e.clientY / window.innerHeight) * 2 - 1)
    }

    const onResize = () => {
      if (!container) return
      width = container.clientWidth || window.innerWidth
      height = container.clientHeight || window.innerHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
      rootGroup.position.x = width >= 1024 ? 1.25 : 0
    }

    const renderFrame = () => {
      if (!visible) {
        rafId = 0
        return
      }
      rafId = requestAnimationFrame(renderFrame)

      const t = clock.getElapsedTime()
      pointer.x += (pointer.tx - pointer.x) * 0.06
      pointer.y += (pointer.ty - pointer.y) * 0.06

      if (!reduceMotion) {
        const floatY = Math.sin(t * 1.1) * 0.09
        prismMesh.position.y = floatY
        prismMesh.rotation.y = t * 0.22 + pointer.x * 0.55
        prismMesh.rotation.x = Math.sin(t * 0.5) * 0.08 - pointer.y * 0.35

        prismEdges.position.y = floatY
        prismEdges.rotation.copy(prismMesh.rotation)

        apertureOuter.rotation.z = t * 0.16
        apertureOuter.rotation.x = Math.PI * 0.42 + pointer.y * 0.25

        apertureInner.rotation.y = -t * 0.24
        apertureInner.rotation.z = pointer.x * 0.35

        shardGroup.rotation.y = -t * 0.2
        dust.rotation.y = t * 0.035 + pointer.x * 0.08
      }

      renderer.render(scene, camera)
    }

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true
        if (visible && !rafId) {
          clock.getDelta()
          rafId = requestAnimationFrame(renderFrame)
        } else if (!visible && rafId) {
          cancelAnimationFrame(rafId)
          rafId = 0
        }
      },
      { threshold: 0.01 }
    )
    io.observe(container)

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('resize', onResize)
    rafId = requestAnimationFrame(renderFrame)

    return () => {
      io.disconnect()
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('resize', onResize)
      prismGeo.dispose()
      prismMat.dispose()
      edgesGeo.dispose()
      edgesMat.dispose()
      silverRingMat.dispose()
      emeraldRingMat.dispose()
      shardGeo.dispose()
      shardMat.dispose()
      dustGeo.dispose()
      dustMat.dispose()
      envTex.dispose()
      pmrem.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [reduceMotion])

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  )
}
