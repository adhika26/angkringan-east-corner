import { image } from './site'

export type CategoryId = 'nasi' | 'sate' | 'minuman'
export type CategoryFilter = 'semua' | CategoryId

export interface MenuItem {
  id: string
  name: string
  category: CategoryId
  price: number
  description: string
  images: string[]
  badge?: string
  bestSeller?: boolean
}

export interface Category {
  id: CategoryFilter
  label: string
  emoji: string
}

const img = {
  rice: image('rice.jpg'),
  riceAlt: image('rice-alt.jpg'),
  satay: image('gallery-f.jpg'),
  satayAlt: image('gallery-d.jpg'),
  drink: image('drink-b.jpg'),
  drinkAlt: image('drink-a.jpg'),
  esKampul: image('es-kampul.jpg'),
  spread: image('hero-spread.jpg'),
  dinner: image('dinner.jpg'),
}

export const categories: Category[] = [
  { id: 'semua', label: 'Semua Menu', emoji: '🔥' },
  { id: 'nasi', label: 'Nasi Kucing', emoji: '🍚' },
  { id: 'sate', label: 'Sate-satean', emoji: '🍢' },
  { id: 'minuman', label: 'Minuman', emoji: '☕' },
]

export const menu: MenuItem[] = [
  {
    id: 'nasi-teri',
    name: 'Nasi Kucing Teri',
    category: 'nasi',
    price: 3000,
    description:
      'Porsi pas khas angkringan dengan isian oseng teri pedas manis, dibungkus daun pisang yang harum semerbak.',
    images: [img.rice, img.riceAlt, img.spread],
    badge: 'Favorit',
    bestSeller: true,
  },
  {
    id: 'nasi-bandeng',
    name: 'Nasi Kucing Bandeng',
    category: 'nasi',
    price: 3000,
    description:
      'Nasi pulen hangat dipadu potongan bandeng presto empuk dan sambal bajak pedas yang bikin nagih.',
    images: [img.riceAlt, img.rice],
  },
  {
    id: 'nasi-orek',
    name: 'Nasi Kucing Orek Tempe',
    category: 'nasi',
    price: 3500,
    description:
      'Sajian manis gurih orek tempe basah yang bumbunya meresap sempurna. Dijamin nambah!',
    images: [img.rice, img.dinner],
  },
  {
    id: 'sate-usus',
    name: 'Sate Usus Bumbu Kuning',
    category: 'sate',
    price: 2000,
    description:
      'Usus ayam kenyal direbus bumbu kuning rahasia, lalu dibakar kecap hingga terkaramelisasi.',
    images: [img.satay, img.satayAlt],
    badge: 'Favorit',
    bestSeller: true,
  },
  {
    id: 'sate-puyuh',
    name: 'Sate Telur Puyuh Bacem',
    category: 'sate',
    price: 3500,
    description:
      'Tiga butir telur puyuh dimasak bacem legit khas Jawa Tengah, favorit semua kalangan.',
    images: [img.satayAlt, img.satay],
  },
  {
    id: 'sate-ati',
    name: 'Sate Ati Ampela',
    category: 'sate',
    price: 4000,
    description:
      'Potongan besar ati dan ampela empuk berbumbu rempah kuat, dijamin tidak amis sama sekali.',
    images: [img.satay, img.spread],
  },
  {
    id: 'sate-taichan',
    name: 'Sate Taichan Bakar',
    category: 'sate',
    price: 5000,
    description:
      'Sate ayam khas dengan sambal rawit segar dan perasan jeruk limau. Pedasnya bikin melek semalaman.',
    images: [img.satayAlt, img.satay, img.dinner],
    badge: 'Baru',
  },
  {
    id: 'wedang-jahe',
    name: 'Wedang Jahe Geprek',
    category: 'minuman',
    price: 5000,
    description:
      'Jahe merah asli yang dibakar dan digeprek dadakan. Paling pas untuk menghangatkan malammu.',
    images: [img.drink, img.drinkAlt],
  },
  {
    id: 'es-kampul',
    name: 'Es Kampul (Teh Jeruk)',
    category: 'minuman',
    price: 4000,
    description:
      'Es teh manis Solo dengan irisan jeruk peras asli yang mengapung (kampul). Segar maksimal!',
    images: [img.esKampul, img.drink],
    badge: 'Favorit',
    bestSeller: true,
  },
  {
    id: 'wedang-uwuh',
    name: 'Wedang Uwuh',
    category: 'minuman',
    price: 6000,
    description:
      'Racikan rempah khas Imogiri: kayu secang, cengkeh, dan gula batu. Hangat, wangi, dan menenangkan.',
    images: [img.drink, img.spread],
  },
  {
    id: 'kopi-jos',
    name: 'Kopi Jos',
    category: 'minuman',
    price: 7000,
    description:
      'Kopi hitam disiram arang membara langsung di gelas. Aroma smoky yang kuat dengan sensasi unik.',
    images: [img.drinkAlt, img.drink],
  },
]

export const bestSellers = menu.filter((item) => item.bestSeller)
