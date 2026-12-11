/* AI Som · scena 3D della piattaforma.
   Cinque lastre impilate, una per modulo, con le schermate vere dell'app (locale di prova,
   dicembre 2026). Allo scroll la lastra del passo attivo esce dalla pila e ruota finché non è
   frontale e leggibile; le altre restano inclinate dietro.
   Three.js è ospitato qui (js/three.module.min.js): nessuna richiesta a CDN esterne. */
import * as THREE from './three.module.min.js'

export function avviaScena({ canvas, sezione, immagini, alPasso }) {
  const riduci = matchMedia('(prefers-reduced-motion: reduce)').matches
  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  } catch (e) { return false }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace

  const scena = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)

  // ---------- lastre ----------
  // Ogni lastra: schermata sul fronte (piano XY, guarda +Z) e spessore che scende verso -Z.
  // Nella pila la lastra è sdraiata (rotazione -90° su X); in primo piano guarda la camera.
  const LW = 3.2, LH = 2.0, N = immagini.length, SP = 0.04
  const geoFronte = new THREE.PlaneGeometry(LW, LH)
  const geoCorpo = (() => {
    const s = new THREE.Shape(), w = LW / 2, h = LH / 2, r = 0.1
    s.moveTo(-w + r, -h); s.lineTo(w - r, -h); s.quadraticCurveTo(w, -h, w, -h + r); s.lineTo(w, h - r); s.quadraticCurveTo(w, h, w - r, h)
    s.lineTo(-w + r, h); s.quadraticCurveTo(-w, h, -w, h - r); s.lineTo(-w, -h + r); s.quadraticCurveTo(-w, -h, -w + r, -h)
    const g = new THREE.ExtrudeGeometry(s, { depth: SP, bevelEnabled: false, curveSegments: 6 }); g.translate(0, 0, -SP - 0.002); return g
  })()
  // Angoli arrotondati anche sulla schermata: maschera alfa disegnata una volta
  const mc = document.createElement('canvas'); mc.width = 640; mc.height = 400
  const mg = mc.getContext('2d'); mg.fillStyle = '#000'; mg.fillRect(0, 0, 640, 400)
  mg.fillStyle = '#fff'; mg.beginPath(); mg.roundRect(1, 1, 638, 398, 20); mg.fill()
  const maschera = new THREE.CanvasTexture(mc)

  const caricatore = new THREE.TextureLoader()
  const lastre = immagini.map((src, i) => {
    const g = new THREE.Group()
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, alphaMap: maschera, transparent: true, depthWrite: false })
    caricatore.load(src, t => {
      t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy()
      t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter
      mat.map = t; mat.needsUpdate = true
    })
    const fronte = new THREE.Mesh(geoFronte, mat)
    const corpo = new THREE.Mesh(geoCorpo, new THREE.MeshBasicMaterial({ color: 0xDDDDE1, transparent: true, opacity: 0.95, depthWrite: false }))
    g.add(corpo, fronte)
    const base = (N - 1) / 2 - i // la prima lastra sta in cima
    g.userData = { fronte, corpo, chiusa: base * 0.08, aperta: base * 0.55, deriva: (i % 2 ? 1 : -1) * 0.2 }
    scena.add(g)
    return g
  })

  // Ombra morbida sotto la pila
  const oc = document.createElement('canvas'); oc.width = oc.height = 256
  const og = oc.getContext('2d'); const rg = og.createRadialGradient(128, 128, 0, 128, 128, 128)
  rg.addColorStop(0, 'rgba(17,17,17,0.14)'); rg.addColorStop(0.6, 'rgba(17,17,17,0.04)'); rg.addColorStop(1, 'rgba(17,17,17,0)')
  og.fillStyle = rg; og.fillRect(0, 0, 256, 256)
  const ombra = new THREE.Mesh(new THREE.PlaneGeometry(6.5, 4.6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(oc), transparent: true, depthWrite: false }))
  ombra.rotation.x = -Math.PI / 2; ombra.renderOrder = -1; scena.add(ombra)

  // ---------- dimensioni ----------
  let verticale = false
  function ridimensiona() {
    const r = canvas.getBoundingClientRect()
    renderer.setSize(r.width, r.height, false)
    camera.aspect = r.width / Math.max(1, r.height)
    verticale = innerWidth < 900 // telefono e tablet in verticale: il canvas sta sotto il testo
    camera.updateProjectionMatrix()
  }
  new ResizeObserver(ridimensiona).observe(canvas); ridimensiona()

  // ---------- scroll e puntatore ----------
  let obiettivo = 0, prog = 0, passo = -1
  const PASSI = N + 1 // 0 = apertura (hero), poi una lastra per passo
  function leggiScroll() {
    const r = sezione.getBoundingClientRect()
    const corsa = r.height - innerHeight
    obiettivo = Math.min(1, Math.max(0, -r.top / Math.max(1, corsa)))
    const p = Math.min(PASSI - 1, Math.floor(obiettivo * PASSI))
    if (p !== passo) { passo = p; alPasso && alPasso(p) }
  }
  addEventListener('scroll', leggiScroll, { passive: true }); leggiScroll()
  let mx = 0, my = 0, tmx = 0, tmy = 0
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; tmx = e.clientX / innerWidth - 0.5; tmy = e.clientY / innerHeight - 0.5 }, { passive: true })

  // ---------- animazione ----------
  const orologio = new THREE.Clock()
  const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
  const lerp = (a, b, t) => a + (b - a) * t
  const clamp = t => Math.min(1, Math.max(0, t))
  let visibile = true
  new IntersectionObserver(([e]) => { visibile = e.isIntersecting }).observe(canvas)

  const pila = new THREE.Object3D() // riferimento della pila: le lastre ne seguono la posa finché non escono
  const sdraiata = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0))
  const tmpM = new THREE.Matrix4(), tmpQ = new THREE.Quaternion(), tmpP = new THREE.Vector3(), tmpS = new THREE.Vector3()
  const qPila = new THREE.Quaternion(), pPila = new THREE.Vector3(), qFronte = new THREE.Quaternion(), pFronte = new THREE.Vector3()
  const avanti = new THREE.Vector3(), giro = new THREE.Quaternion(), asseY = new THREE.Vector3(0, 1, 0)

  function fotogramma() {
    requestAnimationFrame(fotogramma)
    if (!visibile) return
    const t = orologio.getElapsedTime()
    prog += (obiettivo - prog) * (riduci ? 1 : 0.08)
    mx += (tmx - mx) * 0.05; my += (tmy - my) * 0.05
    const apri = ease(clamp((prog * PASSI - 0.55) / 0.6))
    const pc = prog * PASSI - 1.5 // vale i al centro del passo della lastra i

    // camera fissa davanti alla pila, appena sopra
    const dist = lerp(verticale ? 9.2 : 6.6, verticale ? 10.5 : 8.2, apri)
    camera.fov = verticale ? 38 : 30; camera.updateProjectionMatrix()
    camera.position.set(Math.sin(0.12) * dist, lerp(4.2, 2.6, apri) - my * 0.4, Math.cos(0.12) * dist)
    camera.lookAt(0, verticale ? 0.3 : 0.1, 0)
    camera.updateMatrixWorld()

    // la pila ruota piano su se stessa; il mouse la sposta appena
    const ondeggia = riduci ? 0 : Math.sin(t * 0.3) * 0.07
    pila.rotation.set(0, -0.5 + ondeggia + mx * 0.3 + apri * 0.2, 0)
    pila.position.set(0, 0, 0); pila.updateMatrixWorld()

    // posa frontale: davanti alla camera, alla distanza che fa occupare alla lastra quasi tutta la larghezza
    const occupa = verticale ? 0.9 : 0.74
    const altezzaVista = (LW / occupa) / camera.aspect
    const d = altezzaVista / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2))
    camera.getWorldDirection(avanti)
    pFronte.copy(camera.position).addScaledVector(avanti, Math.max(d, (LH / 0.86) / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2))))
    qFronte.copy(camera.quaternion)

    lastre.forEach((m, i) => {
      const u = m.userData
      const vicino = ease(clamp(1 - Math.abs(pc - i) * 1.35)) * apri // 1 sulla lastra attiva
      // posa nella pila (sdraiata, aperta a ventaglio)
      tmpP.set(u.deriva * apri * (1 - vicino), lerp(u.chiusa, u.aperta, apri), 0)
      tmpM.compose(tmpP, tmpQ.copy(sdraiata).premultiply(new THREE.Quaternion().setFromAxisAngle(asseY, u.deriva * 0.5 * apri)), tmpS.set(1, 1, 1))
      tmpM.premultiply(pila.matrixWorld)
      tmpM.decompose(pPila, qPila, tmpS)
      // dalla pila alla posa frontale: posizione lungo un arco che sale, rotazione completa fino a guardare la camera
      m.position.lerpVectors(pPila, pFronte, vicino)
      m.position.y += Math.sin(vicino * Math.PI) * 0.6
      m.quaternion.slerpQuaternions(qPila, qFronte, vicino)
      giro.setFromAxisAngle(asseY, Math.sin(vicino * Math.PI) * 0.35) // mezzo giro di polso durante il passaggio, nullo a fine corsa
      m.quaternion.multiply(giro)
      const op = apri < 0.02 ? 1 : lerp(1, 0.3, apri * (1 - vicino) * (pc > -0.6 ? 1 : 0))
      u.fronte.material.opacity = op; u.corpo.material.opacity = 0.95 * op
      // ordine di disegno: la lastra davanti sopra tutte, nella pila dall'ultima alla prima
      const base = vicino > 0.02 ? 100 + Math.round(vicino * 50) : (N - i) * 2
      u.corpo.renderOrder = base; u.fronte.renderOrder = base + 1
    })
    ombra.position.y = lastre[N - 1].userData.aperta * apri + lastre[N - 1].userData.chiusa * (1 - apri) - 0.6
    ombra.material.opacity = 1 - apri * 0.5
    renderer.render(scena, camera)
  }
  fotogramma()
  return true
}
