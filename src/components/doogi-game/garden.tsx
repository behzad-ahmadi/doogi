'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { render, seeds } from './world'
import styles from './game.module.css'

export default function Garden({ lang }: { lang: 'fa' | 'en' }) {
  const fa = lang === 'fa'
  const canvas = useRef<HTMLCanvasElement>(null)
  const controls = useRef(new Set<string>())
  const target = useRef<number[] | null>(null)
  const reset = useRef<() => void>(() => {})
  const [collectedSeeds, setCollectedSeeds] = useState<boolean[]>([])
  const [planted, setPlanted] = useState(false)
  const conclusion = useRef<HTMLHeadingElement>(null)
  const simpleStart = useRef<HTMLButtonElement>(null)
  const [fallback, setFallback] = useState(false)
  const [fallbackSeeds, setFallbackSeeds] = useState<boolean[]>([])
  const directions = [['ArrowUp','↑', fa ? 'بالا' : 'Up'],['ArrowLeft','←',fa ? 'چپ' : 'Left'],['ArrowDown','↓',fa ? 'پایین' : 'Down'],['ArrowRight','→',fa ? 'راست' : 'Right']]
  const words = fa ? ['باغ','باران','خنده','بهار','گردو','دوگی'] : ['Garden','Rain','Laughter','Spring','Walnut','Doogi']
  const journey = fa
    ? ['دانه‌ها رو پیدا کن؛ هرکدوم تکه‌ای از یه خاطره‌ست.', 'یه دونه پیدا شد. دنبال دانهٔ بعدی بگرد.', 'کم‌کم تکه‌های خاطره کنار هم میان.', 'نصف راه! دونه‌های طلایی هنوز توی باغن.', 'فقط دو تکه از خاطره مونده.', 'یه دونهٔ دیگه؛ اسم قصه توی باغه.']
    : ['Find the seeds. Each holds a piece of a memory.', 'One found. Look for the next one.', 'The pieces are starting to come together.', 'Halfway there. Keep an eye out for gold.', 'Just two pieces of the memory left.', 'One last seed. The story has a name.']

  useEffect(() => {
    const node = canvas.current
    if (!node) return
    const ctx = node.getContext('2d')
    if (!ctx) { const frame = requestAnimationFrame(() => setFallback(true)); return () => cancelAnimationFrame(frame) }
    let x = 0, z = 3.45, w = 0, h = 0, frame = 0, previous = 0, dirty = true
    let got = seeds.map(() => false)
    let active = true
    const resize = () => {
      const area = node.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = area.width; h = area.height
      node.width = Math.round(w * dpr); node.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); dirty = true
    }
    const observer = new ResizeObserver(resize); observer.observe(node); resize()
    node.focus({ preventScroll: true })
    reset.current = () => {
      x = 0; z = 3.45; got = seeds.map(() => false); controls.current.clear(); target.current = null
      dirty = true; active = true; previous = 0; cancelAnimationFrame(frame); frame = requestAnimationFrame(tick)
    }
    function tick(time: number) {
      const dt = previous ? Math.min((time - previous) / 1000, .04) : 0; previous = time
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
            got[i] = true; setCollectedSeeds([...got]); active = !got.every(Boolean)
          }
        })
      }
      if (dirty && w && h && ctx) { render(ctx, w, h, x, z, got); dirty = false }
      if (active) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => { observer.disconnect(); cancelAnimationFrame(frame) }
  }, [fallback])

  const restart = () => {
    reset.current()
    setPlanted(false); setFallbackSeeds([]); setCollectedSeeds([])
    requestAnimationFrame(() => (fallback ? simpleStart.current : canvas.current)?.focus())
  }
  const collected = (fallback ? fallbackSeeds : collectedSeeds).filter(Boolean).length
  const done = collected === seeds.length
  const selected = fallback ? fallbackSeeds : collectedSeeds
  useEffect(() => {
    if (done) conclusion.current?.focus()
  }, [done, planted])
  return <div dir={fa ? 'rtl' : 'ltr'} className={styles.shell}>
    <header className={styles.header}>
      <strong>{fa ? 'باغ خاطره‌ها' : 'The Memory Garden'}</strong>
      <span role="status">{fa ? `${collected.toLocaleString('fa-IR')} از ۶ دانه` : `${collected} of 6 seeds`}</span>
    </header>
    <ol className={styles.trail} aria-label={fa ? 'واژه‌های پیدا شده' : 'Words discovered'}>
      {words.map((word, i) => <li key={word} data-found={!!selected[i]}>{selected[i] ? word : '•'}</li>)}
    </ol>
    {!done && <p className={styles.hint}>{journey[collected]}</p>}
    {done && <article className={styles.ending} data-planted={planted}>
      {planted ? <>
        <svg className={styles.sprout} viewBox="0 0 80 80" aria-hidden="true" fill="none">
          <path d="M39 68c-3-20 5-32 7-48M40 52c-5-11-8-13-16-17" stroke="#465940" strokeWidth="3" strokeLinecap="round"/>
          <path d="M44 36c-2-15 8-23 21-25-1 12-8 22-21 25ZM38 51C24 49 16 41 14 30c13 0 24 8 24 21Z" fill="#89955c" stroke="#465940" strokeWidth="2"/>
          <path d="M28 71c5-5 15-6 24 0" stroke="#aa593d" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <p className={styles.kicker}>{fa ? 'اولین خاطرهٔ باغ' : 'The garden’s first memory'}</p>
        <h3 ref={conclusion} tabIndex={-1}>{fa ? 'گردو، به زبانِ بچگی: دوگی' : 'A word for walnut: Doogi'}</h3>
        <p>{fa ? 'توی خونهٔ ما، یکی از بچه‌ها به گردو می‌گفت «دوگی». همین یک کلمه موند و شد اسم این باغ.' : 'A kid in our family used to call a walnut “Doogi.” That little word stuck, and it became the name of this garden.'}</p>
        <p>{fa ? 'توی خونهٔ شما چه کلمه‌ای هست که دلت نمی‌خواد یادت بره؟' : 'What word from your family would you like to keep?'}</p>
        <div className={styles.endActions}>
          <Link className={styles.save} href={`/${lang}/share`}>{fa ? 'ثبت یک واژه' : 'Save a family word'}</Link>
          <Link className={styles.read} href={`/${lang}/stories`}>{fa ? 'خواندن قصه‌ها' : 'Read the stories'}</Link>
        </div>
      </> : <>
        <p className={styles.kicker}>{fa ? 'شش دانه، یک خاطره' : 'Six seeds, one memory'}</p>
        <h3 ref={conclusion} tabIndex={-1}>{fa ? 'حالا دانه‌ها رو بکار.' : 'Now plant the seeds.'}</h3>
        <p>{fa ? 'همه‌شون رو پیدا کردی. کنار هم که بکاری‌شون، قصهٔ اولین واژهٔ باغ رو می‌بینی.' : 'You found them all. Plant them together to uncover the story of the garden’s first word.'}</p>
        <button className={styles.save} type="button" onClick={() => setPlanted(true)}>{fa ? 'کاشتن دانه‌ها' : 'Plant the seeds'}</button>
      </>}
    </article>}
    {!fallback && <canvas ref={canvas} tabIndex={0} role="img"
      aria-label={fa ? 'باغ سه‌بعدی دوگی. با جهت‌ها حرکت کن یا روی زمین بزن.' : 'Doogi’s 3D garden. Move with arrows or tap the ground.'}
      className={styles.field} hidden={done}
      onKeyDown={e => { if (e.key.startsWith('Arrow')) { e.preventDefault(); controls.current.add(e.key) } }}
      onKeyUp={e => controls.current.delete(e.key)} onBlur={() => controls.current.clear()}
      onPointerDown={e => {
        const rect = e.currentTarget.getBoundingClientRect()
        const g = Math.min(rect.width / 13, rect.height / 8)
        const nearest = seeds.find(([sx, sz], i) => {
          if (collectedSeeds[i]) return false
          const perspective = 15 / (15 - sz)
          const screenX = rect.left + rect.width / 2 + sx * g * perspective
          const screenY = rect.top + rect.height * .53 + (sz * .56 - .51) * g * perspective
          return Math.hypot(e.clientX - screenX, e.clientY - screenY) < 20
        })
        if (nearest) { target.current = nearest; return }
        const sy = (e.clientY - rect.top - rect.height * .53) / g
        const pz = Math.max(-3.85, Math.min(3.85,sy * 15 / Math.max(2, 8.4 + sy)))
        const px = (e.clientX - rect.left - rect.width / 2) / g * (15 - pz) / 15
        target.current = [Math.max(-4.25, Math.min(4.25, px)), pz]
      }} />}
    {!done && (!fallback ? <div dir="ltr" style={{display:'flex',justifyContent:'center',gap:'.4rem'}}>
      {directions.map(([key,icon,label]) => <button type="button" key={key} aria-label={label}
        style={{minWidth:44,minHeight:44,borderRadius:12,border:'1px solid #67906d',background:'#e7f2d6',color:'#254b37',touchAction:'none',cursor:'pointer'}}
        onPointerDown={e=>{ e.currentTarget.setPointerCapture(e.pointerId); controls.current.add(key) }}
        onLostPointerCapture={()=>controls.current.delete(key)} onPointerUp={()=>controls.current.delete(key)}
        onPointerCancel={()=>controls.current.delete(key)}
        onKeyDown={e=>{if(e.key===' ' || e.key==='Enter'){e.preventDefault();controls.current.add(key)}}}
        onKeyUp={e=>{if(e.key===' ' || e.key==='Enter') controls.current.delete(key)}}
        onBlur={()=>controls.current.delete(key)}>{icon}</button>)}
    </div> : <div style={{display:'flex',flexWrap:'wrap',gap:'.5rem'}}>
      {words.map((word, i) => <button type="button" key={word} ref={i === 0 ? simpleStart : undefined} disabled={!!fallbackSeeds[i]} onClick={()=>{
        const next = [...fallbackSeeds]; next[i] = true; setFallbackSeeds(next)
      }} style={{ padding: '.45rem .8rem', border: '1px solid #67906d', borderRadius: 10, background: fallbackSeeds[i] ? '#e5e9d8' : '#f5efc0', color: '#254b37', cursor: fallbackSeeds[i] ? 'default' : 'pointer' }}>{word}</button>)}
    </div>)}
    {!done && !fallback && <p style={{textAlign:'center',fontSize:'.9rem',minHeight:'1.4em'}}>{fa ? 'روی دانه‌ها بزن یا با دکمه‌های جهت حرکت کن.' : 'Tap the glowing seeds or use the arrow controls.'}</p>}
    <div style={{textAlign:'center'}}><button type="button" onClick={()=>setFallback(true)} hidden={fallback || done} style={{textDecoration:'underline',cursor:'pointer'}}>
      {fa ? 'نسخهٔ ساده' : 'Simple mode'}</button>{!fallback && !done && ' · '}<button type="button" onClick={restart} style={{textDecoration:'underline',cursor:'pointer'}}>
      {fa ? 'از اول' : 'Restart'}</button></div>
  </div>
}
