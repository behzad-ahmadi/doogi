export const seeds = [[-3, 2.5], [2, 1.8], [-1, 0], [3, -1.5], [-2.5, -2.7], [.8, -3]]
type Point = [number, number, number]
export function render(ctx: CanvasRenderingContext2D, w: number, h: number, x: number, z: number, got: boolean[]) {
  const grid = Math.min(w / 13, h / 8)
  const project = ([px, py, pz]: Point) => {
    const perspective = 15 / (15 - pz)
    return [w / 2 + px * grid * perspective, h * .53 + (pz * .56 - py) * grid * perspective]
  }
  function poly(points: Point[], fill: string) {
    ctx.beginPath()
    points.forEach((point, i) => {
      const [a, b] = project(point)
      if (i === 0) ctx.moveTo(a, b)
      else ctx.lineTo(a, b)
    })
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill()
  }
  function ell(px: number, py: number, pz: number, rx: number, ry: number, color: string) {
    const [a, b] = project([px, py, pz]); const s = grid * 15 / (15 - pz)
    ctx.beginPath(); ctx.ellipse(a, b, rx * s, ry * s, 0, 0, Math.PI * 2)
    ctx.fillStyle = color; ctx.fill()
  }
  const sky = ctx.createLinearGradient(0, 0, w * .18, h)
  sky.addColorStop(0, '#f6e7b9'); sky.addColorStop(.57, '#d2dcb0'); sky.addColorStop(1, '#627d57')
  ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h)
  ell(-3.9, 3.2, -3, .64, .64, '#ffefb9')
  // Terraced paper edges and a meandering trail give the glade a readable depth.
  for (let i = 0; i < 3; i++) {
    const a = 6.1 + i*.2, b = 5.6 + i*.17, y = -.21*i
    poly([[-a,y,-b],[a,y,-b],[a,y,b],[-a,y,b]], ['#98b574','#8f8452','#5c6946'][i])
  }
  poly([[-6,0,-5.5], [6,0,-5.5], [6,0,5.5], [-6,0,5.5]], '#98b574')
  const trail: Point[] = [[-.65,0,5.5],[-1.65,0,2.6],[-.7,0,1.1],[.85,0,.45],[1.55,0,-1], [.5,0,-2.3],[-.7,0,-3.5],[-.6,0,-5.5]]
  poly([...trail, ...[...trail].reverse().map(([a,b,c]):Point => [a + .88,b,c])], '#dac591')
  for(let i=0;i<30;i++) {
    const a=Math.sin(4.19*i)*4.8, b=Math.cos(79.1*i)*4.5
    ell(a,.005,b,.095+(i%3)*.019,.023,'#50694827')
  }
  const objects: { depth: number, draw: () => void }[] = []
  const trees = [[-4.9, -3.4], [4.5, -2.9], [4.7, 1.1], [-4.7, 2], [-3.6, -4.5], [2.4,-4.5]]
  trees.forEach(([a,b], i) => objects.push({ depth: b, draw: () => {
    ell(a, .04, b, .63, .22, '#496b424d')
    poly([[a-.1,0,b],[a+.15,0,b],[a+.1,1.08,b],[a-.13,1.08,b]], '#795a36')
    const s = 1.3 + i % 3 * .15
    poly([[a-.82,.7,b],[a+.73,.7,b],[a,s+1,b]], '#365f44')
    poly([[a,.9,b],[a+.73,.7,b],[a,s+1,b]], '#507954')
    poly([[a-.69,1.18,b],[a+.61,1.19,b],[a,s+1.25,b]], '#557c48')
    poly([[a+.03,1.27,b],[a+.61,1.19,b],[a,s+1.25,b]], '#739953')
  }}))
  for(let i=0;i<28;i++){
    const a= Math.sin(i*37.31)*4.3, b=Math.cos(i*17.73)*4.1
    objects.push({depth:b,draw:()=>{
      poly([[a-.05,0,b],[a+.08,0,b],[a+.04,.21,b]],'#4e804b')
      ell(a+.04,.22,b,.05,.052,i%3 ? '#f5e8a0':'#ffb592')
    }})
  }
  seeds.forEach(([a,b], i) => {
    if (got[i]) return
    objects.push({depth:b,draw:()=>{
      ell(a,.03,b,.32,.11,'#4f6c3e55')
      ell(a,.51,b,.35,.34,'#fff0a36b')
      ell(a,.51,b,.24,.25,'#fff0a38c')
      poly([[a-.025,.98,b],[a,.91,b],[a+.025,.98,b],[a,1.04,b]],'#fff7db')
      poly([[a-.13,.5,b],[a,.71,b],[a+.13,.5,b],[a,.32,b]], '#fff6b8')
      poly([[a,.71,b],[a+.13,.5,b],[a,.32,b],[a+.022,.51,b]], '#eaa646')
    }})
  })
  objects.push({depth:z,draw:()=>{
    ell(x,.02,z,.39,.17,'#3b5f435c')
    ell(x-.14,.13,z,.127,.097,'#794825'); ell(x+.15,.13,z,.127,.097,'#794825')
    ell(x,.51,z,.36,.41,'#8e4d24')
    ell(x-.024,.54,z,.32,.377,'#ca8349')
    ell(x-.11,.68,z,.17,.18,'#e5a56a')
    ell(x-.116,.59,z,.044,.052,'#35241d'); ell(x+.102,.59,z,.044,.052,'#35241d')
    ell(x-.17,.49,z,.057,.032,'#f2a17d'); ell(x+.155,.49,z,.057,.032,'#f2a17d')
    ell(x,.45,z,.057,.033,'#6a3924'); ell(x,.465,z,.051,.023,'#ca8349')
    poly([[x,.88,z],[x+.09,1.15,z],[x+.26,1.18,z],[x+.19,1.02,z]], '#5a834c')
  }})
  objects.sort((a,b)=>a.depth-b.depth).forEach(obj=>obj.draw())
}
