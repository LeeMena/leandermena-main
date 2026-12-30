import SEO from '@/components/SEO'
import { Link } from 'react-router-dom'
import { useLanguage } from '@/context/LanguageProvider'
import { en, es } from './bookCopy'

export default function Book() {
  const { lang } = useLanguage()
  const c = lang === 'es' ? es : en

  return (
    <>
      <SEO
        title="Book a Discovery Call | Leander Mena"
        description="Schedule a free 30-minute discovery call with Leander Mena, F&B operations consultant. No pitch, no pressure: just your operation and whether I can help."
        path="/book"
      />

      <section className="relative overflow-hidden border-b border-[#2a2a2a]" style={{ minHeight: '420px' }}>
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(/images/contact.jpg)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(10,10,10,0.92) 40%, rgba(10,10,10,0.5) 100%)' }} />
        <div className="container relative z-10" style={{ paddingBlock: 'clamp(4rem,9vw,7rem)' }}>
          <span className="kicker">{c.kicker}</span>
          <h1 className="font-display text-[clamp(2.25rem,5vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-white max-w-[22ch] mb-4">
            {c.title}
          </h1>
          <p className="text-[#b8b8b8] text-base max-w-[52ch] leading-relaxed">
            {c.sub}
          </p>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-surface)' }}>
        <div className="container" style={{ maxWidth: 'var(--content-narrow)' }}>
          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-12)' }}>
            <span className="kicker">{c.expectKicker}</span>
            <h2 className="font-display text-[clamp(1.5rem,3vw,2rem)] font-bold mb-4" style={{ color: 'var(--color-text)' }}>
              {c.expectTitle}
            </h2>
            <p style={{ fontSize: '1rem', color: 'var(--color-text-muted)', lineHeight: 1.75, marginBottom: 'var(--space-6)', maxWidth: '56ch' }}>
              {c.expect1}
            </p>
            <p style={{ fontSize: '1rem', color: 'var(--color-text-muted)', lineHeight: 1.75, marginBottom: 'var(--space-6)', maxWidth: '56ch' }}>
              {c.expect2}
            </p>
          </div>

          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-12)', marginTop: 'var(--space-12)' }}>
            <span className="kicker">{c.whoKicker}</span>
            <h2 className="font-display text-[clamp(1.5rem,3vw,2rem)] font-bold mb-4" style={{ color: 'var(--color-text)' }}>
              {c.whoTitle}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-text)', marginBottom: 'var(--space-2)' }}>
                  {c.who1Title}
                </h3>
                <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', lineHeight: 1.7, maxWidth: '56ch' }}>
                  {c.who1}
                </p>
              </div>
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-text)', marginBottom: 'var(--space-2)' }}>
                  {c.who2Title}
                </h3>
                <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', lineHeight: 1.7, maxWidth: '56ch' }}>
                  {c.who2}
                </p>
              </div>
              <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-text)', marginBottom: 'var(--space-2)' }}>
                  {c.who3Title}
                </h3>
                <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', lineHeight: 1.7, maxWidth: '56ch' }}>
                  {c.who3}
                </p>
              </div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-12)', marginTop: 'var(--space-12)' }}>
            <span className="kicker">{c.beforeKicker}</span>
            <h2 className="font-display text-[clamp(1.5rem,3vw,2rem)] font-bold mb-4" style={{ color: 'var(--color-text)' }}>
              {c.beforeTitle}
            </h2>
            <p style={{ fontSize: '1rem', color: 'var(--color-text-muted)', lineHeight: 1.75, marginBottom: 'var(--space-6)', maxWidth: '56ch' }}>
              {c.before1}
            </p>
            <p style={{ fontSize: '1rem', color: 'var(--color-text-muted)', lineHeight: 1.75, marginBottom: 'var(--space-6)', maxWidth: '56ch' }}>
              {c.before2}
            </p>
          </div>

          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-12)', marginTop: 'var(--space-12)', textAlign: 'center' }}>
            <span className="kicker">{c.scheduleKicker}</span>
            <h2 className="font-display text-[clamp(1.5rem,3vw,2rem)] font-bold mb-4" style={{ color: 'var(--color-text)' }}>
              {c.scheduleTitle}
            </h2>
            <p style={{ fontSize: '1rem', color: 'var(--color-text-muted)', lineHeight: 1.75, marginBottom: 'var(--space-8)', maxWidth: '56ch', marginInline: 'auto' }}>
              {c.schedule}
            </p>
            {/* Direct iframe embed: a <script> tag rendered by React never executes,
                so the Calendly widget.js inline embed stayed blank. */}
            <div style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', background: '#ffffff' }}>
              <iframe
                src="https://calendly.com/leandermena/30min?hide_gdpr_banner=1&primary_color=a88a3c"
                width="100%"
                height="700"
                frameBorder="0"
                loading="lazy"
                title="Book a 30-minute discovery call with Leander Mena"
                style={{ display: 'block', minWidth: '320px' }}
              />
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginTop: 'var(--space-4)' }}>
              {c.calLoading}{' '}
              <a href="https://calendly.com/leandermena/30min" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary)' }}>
                {c.calOpen}
              </a>
              {' '}{c.orEmail} <a href="mailto:info@leandermena.com" style={{ color: 'var(--color-primary)' }}>info@leandermena.com</a>.
            </p>
          </div>
        </div>
      </section>

      <section className="section on-dark" style={{ background: '#0a0905' }}>
        <div className="container" style={{ maxWidth: 'var(--content-narrow)', textAlign: 'center' }}>
          <span className="kicker">{c.laterKicker}</span>
          <h2 className="font-display text-[clamp(1.5rem,3vw,2rem)] font-bold mb-4" style={{ color: '#ffffff' }}>
            {c.laterTitle}
          </h2>
          <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.75, marginBottom: 'var(--space-8)', maxWidth: '56ch', marginInline: 'auto' }}>
            {c.later}
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/blueprint" className="btn btn-primary">{c.laterCta1}</Link>
            <Link to="/insights" className="btn btn-secondary btn-on-dark">{c.laterCta2}</Link>
          </div>
        </div>
      </section>
    </>
  )
}
