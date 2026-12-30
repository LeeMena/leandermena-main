import { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, CheckCircle, FileText } from 'lucide-react'
import BlueprintModal from './BlueprintModal'
import { useLanguage } from '@/context/LanguageProvider'
import { getT } from '@/i18n/copy'

const highlights = ['bp.h1', 'bp.h2', 'bp.h3', 'bp.h4']

export default function BlueprintCTA() {
  const [open, setOpen] = useState(false)
  const t = getT(useLanguage().lang)

  return (
    <>
      <BlueprintModal isOpen={open} onClose={() => setOpen(false)} />

      <section
        style={{
          background: 'var(--color-surface)',
          borderTop: '1px solid var(--color-border)',
          borderBottom: '1px solid var(--color-border)',
          paddingBlock: 'clamp(3rem, 6vw, 5rem)',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 'var(--space-12)',
              alignItems: 'center',
            }}
          >
            {/* Left - copy */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="kicker">{t('bp.kicker')}</span>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)',
                  lineHeight: 1.1,
                  marginBottom: 'var(--space-4)',
                  color: 'var(--color-text)',
                }}
              >
                {t('bp.title')}
              </h2>
              <p
                style={{
                  color: 'var(--color-text-muted)',
                  fontSize: '0.95rem',
                  lineHeight: 1.7,
                  marginBottom: 'var(--space-6)',
                  maxWidth: '46ch',
                }}
              >
                {t('bp.body')}
              </p>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginBottom: 'var(--space-8)' }}>
                {highlights.map((item) => (
                  <li key={item} style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'flex-start', fontSize: '0.88rem', color: 'var(--color-text-muted)' }}>
                    <CheckCircle size={15} style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: '2px' }} />
                    {t(item)}
                  </li>
                ))}
              </ul>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
                <button onClick={() => setOpen(true)} className="btn btn-primary">
                  <Download size={16} /> {t('bp.get')}
                </button>
                <a
                  href="/assets/pre-opening-blueprint-ebook.html?v=2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <FileText size={16} /> {t('bp.preview')}
                </a>
              </div>
            </motion.div>

            {/* Right - ebook mockup */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={{ display: 'flex', justifyContent: 'center' }}
            >
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: '320px',
                }}
              >
                <div style={{ position: 'absolute', inset: 0, transform: 'rotate(3deg) translateY(8px)', background: 'var(--color-surface-offset)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }} />
                <div style={{ position: 'absolute', inset: 0, transform: 'rotate(1.5deg) translateY(4px)', background: 'var(--color-surface-offset-2)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }} />

                <div
                  className="on-dark"
                  style={{
                    position: 'relative',
                    background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1612 100%)',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid rgba(184,160,128,0.3)',
                    padding: 'var(--space-8)',
                    boxShadow: '0 12px 40px rgba(0,0,0,0.25)',
                    aspectRatio: '3/4',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <p style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-primary)', marginBottom: 'var(--space-4)' }}>{t('bp.kicker')}</p>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(1.2rem, 3vw, 1.6rem)',
                        color: '#ffffff',
                        lineHeight: 1.15,
                        marginBottom: 'var(--space-3)',
                      }}
                    >
                      {t('bp.title')}
                    </h3>
                    <div style={{ height: '1px', background: 'linear-gradient(to right, var(--color-primary), transparent)', marginBottom: 'var(--space-4)' }} />
                    <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.6 }}>
                      {t('bp.cover')}
                    </p>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                    <img
                      src="/assets/Profile-Headshot.jpg"
                      alt="Leander Mena"
                      width="40"
                      height="40"
                      style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(184,160,128,0.4)' }}
                    />
                    <div>
                      <p style={{ fontSize: '0.72rem', color: '#ffffff', fontWeight: 600 }}>Leander Mena</p>
                      <p style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.75)' }}>{t('bp.years')}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
