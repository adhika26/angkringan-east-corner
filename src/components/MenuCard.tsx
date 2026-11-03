import { motion } from 'framer-motion'
import { ArrowUpRight, Flame } from 'lucide-react'
import type { MenuItem } from '../data/menu'
import { formatIDR } from '../data/site'

interface MenuCardProps {
  item: MenuItem
  index: number
  onSelect: (item: MenuItem) => void
}

export default function MenuCard({ item, index, onSelect }: MenuCardProps) {
  return (
    <motion.button
      type="button"
      onClick={() => onSelect(item)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.05, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col rounded-[2rem] border border-ink/5 bg-white p-3 text-left shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-lift"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-cream-deep">
        <img
          src={item.images[0]}
          alt={item.name}
          loading="lazy"
          className="size-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

        {item.badge ? (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-cream/95 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-brand shadow-sm backdrop-blur">
            <Flame className="size-3.5" />
            {item.badge}
          </span>
        ) : null}

        <span className="absolute bottom-3 right-3 flex size-10 translate-y-2 items-center justify-center rounded-full bg-brand text-white opacity-0 shadow-lg transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="size-5" />
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-1 px-3 pb-2 pt-4">
        <h3 className="font-display text-lg font-bold leading-snug text-ink transition group-hover:text-brand">
          {item.name}
        </h3>
        <p className="text-lg font-extrabold text-brand">
          {formatIDR(item.price)}
        </p>
      </div>
    </motion.button>
  )
}
