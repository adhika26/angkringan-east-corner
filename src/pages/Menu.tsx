import { MessageCircle, UtensilsCrossed } from 'lucide-react'
import { useMemo, useState } from 'react'
import MenuCard from '../components/MenuCard'
import MenuModal from '../components/MenuModal'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import {
  categories,
  menu,
  type CategoryFilter,
  type MenuItem,
} from '../data/menu'
import { waLink } from '../data/site'
import { cn } from '../lib/utils'

export default function Menu() {
  const [filter, setFilter] = useState<CategoryFilter>('semua')
  const [selected, setSelected] = useState<MenuItem | null>(null)

  const items = useMemo(
    () =>
      filter === 'semua'
        ? menu
        : menu.filter((item) => item.category === filter),
    [filter],
  )

  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-16 pt-32 text-cream sm:pt-36">
        <div className="bg-grid absolute inset-0 opacity-40" aria-hidden />
        <div
          className="absolute -left-24 top-0 size-96 rounded-full bg-brand/25 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-cream/80">
              <UtensilsCrossed className="size-4 text-amber-glow" />
              Pilihan terbaik
            </span>
            <h1 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Katalog <span className="italic text-brand">menu</span>.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-cream/65 sm:text-lg">
              Ketuk menu favoritmu untuk melihat detail, foto asli, dan langsung
              pesan lewat WhatsApp.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Jelajahi rasa"
            title="Mau makan apa malam ini?"
            description={`${menu.length} pilihan menu, dari nasi kucing sampai wedang rempah. Semua di bawah Rp 10.000.`}
          />
        </Reveal>

        <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => {
            const count =
              category.id === 'semua'
                ? menu.length
                : menu.filter((item) => item.category === category.id).length
            const isActive = filter === category.id

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setFilter(category.id)}
                className={cn(
                  'inline-flex shrink-0 items-center gap-2 rounded-full border px-5 py-3 text-sm font-bold transition',
                  isActive
                    ? 'border-ink bg-ink text-cream shadow-soft'
                    : 'border-ink/10 bg-white text-ink-muted hover:border-ink/25 hover:text-ink',
                )}
              >
                <span>{category.emoji}</span>
                {category.label}
                <span
                  className={cn(
                    'rounded-full px-2 py-0.5 text-[11px] font-extrabold',
                    isActive ? 'bg-cream/15 text-cream' : 'bg-cream-deep text-ink',
                  )}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        <div
          key={filter}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {items.map((item, index) => (
            <MenuCard
              key={item.id}
              item={item}
              index={index}
              onSelect={setSelected}
            />
          ))}
        </div>

        {items.length === 0 ? (
          <p className="mt-12 text-center text-ink-muted">
            Belum ada menu di kategori ini.
          </p>
        ) : null}

        <Reveal className="mt-16">
          <div className="flex flex-col items-center justify-between gap-6 rounded-[2.5rem] border border-ink/5 bg-white p-8 shadow-soft sm:flex-row sm:p-10">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
                Pesan banyak untuk acara?
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
                Kami siap bantu paket porsi besar untuk rapat, arisan, atau
                nongkrong komunitas. Hubungi Mas Bro untuk harga khusus.
              </p>
            </div>
            <a
              href={waLink(
                'Halo Mas Bro! Saya mau pesan dalam jumlah banyak untuk acara. Bisa minta info paketnya?',
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand px-7 py-4 font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-deep"
            >
              <MessageCircle className="size-5" />
              Tanya Paket
            </a>
          </div>
        </Reveal>
      </section>

      <MenuModal item={selected} onClose={() => setSelected(null)} />
    </>
  )
}
