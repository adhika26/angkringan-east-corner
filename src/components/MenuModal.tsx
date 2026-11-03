import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { categories, type MenuItem } from '../data/menu'
import { formatIDR, waLink } from '../data/site'

interface MenuModalProps {
  item: MenuItem | null
  onClose: () => void
}

export default function MenuModal({ item, onClose }: MenuModalProps) {
  const [slide, setSlideState] = useState(0)
  const [slideFor, setSlideFor] = useState<string | undefined>(item?.id)

  const currentSlide = slideFor === item?.id ? slide : 0

  const setSlide = (updater: number | ((value: number) => number)) => {
    const next =
      typeof updater === 'function' ? updater(currentSlide) : updater
    setSlideFor(item?.id)
    setSlideState(next)
  }

  useEffect(() => {
    if (!item) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [item, onClose])

  const images = item?.images ?? []
  const category = categories.find((entry) => entry.id === item?.category)

  const orderLink = item
    ? waLink(
        `Halo Mas Bro! Saya mau pesan *${item.name}* (${formatIDR(
          item.price,
        )}). Apakah malam ini tersedia?`,
      )
    : '#'

  return (
    <AnimatePresence>
      {item ? (
        <motion.div
          key="menu-modal"
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Tutup detail menu"
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-ink/75 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={item.name}
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-[2rem] bg-cream shadow-lift"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup"
              className="absolute right-4 top-4 z-30 flex size-10 items-center justify-center rounded-full bg-cream/85 text-ink shadow-sm backdrop-blur transition hover:bg-brand hover:text-white"
            >
              <X className="size-5" />
            </button>

            <div className="relative h-64 shrink-0 overflow-hidden bg-cream-deep sm:h-80">
              <AnimatePresence mode="wait">
                <motion.img
                  key={images[currentSlide]}
                  src={images[currentSlide]}
                  alt={`${item.name} ${currentSlide + 1}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="absolute inset-0 size-full object-cover"
                />
              </AnimatePresence>

              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-cream to-transparent" />

              {images.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSlide((value) =>
                        (value - 1 + images.length) % images.length,
                      )
                    }
                    aria-label="Foto sebelumnya"
                    className="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-cream/80 text-ink shadow-sm backdrop-blur transition hover:bg-brand hover:text-white"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSlide((value) => (value + 1) % images.length)
                    }
                    aria-label="Foto berikutnya"
                    className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-cream/80 text-ink shadow-sm backdrop-blur transition hover:bg-brand hover:text-white"
                  >
                    <ChevronRight className="size-5" />
                  </button>

                  <div className="absolute bottom-5 left-0 right-0 z-10 flex justify-center gap-1.5">
                    {images.map((image, index) => (
                      <button
                        key={image}
                        type="button"
                        onClick={() => setSlide(index)}
                        aria-label={`Lihat foto ${index + 1}`}
                        className={`h-1.5 rounded-full transition-all ${
                          index === currentSlide
                            ? 'w-7 bg-brand'
                            : 'w-1.5 bg-white/70 hover:bg-white'
                        }`}
                      />
                    ))}
                  </div>
                </>
              ) : null}
            </div>

            <div className="overflow-y-auto px-6 pb-7 pt-2 sm:px-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand">
                {category?.emoji} {category?.label}
              </span>

              <div className="mt-4 flex items-start justify-between gap-4">
                <h3 className="font-display text-2xl font-extrabold leading-tight text-ink sm:text-3xl">
                  {item.name}
                </h3>
                <p className="whitespace-nowrap rounded-xl bg-brand/10 px-3 py-2 text-lg font-extrabold text-brand">
                  {formatIDR(item.price)}
                </p>
              </div>

              <div className="my-5 h-px bg-ink/10" />

              <p className="text-base leading-relaxed text-ink-muted">
                {item.description}
              </p>

              <a
                href={orderLink}
                target="_blank"
                rel="noreferrer"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-2xl bg-brand px-6 py-4 text-base font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-deep"
              >
                <MessageCircle className="size-5" />
                Pesan via WhatsApp
              </a>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
