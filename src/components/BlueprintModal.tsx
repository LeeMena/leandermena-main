import { useRef, useState } from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { motion } from 'framer-motion'
import { X, Download, CheckCircle, Loader2, ExternalLink } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'

interface BlueprintModalProps {
  isOpen: boolean
  onClose: () => void
}

const WORKER_URL = 'https://blueprint-lead-capture.httpsskytabtechupdate011pagesdev.workers.dev/subscribe'

export default function BlueprintModal({ isOpen, onClose }: BlueprintModalProps) {
  const [form, setForm] = useState({ firstName: '', email: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const returnFocus = useRef<HTMLElement | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')

    try {
      const res = await fetch(WORKER_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.email, first_name: form.firstName }),
        signal: AbortSignal.timeout?.(10000),
      })
      if (!res.ok) throw new Error('Worker error')
      setStatus('success')
      trackEvent('Blueprint Lead', { source: 'modal' })
    } catch {
      setStatus('error')
      setErrorMsg('Something went wrong. Please try again.')
      trackEvent('Blueprint Form Error', { source: 'modal' })
    }
  }

  const handleClose = () => {
    onClose()
    setTimeout(() => {
      setStatus('idle')
      setForm({ firstName: '', email: '' })
      setErrorMsg('')
    }, 300)
  }

  return (
    <DialogPrimitive.Root open={isOpen} onOpenChange={(open) => { if (!open) handleClose() }}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay asChild>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            style={{ position: 'fixed', inset: 0, zIndex: 50, background: 'rgba(10,9,8,0.75)', backdropFilter: 'blur(4px)' }}
          />
          </DialogPrimitive.Overlay>

          <DialogPrimitive.Content
            asChild
            aria-describedby={undefined}
            onOpenAutoFocus={() => { returnFocus.current = document.activeElement as HTMLElement | null }}
            onCloseAutoFocus={(e) => { e.preventDefault(); returnFocus.current?.focus() }}
          >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed', inset: 0, zIndex: 51,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: 'var(--space-4)', pointerEvents: 'none',
            }}
          >
            <div style={{
              pointerEvents: 'auto',
              width: '100%', maxWidth: '480px',
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--space-8)',
              position: 'relative',
              maxHeight: 'calc(100dvh - 2rem)', overflowY: 'auto',
              boxShadow: '0 24px 64px rgba(0,0,0,0.4)',
            }}>

              <button
                onClick={handleClose}
                aria-label="Close modal"
                style={{
                  position: 'absolute', top: 'var(--space-4)', right: 'var(--space-4)',
                  width: '32px', height: '32px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--color-text-muted)', borderRadius: 'var(--radius-sm)',
                  transition: 'color 180ms, background 180ms',
                }}
                onMouseOver={e => (e.currentTarget.style.color = 'var(--color-text)')}
                onMouseOut={e => (e.currentTarget.style.color = 'var(--color-text-muted)')}
              >
                <X size={18} />
              </button>

              {status === 'success' ? (
                <div style={{ textAlign: 'center', padding: 'var(--space-4) 0' }}>
                  <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--space-4)', color: 'var(--color-primary)' }}>
                    <CheckCircle size={48} strokeWidth={1.5} />
                  </div>
                  <DialogPrimitive.Title asChild><h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--color-text)', marginBottom: 'var(--space-2)' }}>
                    You're in!
                  </h2></DialogPrimitive.Title>
                  <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)', lineHeight: 1.65, marginBottom: 'var(--space-6)' }}>
                    Access your blueprint below. Open it in Chrome and press{' '}
                    <strong style={{ color: 'var(--color-text)' }}>Ctrl+P, then Save as PDF</strong>{' '}
                    to keep a copy.
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginBottom: 'var(--space-6)' }}>
                    <a
                      href="/assets/pre-opening-blueprint-ebook.html?v=2"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                      style={{ justifyContent: 'center', gap: 'var(--space-2)' }}
                    >
                      <ExternalLink size={16} /> Open Blueprint Ebook
                    </a>
                    <a
                      href="/assets/90-day-pre-opening-blueprint.pdf?v=2"
                      download
                      className="btn btn-secondary"
                      style={{ justifyContent: 'center', gap: 'var(--space-2)' }}
                    >
                      <Download size={16} /> Download PDF Version
                    </a>
                  </div>

                  <button onClick={handleClose} style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                    Close
                  </button>
                </div>
              ) : (
                <>
                  <div style={{ marginBottom: 'var(--space-6)' }}>
                    <span className="kicker" style={{ marginBottom: 'var(--space-2)' }}>Free Resource</span>
                    <DialogPrimitive.Title asChild><h2
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(1.25rem, 3vw, 1.6rem)',
                        color: 'var(--color-text)',
                        lineHeight: 1.2,
                        marginBottom: 'var(--space-2)',
                      }}
                    >
                      90-Day Pre-Opening Blueprint
                    </h2></DialogPrimitive.Title>
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                      The exact framework I use to open restaurants and hotels on time and on budget. Free download.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                    {[{ id: 'firstName', label: 'First Name', type: 'text', placeholder: 'Leander' },
                      { id: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com' },
                    ].map(({ id, label, type, placeholder }) => (
                      <div key={id} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
                        <label htmlFor={id} style={{ fontSize: '0.78rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>
                          {label}
                        </label>
                        <input
                          id={id} name={id} type={type} required placeholder={placeholder}
                          value={form[id as keyof typeof form]}
                          onChange={handleChange}
                          style={{
                            padding: 'var(--space-3) var(--space-4)',
                            background: 'var(--color-bg)',
                            border: '1px solid var(--color-border)',
                            borderRadius: 'var(--radius-md)',
                            color: 'var(--color-text)',
                            fontSize: '1rem',
                            outline: 'none',
                            transition: 'border-color 180ms',
                          }}
                          onFocus={e => (e.target.style.borderColor = 'var(--color-primary)')}
                          onBlur={e => (e.target.style.borderColor = 'var(--color-border)')}
                        />
                      </div>
                    ))}

                    {errorMsg && (
                      <p role="alert" style={{ fontSize: '0.82rem', color: 'var(--color-error)' }}>{errorMsg}</p>
                    )}
                    {status === 'error' && (
                      <a href="/assets/90-day-pre-opening-blueprint.pdf?v=2" download style={{ fontSize: '0.82rem', color: 'var(--color-primary)' }}>
                        Download the PDF directly
                      </a>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="btn btn-primary"
                      style={{ width: '100%', justifyContent: 'center', gap: 'var(--space-2)', marginTop: 'var(--space-2)' }}
                    >
                      {status === 'loading' ? (
                        <><Loader2 size={16} className="animate-spin" /> Sending...</>
                      ) : (
                        <><Download size={16} /> Get the Free Blueprint</>
                      )}
                    </button>

                    <p style={{ fontSize: '0.72rem', color: 'var(--color-text-faint)', textAlign: 'center', lineHeight: 1.5 }}>
                      No spam. Unsubscribe anytime.
                    </p>
                  </form>
                </>
              )}
            </div>
          </motion.div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
