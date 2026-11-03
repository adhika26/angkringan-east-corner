import { AnimatePresence, motion } from 'framer-motion'
import { Menu, MessageCircle, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { site, waLink } from '../data/site'
import { cn } from '../lib/utils'

const links = [
  { to: '/', label: 'Beranda' },
  { to: '/profil', label: 'Profil' },
  { to: '/menu', label: 'Menu' },
  { to: '/kontak', label: 'Kontak' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-ink/10 bg-cream/90 shadow-soft backdrop-blur-xl'
          : 'border-b border-transparent bg-cream/60 backdrop-blur-md',
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <span className="flex size-11 items-center justify-center rounded-2xl bg-ink text-cream shadow-soft">
            <span className="font-display text-lg font-extrabold tracking-tight">
              EC
            </span>
          </span>
          <span className="font-display text-lg font-extrabold leading-none tracking-tight text-ink sm:text-xl">
            Angkringan
            <br />
            <span className="text-brand">East Corner.</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  'rounded-full px-5 py-2.5 text-sm font-semibold transition-colors',
                  isActive
                    ? 'bg-ink text-cream'
                    : 'text-ink-muted hover:bg-ink/5 hover:text-ink',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={waLink('Halo Mas Bro! Saya mau tanya-tanya menu dulu ya.')}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-deep sm:inline-flex"
          >
            <MessageCircle className="size-4" />
            Pesan via WA
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-ink/10 bg-cream text-ink transition hover:bg-ink hover:text-cream md:hidden"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-ink/10 bg-cream md:hidden"
          >
            <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 pb-6 pt-4">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'rounded-2xl px-4 py-3 text-base font-semibold transition',
                      isActive
                        ? 'bg-ink text-cream'
                        : 'bg-cream-deep/60 text-ink hover:bg-cream-deep',
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <a
                href={waLink('Halo Mas Bro! Saya mau tanya-tanya menu dulu ya.')}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-brand px-4 py-3 text-base font-bold text-white"
              >
                <MessageCircle className="size-5" />
                Pesan via WhatsApp
              </a>
              <p className="px-4 pt-3 text-sm text-ink-muted">{site.address}</p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
