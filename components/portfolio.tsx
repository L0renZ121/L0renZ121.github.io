'use client'

import { useEffect, useState } from 'react'
import './portfolio.css'
import './premium.css'
import { usePremiumEffects } from './premium'
import { useFestiveEffects } from './festive'

type Profile = {
  name: string
  role: string
  location: string
  intro: string
  email: string
  gmail?: string
  website: string
  github: string
  linkedin: string
  youtube: string
  resume: string
  frontendSkills: string[]
  productSkills: string[]
  supportingSkills: string[]
  securityInterests: string[]
  aboutLead: string
  aboutDetail: string
  availability: string
}

type Project = {
  title: string
  description: string
  category: 'Frontend' | 'AI / ML'
  repository: string
  visual: 'rescue' | 'minds' | 'signal'
}

type Experience = { title: string; period: string }
type Certification = { title: string; url?: string }
type PortfolioProps = {
  profile: Profile
  projects: Project[]
  experience: Experience[]
  certifications: Certification[]
}

const navigation = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Contact', '#contact'],
]

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '→'}</span>
}

function Portfolio({ profile, projects, experience, certifications }: PortfolioProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [loadingPhase, setLoadingPhase] = useState<'waiting' | 'loading' | 'leaving' | 'done'>('waiting')

  usePremiumEffects()
  useFestiveEffects()

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const visibleDuration = reducedMotion ? 280 : 2200
    const totalDuration = reducedMotion ? 400 : 2660
    setLoadingPhase('loading')
    const leaveTimer = window.setTimeout(() => setLoadingPhase('leaving'), visibleDuration)
    const finishTimer = window.setTimeout(() => setLoadingPhase('done'), totalDuration)

    return () => {
      window.clearTimeout(leaveTimer)
      window.clearTimeout(finishTimer)
    }
  }, [])

  useEffect(() => {
    const shell = document.querySelector<HTMLElement>('.site-shell')
    const heroArt = shell?.querySelector<HTMLElement>('.hero-art')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!shell || reduceMotion.matches) return

    shell.classList.add('motion-ready')
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        revealObserver.unobserve(entry.target)
      })
    }, { threshold: 0.14, rootMargin: '0px 0px -32px 0px' })

    shell.querySelectorAll<HTMLElement>('[data-reveal]').forEach((section) => revealObserver.observe(section))

    let frame = 0
    const updateScrollParallax = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (!heroArt) return
        const bounds = heroArt.getBoundingClientRect()
        const distanceFromCenter = (bounds.top + bounds.height / 2 - window.innerHeight / 2) / window.innerHeight
        const strength = window.innerWidth <= 680 ? 6 : 14
        const shift = Math.max(-strength, Math.min(strength, -distanceFromCenter * strength))
        heroArt.style.setProperty('--scroll-shift', `${shift}px`)
        heroArt.style.setProperty('--grid-scroll-shift', `${-shift * 0.55}px`)
      })
    }

    const updatePointerParallax = (event: PointerEvent) => {
      if (!heroArt || event.pointerType === 'touch') return
      const bounds = heroArt.getBoundingClientRect()
      const x = (event.clientX - bounds.left) / bounds.width - 0.5
      const y = (event.clientY - bounds.top) / bounds.height - 0.5
      heroArt.style.setProperty('--pointer-x', `${x * 9}px`)
      heroArt.style.setProperty('--pointer-y', `${y * 9}px`)
      heroArt.style.setProperty('--pointer-tilt', `${x * 1.5}deg`)
      heroArt.style.setProperty('--grid-pointer-x', `${-x * 12}px`)
      heroArt.style.setProperty('--grid-pointer-y', `${-y * 12}px`)
    }

    const resetPointerParallax = () => {
      heroArt?.style.setProperty('--pointer-x', '0px')
      heroArt?.style.setProperty('--pointer-y', '0px')
      heroArt?.style.setProperty('--pointer-tilt', '0deg')
      heroArt?.style.setProperty('--grid-pointer-x', '0px')
      heroArt?.style.setProperty('--grid-pointer-y', '0px')
    }

    window.addEventListener('scroll', updateScrollParallax, { passive: true })
    window.addEventListener('resize', updateScrollParallax)
    heroArt?.addEventListener('pointermove', updatePointerParallax)
    heroArt?.addEventListener('pointerleave', resetPointerParallax)
    updateScrollParallax()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateScrollParallax)
      window.removeEventListener('resize', updateScrollParallax)
      heroArt?.removeEventListener('pointermove', updatePointerParallax)
      heroArt?.removeEventListener('pointerleave', resetPointerParallax)
      revealObserver.disconnect()
      shell.classList.remove('motion-ready')
    }
  }, [])

  return (
    <div className="site-shell" data-theme={theme}>
      {loadingPhase !== 'done' && (
        <div className={`loading-screen${loadingPhase === 'loading' ? ' is-loading' : ''}${loadingPhase === 'leaving' ? ' is-leaving' : ''}`} role="status" aria-label="Loading Abhi Khatiwada's portfolio">
          <div className="loading-frame">
            <div className="loading-topline">
              <span className="loading-mark">A<span>.</span></span>
              <span className="loading-identity">ABHI KHATIWADA<br />FRONTEND ENGINEER &amp; DESIGNER</span>
            </div>
            <div className="loading-copy">
              <p>Portfolio</p>
              <h2>Abhi<br />Khatiwada</h2>
            </div>
            <div className="loading-progress" aria-hidden="true"><span /></div>
            <div className="loading-caption"><span>Preparing the portfolio</span><span>—</span></div>
          </div>
        </div>
      )}
      <header className="site-header" aria-hidden={loadingPhase !== 'done'} inert={loadingPhase !== 'done'}>
        <a className="wordmark" href="#top" aria-label={`${profile.name}, home`}>
          <span className="wordmark-mark">A<span>.</span></span>
          <span className="wordmark-name">Abhi Khatiwada</span>
        </a>
        <nav id="mobile-navigation" className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="theme-toggle" type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
            <span aria-hidden="true">{theme === 'dark' ? '☼' : '◐'}</span>
            <span className="toggle-label">{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>
            <span>{menuOpen ? 'Close' : 'Menu'}</span><span aria-hidden="true">{menuOpen ? '−' : '+'}</span>
          </button>
        </div>
      </header>
      <div className="page-content" aria-hidden={loadingPhase !== 'done'} inert={loadingPhase !== 'done'}>
        <main id="top">
          <section className="hero section-wrap" aria-labelledby="hero-title">
            <div className="hero-copy">
              <div className="eyebrow"><span className="status-dot" /> {profile.role} <span className="eyebrow-separator">/</span> {profile.location}</div>
              <h1 id="hero-title">Designing interfaces that make the web feel <span>clear.</span></h1>
              <p className="hero-description">{profile.intro}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">Explore projects <Arrow /></a>
                <a className="button button-quiet" href={profile.resume} download>Download CV <Arrow diagonal /></a>
              </div>
              <div className="hero-note"><span>{profile.email}</span><span className="note-line" /><span>{profile.role}</span></div>
            </div>
            <div className="hero-art" aria-label="A preview of a thoughtfully composed responsive interface" role="img">
              <div className="art-grid" />
              <div className="art-window">
                <div className="window-bar"><span /><span /><span /><small>clear / by design</small></div>
                <div className="window-content">
                  <div className="window-kicker">A small system, thoughtfully made</div>
                  <div className="window-heading">Room to<br /><em>think.</em></div>
                  <div className="window-rule" />
                  <div className="window-bottom"><span>Type, space<br />and intention.</span><span className="window-button">Explore <Arrow /></span></div>
                </div>
                <div className="art-index">INTERFACE STUDY <span>01 — 03</span></div>
              </div>
              <div className="art-caption"><span>Clarity is a feature.</span><span>FIG. 01</span></div>
            </div>
          </section>

          <div className="ticker" aria-hidden="true">
            <div className="ticker-track">
              <div className="ticker-group"><span>FRONTEND ENGINEERING</span><i>*</i><span>VISUAL SYSTEMS</span><i>*</i><span>INTERACTION DESIGN</span><i>*</i><span>ACCESSIBLE BY DEFAULT</span><i>*</i></div>
              <div className="ticker-group" aria-hidden="true"><span>FRONTEND ENGINEERING</span><i>*</i><span>VISUAL SYSTEMS</span><i>*</i><span>INTERACTION DESIGN</span><i>*</i><span>ACCESSIBLE BY DEFAULT</span><i>*</i></div>
            </div>
          </div>

          <section id="about" aria-labelledby="section-title-01" className="section-wrap content-section about-section" data-reveal>
            <SectionHeading index="01" label="A little about me" title="Good interfaces make complex things feel simple." />
            <div className="about-copy"><p className="lead-copy">{profile.aboutLead}</p><p>{profile.aboutDetail}</p><a className="text-link" href={profile.website} target="_blank" rel="noreferrer">More about my work <Arrow diagonal /></a></div>
          </section>

          <section id="skills" aria-labelledby="section-title-02" className="section-wrap content-section skills-section" data-reveal>
            <SectionHeading index="02" label="What I work with" title="A toolkit for making the web work better." />
            <div className="skills-groups">
              <SkillGroup number="01" title="Frontend & craft" skills={profile.frontendSkills} featured />
              <SkillGroup number="02" title="Product thinking" skills={profile.productSkills} />
              <SkillGroup number="03" title="Beyond the interface" skills={profile.supportingSkills} />
              <SkillGroup number="04" title="Security interests" skills={profile.securityInterests} />
            </div>
          </section>

          <section id="projects" aria-labelledby="section-title-03" className="section-wrap content-section projects-section" data-reveal>
            <SectionHeading index="03" label="Selected work" title="Things I&apos;ve helped bring to life." />
            <ProjectGallery projects={projects} />
          </section>

          <section id="experience" aria-labelledby="section-title-04" className="section-wrap content-section experience-section" data-reveal>
            <SectionHeading index="04" label="Experience" title="A timeline of making and learning." />
            <div className="timeline" role="list">
              {experience.map((item, index) => <article className="timeline-item" role="listitem" key={`${item.title}-${item.period}`}><span className="timeline-dot" aria-hidden="true"/><span className="timeline-number">0{index + 1}</span><h3>{item.title}</h3><span className="timeline-period">{item.period}</span></article>)}
            </div>
          </section>

          <section className="section-wrap content-section certifications-section" aria-labelledby="certifications-heading" data-reveal>
            <SectionHeading index="05" label="Learning & credentials" title="Curiosity, made practical." id="certifications-heading" />
            <ul className="credential-list">{certifications.map((item, index) => <li key={item.title}><span className="credential-index">0{index + 1}</span>{item.url ? <a className="credential-link" href={item.url}><span>{item.title}</span><span className="credential-mark" aria-hidden="true">↗</span></a> : <span>{item.title}</span>}</li>)}</ul>
          </section>

          <section id="contact" className="contact-section" data-reveal>
            <div className="section-wrap contact-inner"><div><div className="eyebrow"><span className="status-dot" /> {profile.availability}</div><h2>Have a good idea?<br /><span>Let&apos;s make it clear.</span></h2></div><a className="contact-cta" href={`mailto:${profile.gmail ?? profile.email}`}><span>Start a conversation</span><Arrow diagonal /></a></div>
          </section>
        </main>
        <footer className="site-footer section-wrap"><a className="footer-name" href="#top">Abhi Khatiwada<span>.</span></a><div className="footer-links"><a href={profile.github} target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a><a href={profile.youtube} target="_blank" rel="noreferrer">YouTube <Arrow diagonal /></a><a href={`mailto:${profile.email}`}>Email <Arrow diagonal /></a>{profile.gmail && <a href={`mailto:${profile.gmail}`}>Gmail <Arrow diagonal /></a>}</div><span className="copyright">© {new Date().getFullYear()}</span></footer>
      </div>
    </div>
  )
}

function SectionHeading({ index, label, title, id }: { index: string; label: string; title: string; id?: string }) {
  return <div className="section-heading"><div className="section-label font-mono"><span>{index}</span>{label}</div><h2 id={id ?? `section-title-${index}`}>{title}</h2></div>
}

function SkillGroup({ number, title, skills, featured = false }: { number: string; title: string; skills: string[]; featured?: boolean }) {
  return <div className={`skill-group${featured ? ' skill-group-featured' : ''}`}><div className="skill-heading"><span>{number}</span><h3>{title}</h3></div><ul>{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></div>
}

function ProjectGallery({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<'All' | 'Frontend' | 'AI / ML'>('All')
  const filters: Array<'All' | 'Frontend' | 'AI / ML'> = ['All', 'Frontend', 'AI / ML']
  const visibleProjects = projects.filter((project) => filter === 'All' || project.category === filter)

  return <>
    <div className="project-toolbar"><p>Selected projects across interface design and applied AI.</p><div className="project-filters" role="group" aria-label="Filter projects">{filters.map((item) => <button key={item} type="button" className={filter === item ? 'filter-button is-active' : 'filter-button'} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div></div>
    <div className="project-grid">{visibleProjects.map((project, index) => <article className="project-card" key={project.title}>
      <div className={`project-visual visual-${project.visual}`} aria-hidden="true">
        {project.visual === 'rescue' && <><div className="map-lines"/><div className="map-point point-one"/><div className="map-point point-two"/><div className="map-point point-three"/><div className="map-card"><span>HELP REQUEST</span><strong>Nearby assistance</strong><small>Response network · live</small></div><div className="map-radar">+</div></>}
        {project.visual === 'minds' && <><div className="chat-label">A gentler space to talk</div><div className="chat-bubble bubble-one">I&apos;ve been feeling overwhelmed.</div><div className="chat-bubble bubble-two">I&apos;m here with you. Want to share what&apos;s been weighing on you?</div><div className="chat-input">Write a message <span>↑</span></div></>}
        {project.visual === 'signal' && <><div className="signal-top"><span>MESSAGE ANALYSIS</span><span>● SCAN COMPLETE</span></div><div className="signal-message">Your account is at risk. Verify your details now.</div><div className="signal-result"><span>CLASSIFICATION</span><strong>Potential scam</strong><i>HIGH SIGNAL</i></div><div className="signal-meter"><span /></div></>}
      </div>
      <div className="project-meta"><span>{project.category}</span><span>0{index + 1} / 03</span></div>
      <h3>{project.title}</h3><p>{project.description}</p><a className="project-link" href={project.repository} target="_blank" rel="noreferrer">View repository <Arrow diagonal /></a>
    </article>)}</div>
  </>
}

export { Portfolio }
