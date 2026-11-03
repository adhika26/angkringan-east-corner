import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-4 pt-32 text-center">
      <p className="font-display text-7xl font-extrabold text-brand">404</p>
      <h1 className="mt-4 font-display text-3xl font-extrabold text-ink">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-3 max-w-md text-ink-muted">
        Sepertinya kamu salah belok. Yuk balik ke meja kami.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-bold text-cream transition hover:bg-brand"
      >
        <ArrowLeft className="size-4" />
        Kembali ke beranda
      </Link>
    </section>
  )
}
