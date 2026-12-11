/* AI Som · scena 3D della piattaforma.
   Cinque lastre impilate, una per modulo: chiuse sono «un prodotto solo», allo scroll si aprono
   e la lastra del passo attivo si alza verso chi guarda. Le interfacce sono disegnate su canvas
   con i colori del marchio: nessuna immagine da scaricare, niente schermate che invecchiano.
   Three.js è ospitato qui (js/three.module.min.js): nessuna richiesta a CDN esterne. */
import * as THREE from './three.module.min.js'

const ROSSO = '#B8323F', ORO = '#C08A3E', INK = '#111111', MUTE = '#6E6A66'
const FONT = "'Plus Jakarta Sans', system-ui, sans-serif"

export function avviaScena({ canvas, sezione, alPasso }) {
  const riduci = matchMedia('(prefers-reduced-motion: reduce)').matches
  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  } catch (e) { return false }
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 760 ? 1.5 : 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace

  const scena = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100)

  // ---------- disegno delle interfacce: le schermate del pannello AI Som (dicembre 2026) ----------
  // Pagina bianca, colonna laterale #F9F9F9, riquadri con un filo di bordo, numeri in riga con separatori.
  const W = 1024, H = 640, R = 34, SIDE = 232, LINEA = 'rgba(0,0,0,0.10)', VERDE = '#1E7A46'
  function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath() }
  function txt(g, s, x, y, size, weight, color, align) { g.font = `${weight} ${size}px ${FONT}`; g.fillStyle = color; g.textAlign = align || 'left'; g.fillText(s, x, y) }
  function filo(g, x, y, w, h, r) { rr(g, x + .5, y + .5, w - 1, h - 1, r); g.lineWidth = 2; g.strokeStyle = LINEA; g.stroke() }
  function riga(g, x1, y1, x2, y2) { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.lineWidth = 2; g.strokeStyle = LINEA; g.stroke() }
  function pallino(g, x, y, c, r) { g.beginPath(); g.arc(x, y, r || 5, 0, Math.PI * 2); g.fillStyle = c; g.fill() }

  // Telaio comune: colonna laterale con le voci, area bianca, «✓ stato» e titolo
  function schermata(attiva, stato, titolo, sotto, corpo) {
    const c = document.createElement('canvas'); c.width = W; c.height = H
    const g = c.getContext('2d')
    rr(g, 0, 0, W, H, R); g.fillStyle = '#FFFFFF'; g.fill()
    g.save(); rr(g, 0, 0, W, H, R); g.clip()
    g.fillStyle = '#F9F9F9'; g.fillRect(0, 0, SIDE, H); riga(g, SIDE, 0, SIDE, H)
    txt(g, 'AI', 28, 56, 24, 800, INK); txt(g, 'Som', 60, 56, 24, 800, ROSSO)
    const voci = ['Sommelier', 'Menù e carta', 'Schede vino', 'Marginalità', 'Report']
    voci.forEach((v, i) => {
      const y = 92 + i * 52
      if (i === attiva) { rr(g, 14, y, SIDE - 28, 40, 10); g.fillStyle = 'rgba(0,0,0,0.07)'; g.fill() }
      txt(g, v, 30, y + 27, 19, i === attiva ? 700 : 500, i === attiva ? INK : '#3A3632')
      pallino(g, SIDE - 32, y + 20, VERDE, 4.5)
    })
    const X = SIDE + 44
    txt(g, '✓ ' + stato, X, 62, 17, 600, VERDE)
    txt(g, titolo, X, 108, 36, 700, INK)
    txt(g, sotto, X, 140, 18, 500, MUTE)
    corpo(g, X, W - X - 40)
    g.restore()
    filo(g, 0, 0, W, H, R)
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); return t
  }
  // Elenco con filo esterno e separatori, come «Da sistemare» e «Prezzi da rivedere»
  function elenco(g, x, y, w, righe, h) {
    h = h || 74; filo(g, x, y, w, righe.length * h, 18)
    righe.forEach((r, i) => {
      const yy = y + i * h
      if (i) riga(g, x + 18, yy, x + w - 18, yy)
      if (r.c) pallino(g, x + 26, yy + h / 2 - (r.s ? 10 : 0), r.c)
      const tx = x + (r.c ? 44 : 22)
      txt(g, r.t, tx, yy + (r.s ? 32 : h / 2 + 7), 20, 600, INK)
      if (r.s) txt(g, r.s, tx, yy + 56, 16, 500, MUTE)
      if (r.p) txt(g, r.p, x + w - 22, yy + (r.ps ? 32 : h / 2 + 7), 20, 700, INK, 'right')
      if (r.ps) txt(g, r.ps, x + w - 22, yy + 56, 15, 500, MUTE, 'right')
    })
  }
  // Numeri in riga con separatori verticali, come la striscia di Marginalità
  function numeri(g, x, y, w, celle) {
    const h = 126, cw = w / celle.length; filo(g, x, y, w, h, 18)
    celle.forEach(([k, v, s, col], i) => {
      const cx = x + i * cw
      if (i) riga(g, cx, y, cx, y + h)
      txt(g, k, cx + 18, y + 34, 15, 500, MUTE)
      txt(g, v, cx + 18, y + 78, 32, 700, col || INK)
      txt(g, s, cx + 18, y + 106, 14, 500, MUTE)
    })
  }

  const DISEGNI = [
    // 1 · Menù e carta
    () => schermata(1, 'Pubblicato', 'Menù e carta', 'Tradotto in 8 lingue · allergeni confermati', (g, x, w) => {
      elenco(g, x, 172, w, [
        { t: 'Spaghetti alle vongole', s: 'Molluschi · Glutine · confermati', p: '16,00 €' },
        { t: 'Frittura di paranza', s: 'Pesce · Glutine · confermati', p: '18,00 €' },
        { t: 'Risotto ai funghi', s: 'Latte · confermati', p: '15,00 €' },
        { t: 'Barbera d’Asti DOCG', s: 'Bottiglia e calice', p: '26,00 €', ps: 'calice 6,00 €' },
      ], 80)
      let lx = x; ['IT', 'EN', 'FR', 'DE', 'ES', 'RU', '中文', 'عربي'].forEach((l, i) => {
        g.font = `600 15px ${FONT}`; const lw = g.measureText(l).width + 26
        rr(g, lx, 512, lw, 32, 16); if (i === 0) { g.fillStyle = INK; g.fill() } else filo(g, lx, 512, lw, 32, 16)
        txt(g, l, lx + lw / 2, 533, 15, 600, i === 0 ? '#fff' : '#3A3632', 'center'); lx += lw + 8
      })
    }),
    // 2 · Sommelier AI
    () => schermata(0, 'Carta pronta', 'Sommelier AI', 'Tavolo 12 · Vongole, Frittura di paranza', (g, x, w) => {
      elenco(g, x, 172, w, [
        { c: ROSSO, t: 'Vermentino Colli di Luni', s: 'Sapidità marina, non copre le vongole', p: '30,00 €', ps: '94% abbinamento' },
        { c: '#C9A227', t: 'Sauvignon Friuli', s: 'Acidità tesa che sgrassa il fritto', p: '27,00 €', ps: '91% abbinamento' },
        { c: ORO, t: 'Franciacorta Brut', s: 'Le bollicine puliscono il palato', p: '45,00 €', ps: '89% abbinamento' },
      ], 84)
      rr(g, x, 452, 250, 52, 26); g.fillStyle = ROSSO; g.fill(); txt(g, 'Consiglia il vino', x + 125, 485, 18, 700, '#fff', 'center')
      txt(g, 'Solo vini della tua carta, con i tuoi prezzi', x + 270, 485, 16, 500, MUTE)
    }),
    // 3 · Schede vino
    () => schermata(2, 'Da disciplinare', 'Barbera d’Asti DOCG', 'Rosso · fermo · secco · 16–18 °C', (g, x, w) => {
      numeri(g, x, 172, w, [['Uvaggio', 'Barbera', 'min. 90%'], ['Colore', 'Rubino', 'da disciplinare'], ['Aromi', 'Verificati', 'mai inventati']])
      const ass = ['Struttura', 'Freschezza', 'Acidità', 'Sapidità', 'Tannino', 'Persistenza'], val = [4, 4, 5, 3, 3, 4]
      ass.forEach((a, i) => {
        const col = i % 2, rg = Math.floor(i / 2), xx = x + col * (w / 2 + 10), y = 360 + rg * 56
        txt(g, a, xx, y, 19, 500, INK)
        for (let d = 0; d < 5; d++) pallino(g, xx + 170 + d * 26, y - 6, d < val[i] ? ROSSO : '#E2DFDB', 8)
      })
    }),
    // 4 · Marginalità (numeri della trattoria d'esempio della demo)
    () => schermata(3, 'Salvato', 'Marginalità', 'Demo · Trattoria di esempio', (g, x, w) => {
      numeri(g, x, 172, w, [['Food cost massimo', '31%', 'senza IVA', ROSSO], ['Ogni cliente costa', '15,93 €', 'prima di mangiare'], ['Utile stimato', '7.033 €', 'al mese', VERDE]])
      filo(g, x, 318, w, 150, 18)
      txt(g, 'Costi fissi', x + 20, 358, 20, 700, INK); txt(g, '20.704 € al mese', x + w - 20, 358, 20, 700, INK, 'right')
      const parti = [[3350, '#6B625C'], [1610, ORO], [520, '#9A938D'], [14600, ROSSO], [624, '#CFC9C3']]
      let bx = x + 20; const bw = w - 40
      g.save(); rr(g, x + 20, 380, bw, 14, 7); g.clip(); parti.forEach(([v, c]) => { const pw = bw * v / 20704; g.fillStyle = c; g.fillRect(bx, 380, pw + 1, 14); bx += pw }); g.restore()
      let lx = x + 20; [['Immobile', '#6B625C'], ['Bollette', ORO], ['Personale', ROSSO]].forEach(([l, c]) => { pallino(g, lx + 5, 434, c); txt(g, l, lx + 16, 440, 16, 500, MUTE); g.font = `500 16px ${FONT}`; lx += g.measureText(l).width + 40 })
      elenco(g, x, 490, w, [{ c: ROSSO, t: 'Brunello di Montalcino', s: 'non copre i costi · food cost 46%', p: '95,50 €' }], 78)
    }),
    // 5 · Report
    () => schermata(4, 'Aggiornato', 'Report del vino', 'Cosa cercano i clienti, cosa resta in cantina', (g, x, w) => {
      elenco(g, x, 172, w, [
        { c: ROSSO, t: 'Scelti dopo il consiglio', s: 'da tenere sempre in carta', p: 'Più scelti' },
        { c: ORO, t: 'Proposti e ignorati', s: 'prezzo, descrizione o posizione', p: 'Da rivedere' },
        { c: '#B9B2AC', t: 'Mai proposti', s: 'cantina ferma', p: 'Ferme' },
        { c: INK, t: 'Segnalazioni dei clienti', s: 'un consiglio che non ha convinto', p: 'Da leggere' },
      ], 84)
    }),
  ]

  // ---------- lastre ----------
  const pila = new THREE.Group(); scena.add(pila)
  const LW = 3.2, LH = 2.0, N = DISEGNI.length
  const geoTop = new THREE.PlaneGeometry(LW, LH)
  const formaSpessore = (() => { // rettangolo arrotondato per il «bordo» sotto ogni lastra
    const s = new THREE.Shape(), w = LW / 2, h = LH / 2, r = 0.14
    s.moveTo(-w + r, -h); s.lineTo(w - r, -h); s.quadraticCurveTo(w, -h, w, -h + r); s.lineTo(w, h - r); s.quadraticCurveTo(w, h, w - r, h)
    s.lineTo(-w + r, h); s.quadraticCurveTo(-w, h, -w, h - r); s.lineTo(-w, -h + r); s.quadraticCurveTo(-w, -h, -w + r, -h)
    return new THREE.ExtrudeGeometry(s, { depth: 0.035, bevelEnabled: false, curveSegments: 6 })
  })()
  const lastre = []
  DISEGNI.forEach((d, i) => {
    const g = new THREE.Group()
    const top = new THREE.Mesh(geoTop, new THREE.MeshBasicMaterial({ map: d(), transparent: true, depthWrite: false }))
    top.rotation.x = -Math.PI / 2; top.position.y = 0.036
    const corpo = new THREE.Mesh(formaSpessore, new THREE.MeshBasicMaterial({ color: 0xE3E3E6, transparent: true, opacity: 0.9, depthWrite: false }))
    corpo.rotation.x = -Math.PI / 2
    // Trasparenti senza depthWrite: si disegnano dal basso verso l'alto, così la lastra sopra copre quella sotto
    corpo.renderOrder = (N - i) * 2; top.renderOrder = (N - i) * 2 + 1
    g.add(corpo, top)
    const base = (N - 1) / 2 - i // la prima lastra (menù) sta in cima
    g.userData = { chiusa: base * 0.075, aperta: base * 0.6, top, corpo, deriva: (i % 2 ? 1 : -1) * 0.22 }
    pila.add(g); lastre.push(g)
  })

  // Ombra morbida sotto la pila
  const oc = document.createElement('canvas'); oc.width = oc.height = 256
  const og = oc.getContext('2d'); const rg = og.createRadialGradient(128, 128, 0, 128, 128, 128)
  rg.addColorStop(0, 'rgba(17,17,17,0.14)'); rg.addColorStop(0.6, 'rgba(17,17,17,0.04)'); rg.addColorStop(1, 'rgba(17,17,17,0)')
  og.fillStyle = rg; og.fillRect(0, 0, 256, 256)
  const ombra = new THREE.Mesh(new THREE.PlaneGeometry(6.5, 4.6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(oc), transparent: true, depthWrite: false }))
  ombra.rotation.x = -Math.PI / 2; scena.add(ombra)

  // Pulviscolo rosso vino: poche particelle lente, solo profondità
  const NP = innerWidth < 760 ? 60 : 140
  const pos = new Float32Array(NP * 3)
  for (let i = 0; i < NP; i++) { pos[i * 3] = (Math.random() - 0.5) * 10; pos[i * 3 + 1] = (Math.random() - 0.3) * 6; pos[i * 3 + 2] = (Math.random() - 0.5) * 8 }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  const punti = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xB8323F, size: 0.035, transparent: true, opacity: 0.22, depthWrite: false }))
  scena.add(punti)

  // ---------- dimensioni e inquadratura ----------
  let verticale = false
  function ridimensiona() {
    const r = canvas.getBoundingClientRect()
    renderer.setSize(r.width, r.height, false)
    camera.aspect = r.width / Math.max(1, r.height)
    verticale = camera.aspect < 1.05
    camera.fov = verticale ? 40 : 32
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
  let visibile = true, guarda = 0.15
  new IntersectionObserver(([e]) => { visibile = e.isIntersecting }).observe(canvas)

  function fotogramma() {
    requestAnimationFrame(fotogramma)
    if (!visibile) return
    const t = orologio.getElapsedTime()
    prog += (obiettivo - prog) * (riduci ? 1 : 0.075)
    mx += (tmx - mx) * 0.05; my += (tmy - my) * 0.05
    // apertura: da chiusa (prog 0) a del tutto aperta entro il primo passo
    const apri = ease(Math.min(1, Math.max(0, prog * PASSI - 0.55) / 0.6))
    // passo continuo: vale i al centro del passo della lastra i (il passo 0 è l'apertura)
    const pc = prog * PASSI - 1.5
    let fuoco = 0
    lastre.forEach((m, i) => {
      const d = m.userData
      const vicino = Math.max(0, 1 - Math.abs(pc - i) * 1.6) * apri // 1 sulla lastra attiva
      m.position.y = lerp(d.chiusa, d.aperta, apri) + vicino * 0.42
      m.position.x = d.deriva * apri * (1 - vicino)
      m.position.z = vicino * 1.15
      fuoco += vicino * lerp(d.chiusa, d.aperta, apri)
      if (vicino > 0.5) { d.top.renderOrder = 100; d.corpo.renderOrder = 99 } else { d.top.renderOrder = (N - i) * 2 + 1; d.corpo.renderOrder = (N - i) * 2 }
      m.rotation.x = vicino * 0.62
      m.rotation.y = (d.deriva * 0.5) * apri * (1 - vicino)
      const op = apri < 0.02 ? 1 : lerp(1, 0.34, apri * (1 - vicino) * (pc > -0.5 ? 1 : 0))
      d.top.material.opacity = op; d.corpo.material.opacity = 0.9 * op
    })
    const ondeggia = riduci ? 0 : Math.sin(t * 0.3) * 0.08
    pila.rotation.y = -0.55 + ondeggia + mx * 0.35 + apri * 0.25
    pila.rotation.x = 0
    pila.position.y = verticale ? 0.2 : 0
    ombra.position.y = lastre[N - 1].position.y - 0.6
    ombra.material.opacity = 1 - apri * 0.5
    punti.rotation.y = t * 0.02
    const dist = (verticale ? 8.4 : 6.6) + apri * (verticale ? 1.4 : 0.9)
    const alt = lerp(4.4, 3.0, apri) - my * 0.6
    camera.position.set(Math.sin(0.15) * dist, alt, Math.cos(0.15) * dist)
    guarda += ((verticale ? 0.1 : 0.15) + fuoco * 0.75 - guarda) * (riduci ? 1 : 0.08)
    camera.position.y += guarda
    camera.lookAt(0, guarda, 0)
    renderer.render(scena, camera)
  }
  fotogramma()
  return true
}
