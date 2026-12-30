import { Link } from 'react-router-dom'
import { Download } from 'lucide-react'
import { useLanguage } from '@/context/LanguageProvider'
import { getT } from '@/i18n/copy'

export default function Footer() {
  const year = new Date().getFullYear()
  const t = getT(useLanguage().lang)

  return (
    <footer
      id="site-footer"
      style={{
        background: 'var(--color-surface)',
        borderTop: '1px solid var(--color-border)',
        paddingBlock: 'clamp(var(--space-12), 6vw, var(--space-20))',
        paddingBottom: 'calc(clamp(var(--space-12), 6vw, var(--space-20)) + env(safe-area-inset-bottom))',
      }}
    >
      <div className="container">

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 'var(--space-5)',
            padding: 'clamp(var(--space-6), 4vw, var(--space-8)) clamp(var(--space-6), 4vw, var(--space-10))',
            background: 'var(--color-surface-offset)',
            border: '1px solid oklch(from var(--color-border) l c h / 0.60)',
            marginBottom: 'clamp(var(--space-10), 5vw, var(--space-16))',
          }}
        >
          <div>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.5625rem',
              letterSpacing: '0.20em',
              textTransform: 'uppercase',
              color: 'var(--color-primary-hover)',
              marginBottom: 'var(--space-2)',
            }}>{t('footer.free')}</p>
            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
              fontWeight: 400,
              color: 'var(--color-text)',
              letterSpacing: '-0.01em',
              marginBottom: 'var(--space-1)',
            }}>
              The 90-Day Pre-Opening Blueprint
            </p>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.8125rem',
              color: 'var(--color-text-muted)',
              lineHeight: 1.5,
            }}>
              {t('footer.blurb')}
            </p>
          </div>
          <a
            href="/assets/pre-opening-blueprint-ebook.html?v=2"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ flexShrink: 0, gap: 'var(--space-2)', minHeight: '48px' }}
          >
            <Download size={13} /> {t('footer.download')}
          </a>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(160px, 100%), 1fr))',
            gap: 'clamp(var(--space-8), 4vw, var(--space-12))',
            marginBottom: 'clamp(var(--space-10), 5vw, var(--space-16))',
          }}
        >
          <div>
            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1rem, 2vw, 1.15rem)',
              fontWeight: 400,
              letterSpacing: '-0.01em',
              color: 'var(--color-text)',
              marginBottom: 'var(--space-4)',
            }}>
              Leander Mena
            </p>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.6875rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--color-primary)',
              marginTop: 'calc(-1 * var(--space-3))',
              marginBottom: 'var(--space-1)',
            }}>
              Groundwork Hospitality Advisory
            </p>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.75rem',
              textAlign: 'left',
              color: 'var(--color-text-muted)',
              marginBottom: 'var(--space-4)',
            }}>
              {t('footer.line')} &nbsp;|&nbsp; <em>{t('footer.motto')}</em>
            </p>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.8125rem',
              color: 'var(--color-text-muted)',
              lineHeight: 1.65,
              maxWidth: '28ch',
              textAlign: 'left',
              marginBottom: 'var(--space-4)',
            }}>
              {t('footer.intro')}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              <a
                href="tel:+17865425517"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.8125rem',
                  color: 'var(--color-text-muted)',
                  textDecoration: 'none',
                  transition: 'color 200ms ease',
                }}
              >
                (786) 542-5517
              </a>
              <a
                href="mailto:info@leandermena.com"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.8125rem',
                  color: 'var(--color-text-muted)',
                  textDecoration: 'none',
                  transition: 'color 200ms ease',
                }}
              >
                info@leandermena.com
              </a>
            </div>
          </div>

          {[{
            heading: t('footer.services'),
            links: [
              { label: t('footer.ops'), to: '/services' },
              { label: t('footer.preOpening'), to: '/pre-opening' },
              { label: t('footer.recovery'), to: '/services' },
              { label: t('footer.bookCall'), to: '/book' },
            ],
          }, {
            heading: t('footer.resources'),
            links: [
              { label: t('footer.products'), to: '/products' },
              { label: t('footer.cases'), to: '/case-studies' },
              { label: t('footer.industries'), to: '/industries' },
              { label: t('footer.insights'), to: '/insights' },
              { label: t('footer.about'), to: '/about' },
              { label: t('footer.philosophy'), to: '/philosophy' },
              { label: t('footer.skills'), to: '/skills' },
              { label: t('footer.miami'), to: '/miami-restaurant-consultant' },
            ],
          }].map((col) => (
            <div key={col.heading}>
              <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.5625rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--color-text-faint)',
                marginBottom: 'var(--space-5)',
              }}>{col.heading}</p>
              <nav style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
                {col.links.map((l) => (
                  <Link
                    key={l.label}
                    to={l.to}
                    className="footer-link"
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.8125rem',
                      color: 'var(--color-text-muted)',
                      textDecoration: 'none',
                      transition: 'color 200ms ease',
                      display: 'flex',
                      alignItems: 'center',
                      paddingBlock: '0.25rem',
                      minHeight: '44px',
                      WebkitTapHighlightColor: 'transparent',
                      touchAction: 'manipulation',
                      position: 'relative',
                      zIndex: 1,
                    }}
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
            </div>
          ))}
        </div>

        <div
          style={{
            borderTop: '1px solid oklch(from var(--color-border) l c h / 0.40)',
            paddingTop: 'var(--space-6)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 'var(--space-2)',
          }}
        >
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.625rem',
            letterSpacing: '0.08em',
            color: 'var(--color-text-faint)',
          }}>
            &copy; {year} Leander Mena. {t('footer.rights')}
            <span aria-hidden="true" style={{ margin: '0 0.6em', opacity: 0.5 }}>·</span>
            <Link to="/privacy" className="footer-link" style={{ color: 'inherit', textDecoration: 'none' }}>
              {t('footer.privacy')}
            </Link>
          </p>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.625rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--color-text-faint)',
          }}>
            {t('footer.place')}
          </p>
        </div>
      </div>

      <style>{`
        .footer-link:hover  { color: var(--color-text) !important; }
        .footer-link:active { color: var(--color-primary) !important; opacity: 0.8; }
      `}</style>
    </footer>
  )
}
