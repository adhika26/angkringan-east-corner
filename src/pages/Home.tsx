import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  MapPin,
  Quote,
  Sparkles,
  Star,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import MenuCard from '../components/MenuCard'
import MenuModal from '../components/MenuModal'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { gallery, news, stats } from '../data/content'
import { bestSellers, type MenuItem } from '../data/menu'
import { site, waLink, image } from '../data/site'

const marqueeItems = [
  'Nasi Kucing',
  'Sate Usus',
  'Wedang Jahe',
  'Es Kampul',
  'Sate Taichan',
  'Harga Kaki Lima',
  'Rasa Bintang Lima',
  'Buka Tiap Malam',
]

const heroMain = image('hero-spread.jpg')
const heroSmall = image('hero-interior.jpg')
const storyImage = image('chef.jpg')

export default function Home() {
  const [selected, setSelected] = useState<MenuItem | null>(null)

  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-20 pt-32 text-cream sm:pt-36 lg:pb-28">
        <div className="bg-grid absolute inset-0 opacity-40" aria-hidden />
        <div
          className="absolute -left-40 top-10 size-[32rem] rounded-full bg-brand/25 blur-3xl"
          aria-hidden
        />
        <div
          className="absolute -right-24 bottom-0 size-96 rounded-full bg-amber-glow/15 blur-3xl"
          aria-hidden
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-cream/80 backdrop-blur">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-amber-glow opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-amber-glow" />
                </span>
                Buka malam ini · 16.00 — 01.00
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-6 font-display text-5xl font-extrabold leading-[0.98] tracking-tight text-balance sm:text-6xl lg:text-7xl">
                Nongkrong{' '}
                <span className="italic text-brand">santai</span>,<br />
                perut <span className="text-amber-glow">kenyang</span>.
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/65 sm:text-lg">
                Cita rasa otentik jalanan dengan harga kaki lima, rasa bintang
                lima. Makanan lezat, bergizi, dan bikin betah sampai larut.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  to="/menu"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 text-base font-bold text-white shadow-lift transition hover:-translate-y-0.5 hover:bg-brand-deep"
                >
                  Eksplor Menu
                  <ArrowRight className="size-5 transition group-hover:translate-x-1" />
                </Link>
                <a
                  href={waLink('Halo Mas Bro! Saya mau reservasi tempat malam ini.')}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/20 px-7 py-4 text-base font-bold text-cream transition hover:border-cream/40 hover:bg-cream/5"
                >
                  Reservasi Tempat
                  <ArrowUpRight className="size-5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.32}>
              <div className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-cream/10 pt-7">
                <div>
                  <p className="flex items-center gap-1 font-display text-2xl font-extrabold">
                    4.9 <Star className="size-4 fill-amber-glow text-amber-glow" />
                  </p>
                  <p className="mt-1 text-xs text-cream/50">Rating pelanggan</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-extrabold">40+</p>
                  <p className="mt-1 text-xs text-cream/50">Varian menu</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-extrabold">8+</p>
                  <p className="mt-1 text-xs text-cream/50">Tahun berdiri</p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative">
              <motion.div
                className="relative overflow-hidden rounded-[2.5rem] border-4 border-cream/10 shadow-lift"
                initial={{ rotate: -2 }}
                whileHover={{ rotate: 0, scale: 1.01 }}
                transition={{ duration: 0.4 }}
              >
                <img
                  src={heroMain}
                  alt="Aneka sajian angkringan"
                  className="aspect-[4/5] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 right-6 text-right">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-glow">
                    Signature
                  </p>
                  <p className="mt-1 font-display text-2xl font-extrabold text-cream">
                    Nasi Kucing Teri
                  </p>
                </div>
                <span className="absolute left-6 top-6 rounded-full bg-cream/90 px-3 py-1.5 text-sm font-extrabold text-brand backdrop-blur">
                  Rp 3.000
                </span>
              </motion.div>

              <motion.div
                className="absolute -bottom-8 -left-4 w-40 overflow-hidden rounded-3xl border-4 border-ink shadow-lift sm:-left-8 sm:w-48"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              >
                <img
                  src={heroSmall}
                  alt="Suasana angkringan"
                  className="aspect-square w-full object-cover"
                />
              </motion.div>

              <motion.div
                className="absolute -right-2 top-6 flex items-center gap-3 rounded-2xl bg-cream p-3 pr-5 text-ink shadow-lift sm:-right-6"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-amber-glow/20 text-amber-glow">
                  <Sparkles className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-extrabold">12.000+ porsi</p>
                  <p className="text-xs text-ink-muted">terjual tiap bulan</p>
                </div>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="overflow-hidden border-y border-ink/10 bg-amber-glow py-4">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="flex shrink-0 items-center gap-8 pr-8"
              aria-hidden={copy === 1}
            >
              {marqueeItems.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex items-center gap-8 whitespace-nowrap font-display text-sm font-extrabold uppercase tracking-[0.18em] text-ink"
                >
                  {item}
                  <span className="text-ink/40">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Paling Sering Dipesan"
            title="Favorit yang bikin balik lagi"
            description="Pilihan pelanggan setia kami malam ini. Semua dimasak dadakan, hangat dari atas bara arang."
            action={
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-cream transition hover:bg-brand"
              >
                Lihat semua menu
                <ArrowRight className="size-4" />
              </Link>
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {bestSellers.map((item, index) => (
            <MenuCard
              key={item.id}
              item={item}
              index={index}
              onSelect={setSelected}
            />
          ))}
        </div>
      </section>

      <section className="bg-cream-deep/50 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal className="relative">
            <div className="absolute -left-3 -top-3 size-full rounded-[2.5rem] border-2 border-brand/30" />
            <img
              src={storyImage}
              alt="Mas Bro, pendiri Angkringan East Corner"
              loading="lazy"
              className="relative aspect-[4/5] w-full rounded-[2.5rem] object-cover shadow-soft"
            />
            <div className="absolute -bottom-6 right-4 rounded-2xl bg-ink px-6 py-5 text-cream shadow-lift sm:-right-6">
              <p className="font-display text-3xl font-extrabold text-amber-glow">
                2018
              </p>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cream/50">
                Sejak pertama buka
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading
              eyebrow="Cerita Kami"
              title={
                <>
                  Revolusi <span className="text-brand">kuliner jalanan.</span>
                </>
              }
              description="Berawal dari hobi nongkrong, Mas Bro menyadari satu hal: angkringan butuh upgrade. Resep rahasia keluarga dipadukan dengan standar kebersihan modern ala kafe masa kini."
            />
            <ul className="mt-8 space-y-4">
              {[
                'Bahan segar dipilih setiap pagi, tanpa pengawet.',
                'Dimasak dadakan di depan mata, selagi hangat.',
                'Wi-Fi kencang, colokan aman, dan playlist chill.',
                'Ramah untuk mahasiswa, pekerja kreatif, dan anak motor.',
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-ink-muted">
                  <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="size-3.5"
                      stroke="currentColor"
                      strokeWidth="3"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-8 border-t border-ink/10 pt-7">
              {stats.slice(0, 3).map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl font-extrabold text-ink">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-brand">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-20 text-cream sm:py-24">
        <div
          className="absolute left-1/2 top-0 size-[36rem] -translate-x-1/2 rounded-full bg-brand/20 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <Quote className="mx-auto size-12 text-amber-glow" />
          <blockquote className="mt-8 font-display text-2xl font-bold leading-snug text-balance sm:text-3xl lg:text-4xl">
            Angkringan bukan sekadar tempat mengisi perut, tapi ruang di mana
            kita bisa menertawakan kerasnya hari dan bertukar cerita di bawah
            redupnya lampu jalan.
          </blockquote>
          <div className="mt-8 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-amber-glow" />
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-cream/70">
              Mas Bro · Founder
            </p>
            <span className="h-px w-10 bg-amber-glow" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Info & Update"
            title="Kabar terbaru dari East Corner"
            align="center"
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {news.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-ink/5 bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-lift sm:flex-row">
                <div
                  className={`flex shrink-0 flex-col items-center justify-center px-8 py-6 text-center sm:w-36 ${
                    item.accent === 'amber'
                      ? 'bg-amber-glow/15'
                      : 'bg-brand/10'
                  }`}
                >
                  <span
                    className={`font-display text-5xl font-extrabold ${
                      item.accent === 'amber' ? 'text-amber-glow' : 'text-brand'
                    }`}
                  >
                    {item.day}
                  </span>
                  <span className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-ink-muted">
                    {item.month} '{item.year}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-center p-6 sm:p-7">
                  <span
                    className={`mb-3 inline-flex w-max rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide ${
                      item.accent === 'amber'
                        ? 'bg-amber-glow/20 text-ink'
                        : 'bg-brand/10 text-brand'
                    }`}
                  >
                    {item.tag}
                  </span>
                  <h3 className="font-display text-xl font-extrabold text-ink transition group-hover:text-brand">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {item.excerpt}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-cream-deep/50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Galeri"
              title="Intip keseruan malam kami"
              description={`Potongan momen dari @angkringan.masbro.`}
              align="center"
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {gallery.map((photo, index) => (
              <Reveal
                key={photo.src}
                delay={index * 0.04}
                className={
                  index === 0 || index === 3
                    ? 'col-span-2 row-span-2'
                    : undefined
                }
              >
                <div className="group relative h-full overflow-hidden rounded-[1.75rem] bg-cream-deep">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className={`w-full object-cover transition duration-700 group-hover:scale-105 ${
                      index === 0 || index === 3 ? 'h-72 md:h-full' : 'h-40 md:h-56'
                    }`}
                  />
                  <div className="absolute inset-0 bg-brand/20 opacity-0 transition group-hover:opacity-100" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand py-16 text-white sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 text-center sm:px-6 lg:flex-row lg:justify-between lg:text-left lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-extrabold leading-tight text-balance sm:text-4xl lg:text-5xl">
              Laper? Mampir dulu, Mas Bro.
            </h2>
            <p className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-white/80 lg:justify-start">
              <span className="inline-flex items-center gap-2">
                <MapPin className="size-4" /> {site.addressShort}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="size-4" /> Buka tiap hari mulai 16.00
              </span>
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              to="/menu"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 font-bold text-cream transition hover:-translate-y-0.5 hover:bg-ink-soft"
            >
              Lihat Menu
              <ArrowRight className="size-5" />
            </Link>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-7 py-4 font-bold text-white transition hover:bg-white hover:text-brand"
            >
              Petunjuk Arah
              <MapPin className="size-5" />
            </a>
          </div>
        </div>
      </section>

      <MenuModal item={selected} onClose={() => setSelected(null)} />
    </>
  )
}
