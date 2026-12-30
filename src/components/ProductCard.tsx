import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart, Star, Check, Download, ExternalLink } from 'lucide-react'
import { motion } from 'framer-motion'
import type { Product } from '@/data/products'
import { useLanguage } from '@/context/LanguageProvider'
import { getT } from '@/i18n/copy'

interface ProductCardProps {
  product: Product
  index?: number
  detailed?: boolean
}

// Discount pill: dark glass with gold type so it reads over cover art.
const saveBadge: CSSProperties = {
  fontSize: '0.6rem', letterSpacing: '0.12em', textTransform: 'uppercase',
  background: 'rgba(10,10,10,0.78)', color: 'oklch(0.82 0.115 92)',
  border: '1px solid oklch(0.82 0.115 92)',
  padding: '2px 10px', borderRadius: 'var(--radius-full)', fontWeight: 600,
}

export default function ProductCard({ product, index = 0, detailed = false }: ProductCardProps) {
  const t = getT(useLanguage().lang)
  const badge = t(product.badge === 'Bundle' ? 'ui.bundle' : 'ui.available')
  // Only render social proof that actually exists; never fake ratings.
  const hasRealRating =
    typeof product.rating === 'number' && typeof product.reviewCount === 'number'

  // A product is buyable only if it is marked available AND has a live link.
  // Anything else renders an honest waitlist state.
  const isAvailable = product.status === 'available' && Boolean(product.checkoutUrl)

  // Cover art when the product has an image; falls back to the icon tile if it fails to load.
  const [artFailed, setArtFailed] = useState(false)
  const showArt = Boolean(product.image) && !artFailed

  if (detailed) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.08 }}
        style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Image / cover area */}
        <div
          className={showArt ? 'product-cover product-cover--art' : 'product-cover'}
          style={{
            background: 'linear-gradient(135deg, #0f0e0c 0%, #1c1a16 100%)',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {showArt ? (
            <img
              src={product.image}
              alt={`${product.title} cover`}
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
              onError={() => setArtFailed(true)}
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <div
              style={{
                width: '64px', height: '64px',
                borderRadius: '50%',
                background: 'rgba(184,160,128,0.12)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <Download size={24} style={{ color: 'var(--color-primary)', opacity: 0.7 }} />
            </div>
          )}
          {/* On artwork, badges sit bottom right: the firm name is printed along the top. */}
          <div style={{
            position: 'absolute',
            ...(showArt
              ? { bottom: 'var(--space-3)', right: 'var(--space-3)', flexDirection: 'column', alignItems: 'flex-end' }
              : { top: 'var(--space-3)', left: 'var(--space-3)', right: 'var(--space-3)', justifyContent: 'space-between' }),
            display: 'flex', gap: 'var(--space-2)',
          }}>
            <span style={{
              fontSize: '0.6rem', letterSpacing: '0.15em', textTransform: 'uppercase',
              background: isAvailable ? 'var(--color-primary-fill)' : 'rgba(255,255,255,0.10)',
              color: isAvailable ? '#080807' : 'var(--color-text-muted)',
              border: isAvailable ? 'none' : '1px solid var(--color-border)',
              padding: '3px 10px', borderRadius: 'var(--radius-full)',
              fontWeight: 600,
            }}>{isAvailable ? badge : 'In Development'}</span>
            {isAvailable && product.originalPrice && (
              <span style={saveBadge}>{t('ui.save')} ${product.originalPrice - product.price}</span>
            )}
          </div>
        </div>

        <div style={{ padding: 'var(--space-6)', flex: 1, display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--color-primary)', marginBottom: 'var(--space-2)', display: 'block' }}>
            {t(`ui.cat.${product.category}`)}
          </span>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--color-text)', marginBottom: 'var(--space-1)' }}>{product.title}</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: 'var(--space-4)', textAlign: 'left' }}>{product.subtitle}</p>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: 1.65, marginBottom: 'var(--space-5)', textAlign: 'left' }}>{product.description}</p>

          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', marginBottom: 'var(--space-5)' }}>
            {product.features.slice(0, 4).map((f) => (
              <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-2)', fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                <Check size={13} style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: '2px' }} />
                {f}
              </li>
            ))}
          </ul>

          {hasRealRating && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-5)' }}>
              <div style={{ display: 'flex', gap: '2px' }}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={12} style={{ color: 'var(--color-primary)', fill: i < Math.floor(product.rating as number) ? 'var(--color-primary)' : 'transparent' }} />
                ))}
              </div>
              <span style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>
          )}

          <div style={{ marginTop: 'auto', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: isAvailable ? 'var(--color-primary)' : 'var(--color-text-muted)' }}>
                {isAvailable ? `$${product.price}` : `$${product.price} at launch`}
              </span>
              {isAvailable && product.originalPrice && (
                <span style={{ fontSize: '0.82rem', color: 'var(--color-text-faint)', textDecoration: 'line-through', marginLeft: 'var(--space-2)' }}>${product.originalPrice}</span>
              )}
              {!isAvailable && product.expected && (
                <span style={{ display: 'block', fontSize: '0.72rem', color: 'var(--color-text-faint)', marginTop: '2px' }}>Expected: {product.expected}</span>
              )}
              {isAvailable && (
                <span style={{ display: 'block', fontSize: '0.68rem', color: 'var(--color-text-faint)', marginTop: '2px' }}>{t('ui.checkout')}</span>
              )}
            </div>
            {isAvailable ? (
              <a
                href={product.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                aria-label={`Buy ${product.title} for $${product.price}`}
                style={{ fontSize: '0.78rem', gap: 'var(--space-2)', padding: '0.55rem 1rem', minHeight: '44px', display: 'inline-flex', alignItems: 'center' }}
              >
                <ShoppingCart size={14} /> {t('ui.buyNow')} <ExternalLink size={12} />
              </a>
            ) : (
              <Link
                to={`/contact?interest=${product.id}`}
                className="btn btn-secondary"
                aria-label={`Join the waitlist for ${product.title}`}
                style={{ fontSize: '0.78rem', gap: 'var(--space-2)', padding: '0.55rem 1rem', minHeight: '44px', display: 'inline-flex', alignItems: 'center' }}
              >
                Join the Waitlist
              </Link>
            )}
          </div>
        </div>
      </motion.div>
    )
  }

  // Compact card (used on homepage + shop)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
      }}
    >
      <div
        className={showArt ? 'product-cover product-cover--art' : 'product-cover'}
        style={{
          background: 'linear-gradient(135deg, #0f0e0c 0%, #1c1a16 100%)',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {showArt ? (
          <img
            src={product.image}
            alt={`${product.title} cover`}
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            onError={() => setArtFailed(true)}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <div
            style={{
              width: '52px', height: '52px',
              borderRadius: '50%',
              background: 'rgba(184,160,128,0.10)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <Download size={20} style={{ color: 'var(--color-primary)', opacity: 0.7 }} />
          </div>
        )}
        <span style={{
          position: 'absolute',
          ...(showArt ? { bottom: 'var(--space-3)', right: 'var(--space-3)' } : { top: 'var(--space-3)', left: 'var(--space-3)' }),
          fontSize: '0.58rem', letterSpacing: '0.15em', textTransform: 'uppercase',
          background: isAvailable ? 'var(--color-primary-fill)' : 'rgba(255,255,255,0.10)',
          color: isAvailable ? '#080807' : 'var(--color-text-muted)',
          border: isAvailable ? 'none' : '1px solid var(--color-border)',
          padding: '2px 8px', borderRadius: 'var(--radius-full)', fontWeight: 600,
        }}>{isAvailable ? badge : 'In Development'}</span>
      </div>

      <div style={{ padding: 'var(--space-5)' }}>
        <span style={{ fontSize: '0.62rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--color-primary)', marginBottom: 'var(--space-1)', display: 'block' }}>
          {t(`ui.cat.${product.category}`)}
        </span>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: 'var(--color-text)', marginBottom: 'var(--space-1)' }}>{product.title}</h3>
        <p style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginBottom: 'var(--space-3)' }}>{product.subtitle}</p>

        {hasRealRating && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', marginBottom: 'var(--space-4)' }}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={11} style={{ color: 'var(--color-primary)', fill: i < Math.floor(product.rating as number) ? 'var(--color-primary)' : 'transparent' }} />
            ))}
            <span style={{ fontSize: '0.68rem', color: 'var(--color-text-muted)', marginLeft: 'var(--space-1)' }}>{product.rating}</span>
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 'var(--space-3)', borderTop: '1px solid var(--color-border)' }}>
          <div>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: isAvailable ? 'var(--color-primary)' : 'var(--color-text-muted)' }}>${product.price}</span>
            {isAvailable && product.originalPrice && (
              <span style={{ fontSize: '0.75rem', color: 'var(--color-text-faint)', textDecoration: 'line-through', marginLeft: 'var(--space-1)' }}>${product.originalPrice}</span>
            )}
          </div>
          {isAvailable ? (
            <a
              href={product.checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Buy ${product.title} for $${product.price}`}
              style={{ color: 'var(--color-primary)', display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', fontWeight: 600, minWidth: '44px', minHeight: '44px', justifyContent: 'center' }}
            >
              {t('ui.buy')} <ShoppingCart size={15} />
            </a>
          ) : (
            <Link
              to={`/contact?interest=${product.id}`}
              aria-label={`Join the waitlist for ${product.title}`}
              style={{ color: 'var(--color-text-muted)', display: 'inline-flex', alignItems: 'center', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', minHeight: '44px', justifyContent: 'center' }}
            >
              Waitlist
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  )
}
