'use client'

import { useEffect, useRef, useState } from 'react'
import { render, seeds } from './world'

export default function Garden({ lang }: { lang: 'fa' | 'en' }) {
  const fa = lang === 'fa'
  const canvas = useRef<HTMLCanvasElement>(null)
  const controls = useRef(new Set<string>())
  const target = useRef<number[] | null>(null)
  const reset = useRef<() => void>(() => {})
  const [collectedSeeds, setCollectedSeeds] = useState<boolean[]>([])
  const [fallback, setFallback] = useState(false)
  const [fallbackSeeds, setFallbackSeeds] = useState<boolean[]>([])
  const directions = [['ArrowUp','↑', fa ? 'بالا' : 'Up'],['ArrowLeft','←',fa ? 'چپ' : 'Left'],['ArrowDown','↓',fa ? 'پایین' : 'Down'],['ArrowRight','→',fa ? 'راست' : 'Right']]
  const words = fa ? ['دوگی','ابر','ماه','باران','باغ','بازی'] : ['Doogi','Cloud','Moon','Rain','Garden','Play']

  useEffect(() => {
    const node = canvas.current
    if (!node) return
    const ctx = node.getContext('2d')
    if (!ctx) { const frame = requestAnimationFrame(() => setFallback(true)); return () => cancelAnimationFrame(frame) }
    let x = 0, z = 3.45, w = 0, h = 0, frame = 0, previous = 0, dirty = true
    let got = seeds.map(() => false)
    const resize = () => {
      const area = node.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = area.width; h = area.height
      node.width = Math.round(w * dpr); node.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); dirty = true
    }
    const observer = new ResizeObserver(resize); observer.observe(node); resize()
    reset.current = () => {
      x = 0; z = 3.45; got = seeds.map(() => false); controls.current.clear(); target.current = null
      dirty = true; setCollectedSeeds([])
    }
    function tick(time: number) {
      const dt = Math.min((time - previous) / 1000, .04); previous = time
      const keys = controls.current
      let dx = Number(keys.has('ArrowRight')) - Number(keys.has('ArrowLeft'))
      let dz = Number(keys.has('ArrowDown')) - Number(keys.has('ArrowUp'))
      let step = dt * 4
      if (dx || dz) target.current = null
      else if (target.current) {
        dx = target.current[0] - x; dz = target.current[1] - z
        const dist = Math.hypot(dx, dz)
        if (dist < .1) { target.current = null; dx = 0; dz = 0 }
        else step = Math.min(step, dist)
      }
      const mag = Math.hypot(dx, dz)
      if (mag) {
        x = Math.max(-4.25, Math.min(4.25, x + dx / mag * step))
        z = Math.max(-3.85, Math.min(3.85, z + dz / mag * step))
        dirty = true
        seeds.forEach(([a,b], i) => {
          if (!got[i] && Math.hypot(x-a,z-b) < .57) {
            got[i] = true; setCollectedSeeds([...got])
          }
        })
      }
      if (dirty && w && h && ctx) { render(ctx, w, h, x, z, got); dirty = false }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => { observer.disconnect(); cancelAnimationFrame(frame) }
  }, [fallback])

  const restart = () => { reset.current(); setFallbackSeeds([]); setCollectedSeeds([]); canvas.current?.focus() }
  const collected = (fallback ? fallbackSeeds : collectedSeeds).filter(Boolean).length
  const done = collected === seeds.length
  return <div dir={fa ? 'rtl' : 'ltr'} style={{display:'grid',gap:'.6rem',width:'100%',color:'#254b37'}}>
    <header style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:'.5rem',flexWrap:'wrap'}}>
      <strong>{fa ? 'باغ واژه‌ها' : 'Word-seed garden'}</strong>
      <span role="status">{done ? (fa ? 'آفرین! همهٔ دانه‌ها پیدا شدن.' : 'You found all the seeds!') : (fa ? `${collected.toLocaleString('fa-IR')} از ۶ دانه` : `${collected} of 6 seeds`)}</span>
    </header>
    {!fallback && <canvas ref={canvas} tabIndex={0} role="img"
      aria-label={fa ? 'باغ سه‌بعدی دوگی. با جهت‌ها حرکت کن یا روی زمین بزن.' : 'Doogi’s 3D garden. Move with arrows or tap the ground.'}
      style={{width:'100%', height:'clamp(245px, 52vw, 430px)', display:'block', borderRadius:'24px', background:'#a4be8a', touchAction:'manipulation'}}
      onKeyDown={e => { if (e.key.startsWith('Arrow')) { e.preventDefault(); controls.current.add(e.key) } }}
      onKeyUp={e => controls.current.delete(e.key)} onBlur={() => controls.current.clear()}
      onPointerDown={e => {
        const rect = e.currentTarget.getBoundingClientRect()
        const g = Math.min(rect.width / 13, rect.height / 8)
        const sy = (e.clientY - rect.top - rect.height * .53) / g
        const pz = Math.max(-3.85, Math.min(3.85,sy * 15 / Math.max(2, 8.4 + sy)))
        const px = (e.clientX - rect.left - rect.width / 2) / g * (15 - pz) / 15
        target.current = [Math.max(-4.25, Math.min(4.25, px)), pz]
      }} />}
    {!fallback ? <div dir="ltr" style={{display:'flex',justifyContent:'center',gap:'.4rem'}}>
      {directions.map(([key,icon,label]) => <button type="button" key={key} aria-label={label}
        style={{minWidth:44,minHeight:44,borderRadius:12,border:'1px solid #67906d',background:'#e7f2d6',color:'#254b37',touchAction:'none',cursor:'pointer'}}
        onPointerDown={e=>{ e.currentTarget.setPointerCapture(e.pointerId); controls.current.add(key) }}
        onLostPointerCapture={()=>controls.current.delete(key)} onPointerUp={()=>controls.current.delete(key)}
        onPointerCancel={()=>controls.current.delete(key)}
        onKeyDown={e=>{if(e.key===' ' || e.key==='Enter'){e.preventDefault();controls.current.add(key)}}}
        onKeyUp={e=>{if(e.key===' ' || e.key==='Enter') controls.current.delete(key)}}
        onBlur={()=>controls.current.delete(key)}>{icon}</button>)}
    </div> : <div style={{display:'flex',flexWrap:'wrap',gap:'.5rem'}}>
      {words.map((word, i) => <button type="button" key={word} disabled={!!fallbackSeeds[i]} onClick={()=>{
        const next = [...fallbackSeeds]; next[i] = true; setFallbackSeeds(next)
      }} style={{ padding: '.45rem .8rem', border: '1px solid #67906d', borderRadius: 10, background: fallbackSeeds[i] ? '#e5e9d8' : '#f5efc0', color: '#254b37', cursor: fallbackSeeds[i] ? 'default' : 'pointer' }}>{word}</button>)}
    </div>}
    {!fallback && <p style={{textAlign:'center',fontSize:'.9rem',minHeight:'1.4em'}}>{collected ? words.filter((_, i) => collectedSeeds[i]).join(' · ') : (fa ? 'روی زمین بزن یا از دکمه‌های جهت استفاده کن.' : 'Tap the ground or use the arrow controls.')}</p>}
    <div style={{textAlign:'center'}}><button type="button" onClick={()=>setFallback(true)} hidden={fallback} style={{textDecoration:'underline',cursor:'pointer'}}>
      {fa ? 'نسخهٔ ساده' : 'Simple mode'}</button>{' · '}<button type="button" onClick={restart} style={{textDecoration:'underline',cursor:'pointer'}}>
      {fa ? 'از اول' : 'Restart'}</button></div>
  </div>
}
