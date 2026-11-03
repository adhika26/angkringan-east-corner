import {
  Clock,
  Camera,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { site, waLink } from '../data/site'

export default function Contact() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const text = [
      `Halo Mas Bro! Saya ${name.trim()}.`,
      '',
      message.trim(),
      '',
      `Nomor saya: ${phone.trim() || '-'}`,
    ].join('\n')

    window.open(waLink(text), '_blank', 'noopener,noreferrer')

    setName('')
    setPhone('')
    setMessage('')
    setSent(true)
  }

  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-16 pt-32 text-cream sm:pt-36">
        <div className="bg-grid absolute inset-0 opacity-40" aria-hidden />
        <div
          className="absolute -right-24 top-0 size-96 rounded-full bg-brand/25 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-cream/80">
              <MessageCircle className="size-4 text-amber-glow" />
              Kritik & saran
            </span>
            <h1 className="mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Sapa <span className="italic text-brand">kami</span>.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream/65 sm:text-lg">
              Ada komplain, masukan menu baru, atau mau reservasi tempat buat
              nobar? Ketik di bawah, pesanmu langsung terkirim ke WhatsApp kami.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="rounded-[2.5rem] border border-ink/5 bg-white p-6 shadow-soft sm:p-10">
              <SectionHeading
                eyebrow="Kirim pesan"
                title="Cerita apa malam ini?"
                description="Isi form singkat ini, kami biasanya membalas dalam beberapa menit saat jam buka."
              />

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="nama"
                      className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-ink-muted"
                    >
                      Nama / panggilan
                    </label>
                    <input
                      id="nama"
                      type="text"
                      required
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Contoh: Adhika"
                      className="w-full rounded-2xl border border-ink/10 bg-cream px-5 py-4 text-ink outline-none transition placeholder:text-ink-muted/60 focus:border-brand focus:ring-4 focus:ring-brand/10"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="nomor"
                      className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-ink-muted"
                    >
                      Nomor WhatsApp
                    </label>
                    <input
                      id="nomor"
                      type="tel"
                      inputMode="tel"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      placeholder="08xx xxxx xxxx"
                      className="w-full rounded-2xl border border-ink/10 bg-cream px-5 py-4 text-ink outline-none transition placeholder:text-ink-muted/60 focus:border-brand focus:ring-4 focus:ring-brand/10"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="pesan"
                    className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-ink-muted"
                  >
                    Pesan
                  </label>
                  <textarea
                    id="pesan"
                    required
                    rows={6}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Ketikan pesan, kritik, saran, atau rencana reservasi..."
                    className="w-full resize-none rounded-2xl border border-ink/10 bg-cream px-5 py-4 text-ink outline-none transition placeholder:text-ink-muted/60 focus:border-brand focus:ring-4 focus:ring-brand/10"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-brand px-6 py-4 text-base font-bold uppercase tracking-wide text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-deep"
                >
                  <Send className="size-5" />
                  Kirim via WhatsApp
                </button>

                {sent ? (
                  <p className="rounded-2xl bg-cream-deep px-5 py-4 text-sm text-ink-muted">
                    WhatsApp sudah dibuka di tab baru. Kalau belum terbuka,
                    pastikan pop-up diizinkan lalu kirim ulang.
                  </p>
                ) : null}
              </form>
            </div>
          </Reveal>

          <div className="space-y-4">
            {[
              {
                icon: MessageCircle,
                label: 'WhatsApp',
                value: site.phoneDisplay,
                href: waLink('Halo Mas Bro! Saya mau tanya-tanya.'),
                accent: 'bg-brand/10 text-brand',
              },
              {
                icon: Camera,
                label: 'Instagram',
                value: site.instagram.handle,
                href: site.instagram.url,
                accent: 'bg-amber-glow/20 text-amber-glow',
              },
              {
                icon: MapPin,
                label: 'Alamat',
                value: site.address,
                href: site.mapsUrl,
                accent: 'bg-brand/10 text-brand',
              },
              {
                icon: Clock,
                label: 'Jam buka',
                value: site.hours.map((slot) => `${slot.days}: ${slot.time}`).join(' · '),
                accent: 'bg-amber-glow/20 text-amber-glow',
              },
            ].map((card, index) => {
              const Icon = card.icon
              const content = (
                <>
                  <span
                    className={`flex size-12 shrink-0 items-center justify-center rounded-2xl ${card.accent}`}
                  >
                    <Icon className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-muted">
                      {card.label}
                    </p>
                    <p className="mt-1 break-words font-semibold text-ink">
                      {card.value}
                    </p>
                  </div>
                </>
              )

              return (
                <Reveal key={card.label} delay={index * 0.06}>
                  {card.href ? (
                    <a
                      href={card.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex gap-4 rounded-[1.75rem] border border-ink/5 bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="flex gap-4 rounded-[1.75rem] border border-ink/5 bg-white p-6 shadow-soft">
                      {content}
                    </div>
                  )}
                </Reveal>
              )
            })}

            <Reveal delay={0.24}>
              <div className="rounded-[1.75rem] bg-ink p-6 text-cream">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-cream/10">
                    <Phone className="size-5 text-amber-glow" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-cream/50">
                      Telepon langsung
                    </p>
                    <a
                      href={`tel:${site.phone}`}
                      className="font-semibold hover:text-amber-glow"
                    >
                      {site.phoneDisplay}
                    </a>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-cream/60">
                  Lebih suka ngobrol langsung? Telepon kami saat jam buka, ya.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-12">
          <div className="overflow-hidden rounded-[2.5rem] border border-ink/5 bg-white p-3 shadow-soft">
            <iframe
              title="Lokasi Angkringan East Corner"
              src={site.mapsEmbed}
              className="h-[380px] w-full rounded-[2rem]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </section>
    </>
  )
}
