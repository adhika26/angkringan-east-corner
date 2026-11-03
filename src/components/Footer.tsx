import { Camera, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { site, waLink } from '../data/site'

const navigation = [
  { to: '/', label: 'Beranda' },
  { to: '/profil', label: 'Profil' },
  { to: '/menu', label: 'Katalog Menu' },
  { to: '/kontak', label: 'Kontak' },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      <div className="bg-grid absolute inset-0 opacity-60" aria-hidden />
      <div
        className="absolute -right-32 -top-32 size-96 rounded-full bg-brand/20 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-brand text-white">
                <span className="font-display text-xl font-extrabold">EC</span>
              </span>
              <span className="font-display text-2xl font-extrabold">
                Angkringan East Corner.
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/60">
              {site.description} Tempat di mana kita bisa menertawakan kerasnya
              hari sambil berbagi cerita di bawah lampu jalan.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={waLink('Halo Mas Bro! Saya mau pesan.')}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="flex size-11 items-center justify-center rounded-full border border-cream/15 text-cream/70 transition hover:border-brand hover:bg-brand hover:text-white"
              >
                <MessageCircle className="size-5" />
              </a>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex size-11 items-center justify-center rounded-full border border-cream/15 text-cream/70 transition hover:border-brand hover:bg-brand hover:text-white"
              >
                <Camera className="size-5" />
              </a>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Lokasi"
                className="flex size-11 items-center justify-center rounded-full border border-cream/15 text-cream/70 transition hover:border-brand hover:bg-brand hover:text-white"
              >
                <MapPin className="size-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-cream/40">
              Navigasi
            </h3>
            <ul className="mt-5 space-y-3">
              {navigation.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm font-medium text-cream/70 transition hover:text-brand"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-cream/40">
              Kunjungi
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-cream/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand" />
                <span>{site.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-brand" />
                <a
                  href={`tel:${site.phone}`}
                  className="transition hover:text-brand"
                >
                  {site.phoneDisplay}
                </a>
              </li>
            </ul>
            <div className="mt-6 space-y-1 text-sm text-cream/70">
              {site.hours.map((slot) => (
                <div key={slot.days} className="flex justify-between gap-4">
                  <span>{slot.days}</span>
                  <span className="font-semibold text-cream">{slot.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-cream/10 pt-6 text-xs text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Angkringan East Corner.</p>
          <p>Coded with ❤️ and ☕ — dibuat ulang dengan React.</p>
        </div>
      </div>
    </footer>
  )
}
