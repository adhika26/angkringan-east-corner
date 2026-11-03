import { image } from './site'

export const news = [
  {
    id: 'promo-mahasiswa',
    day: '15',
    month: 'Jun',
    year: "26",
    tag: 'Promo',
    title: 'Diskon Mahasiswa Akhir Bulan',
    excerpt:
      'Khusus yang bawa KTM, nikmati promo Beli 5 Sate Gratis 1 Es Kampul! Berlaku mulai minggu depan dari jam 8 malam.',
    accent: 'amber' as const,
  },
  {
    id: 'menu-taichan',
    day: '02',
    month: 'Jun',
    year: "26",
    tag: 'Menu Baru',
    title: 'Rilis: Sate Taichan Bakar',
    excerpt:
      'Menjawab voting dari Instagram, kini tersedia sate taichan khas dengan sambal rawit yang dijamin bikin melek semalaman.',
    accent: 'brand' as const,
  },
]

export const gallery = [
  {
    src: image('hero-spread.jpg'),
    alt: 'Hidangan hangat di atas meja angkringan',
  },
  {
    src: image('gallery-f.jpg'),
    alt: 'Sate dibakar di atas arang',
  },
  {
    src: image('gallery-d.jpg'),
    alt: 'Daging bakar berbumbu',
  },
  {
    src: image('dinner.jpg'),
    alt: 'Suasana makan malam bersama',
  },
  {
    src: image('gallery-a.jpg'),
    alt: 'Menu favorit pelanggan',
  },
  {
    src: image('gallery-c.jpg'),
    alt: 'Meja panjang tempat nongkrong',
  },
]

export const stats = [
  { value: '8+', label: 'Tahun berdiri' },
  { value: '40+', label: 'Varian menu' },
  { value: '4.9', label: 'Rating pelanggan' },
  { value: '12k', label: 'Porsi per bulan' },
]

export const values = [
  {
    title: 'Higienis & Segar',
    description:
      'Bahan dipilih setiap pagi, dimasak dadakan di depan mata. Standar kebersihan ala kafe, rasa ala kaki lima.',
    emoji: '🧼',
  },
  {
    title: 'Ramah Kantong',
    description:
      'Mulai dari Rp 2.000. Mahasiswa, pekerja kreatif, sampai anak motor semua bisa kenyang tanpa mikir dompet.',
    emoji: '💸',
  },
  {
    title: 'Ruang Terbuka',
    description:
      'Wi-Fi kencang, colokan aman, playlist chill, dan bara arang yang selalu hangat. Rumah kedua setelah kos.',
    emoji: '🪑',
  },
]
