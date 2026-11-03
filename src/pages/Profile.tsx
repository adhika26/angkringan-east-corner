import {
  ArrowRight,
  Clock,
  MapPin,
  MessageCircle,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { stats, values } from '../data/content'
import { site, waLink, image } from '../data/site'

const storyImage = image('chef.jpg')

export default function Profile() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-20 pt-32 text-cream sm:pt-36">
        <div className="bg-grid absolute inset-0 opacity-40" aria-hidden />
        <div
          className="absolute -right-32 top-0 size-[30rem] rounded-full bg-brand/25 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-cream/80">
              <Sparkles className="size-4 text-amber-glow" />
              Profil kami
            </span>
            <h1 className="mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Angkringan{' '}
              <span className="italic text-brand">East Corner</span>.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream/65 sm:text-lg">
              Lebih dari sekadar warung makan. Kami membangun ruang ketiga:
              tempat pulang setelah perkuliahan, kantor, dan kemacetan.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative order-2 lg:order-1">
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

          <Reveal delay={0.1} className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="Cerita di balik arang"
              title={
                <>
                  Revolusi <span className="text-brand">kuliner jalanan.</span>
                </>
              }
              description="Berawal dari hobi nongkrong di tahun 2018, Mas Bro menyadari satu hal: angkringan butuh upgrade. Kami menggabungkan resep rahasia keluarga dengan standar kebersihan modern ala kafe masa kini."
            />
            <p className="mt-5 text-base leading-relaxed text-ink-muted">
              Di sini batasan itu hilang. Anak motor, pekerja kreatif, mahasiswa
              yang sedang nugas — semuanya duduk membaur. Wi-Fi kencang,
              colokan aman, playlist musik chill, dan tentunya hidangan yang
              selalu hangat dari atas bara arang.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-ink/5 bg-white p-5 shadow-soft"
                >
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

      <section className="bg-cream-deep/50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Yang kami jaga"
              title="Tiga hal yang tidak pernah kami tawar"
              align="center"
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.08}>
                <div className="h-full rounded-[2rem] border border-ink/5 bg-white p-8 shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
                  <span className="flex size-14 items-center justify-center rounded-2xl bg-cream-deep text-2xl">
                    {value.emoji}
                  </span>
                  <h3 className="mt-6 font-display text-xl font-extrabold text-ink">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Titik kumpul"
            title="Mampir ke markas kami"
            description="Parkir luas, tempat terbuka, dan lampu yang selalu menyala sampai larut."
            align="center"
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 overflow-hidden rounded-[2.5rem] border border-ink/5 bg-white p-3 shadow-soft">
            <div className="grid lg:grid-cols-[1fr_1.4fr]">
              <div className="flex flex-col justify-center gap-6 p-6 sm:p-10">
                <div className="flex gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                    <MapPin className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink-muted">
                      Alamat
                    </p>
                    <p className="mt-1 font-semibold text-ink">
                      {site.address}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-amber-glow/20 text-amber-glow">
                    <Clock className="size-5" />
                  </span>
                  <div className="flex-1">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink-muted">
                      Jam buka
                    </p>
                    <ul className="mt-2 space-y-1 text-sm text-ink-muted">
                      {site.hours.map((slot) => (
                        <li
                          key={slot.days}
                          className="flex justify-between gap-4"
                        >
                          <span>{slot.days}</span>
                          <span className="font-semibold text-ink">
                            {slot.time}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-max items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-cream transition hover:bg-brand"
                >
                  Buka di Google Maps
                  <ArrowRight className="size-4" />
                </a>
              </div>

              <div className="min-h-[320px] overflow-hidden rounded-[2rem] bg-cream-deep">
                <iframe
                  title="Lokasi Angkringan East Corner"
                  src={site.mapsEmbed}
                  className="size-full min-h-[320px]"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-center gap-6 rounded-[2.5rem] bg-ink px-6 py-12 text-center text-cream sm:px-12">
              <h2 className="max-w-2xl font-display text-3xl font-extrabold leading-tight text-balance sm:text-4xl">
                Mau nobar, arisan, atau sekadar kumpul komunitas?
              </h2>
              <p className="max-w-xl text-cream/60">
                Kabari kami dulu supaya tempat dan menu bisa kami siapkan.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={waLink(
                    'Halo Mas Bro! Saya mau tanya soal reservasi tempat untuk acara komunitas.',
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 font-bold text-white transition hover:bg-brand-deep"
                >
                  <MessageCircle className="size-5" />
                  Chat Mas Bro
                </a>
                <Link
                  to="/menu"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/20 px-7 py-4 font-bold text-cream transition hover:bg-cream/5"
                >
                  Lihat Menu
                  <ArrowRight className="size-5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
