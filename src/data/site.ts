export const site = {
  name: 'Angkringan East Corner',
  shortName: 'East Corner',
  tagline: 'Nongkrong Santai, Perut Kenyang.',
  description:
    'Cita rasa otentik jalanan dipadukan dengan harga kaki lima, rasa bintang lima. Buka setiap malam di Klaten.',
  phone: '6281234567890',
  phoneDisplay: '+62 812-3456-7890',
  address: 'Gedong, Pakahan, Jogonalan, Klaten, Jawa Tengah',
  addressShort: 'Jogonalan, Klaten',
  hours: [
    { days: 'Senin — Kamis', time: '16.00 — 24.00' },
    { days: 'Jumat — Minggu', time: '16.00 — 01.00' },
  ],
  instagram: {
    handle: '@angkringan.masbro',
    url: 'https://instagram.com/angkringan.masbro',
  },
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d247.09384218971877!2d110.57442956389049!3d-7.736510253925264!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sid!2sid!4v1780339928424!5m2!1sid!2sid',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=-7.736510253925264,110.57442956389049',
} as const

export function waLink(message: string) {
  return `https://wa.me/${site.phone}?text=${encodeURIComponent(message)}`
}

export function formatIDR(value: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(value)
}

export function image(file: string) {
  return `${import.meta.env.BASE_URL}images/${file}`
}
