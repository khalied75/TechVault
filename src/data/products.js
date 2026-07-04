import heroImage from '../assets/bgimagehome.png'
import tvCollectionImage from '../assets/CinemaView 65 OLED and StreamMax 55 QLED.png'
import laptopCollectionImage from '../assets/ProBook Ultra 16andAirEdge 14.png'

export const products = [
  {
    id: 'cinemaview-65-oled',
    name: 'CinemaView 65" OLED',
    description:
      'Infinite contrast, perfect blacks, and jaw-dropping color accuracy. Your living room deserves a cinema-grade upgrade.',
    badges: ['65"', 'OLED 4K', 'Dolby Atmos'],
    price: 1299,
    originalPrice: 1799,
    image: tvCollectionImage,
    imageSide: 'left',
    imageAlt: 'CinemaView television product showcase',
  },
  {
    id: 'streammax-55-qled',
    name: 'StreamMax 55" QLED',
    description:
      'Smart features, brilliant HDR, and built-in streaming for the whole family. All the quality without the premium price tag.',
    badges: ['55"', 'QLED HDR10+', 'Smart TV'],
    price: 649,
    originalPrice: 899,
    image: tvCollectionImage,
    imageSide: 'right',
    imageAlt: 'StreamMax television product showcase',
  },
  {
    id: 'probook-ultra-16',
    name: 'ProBook Ultra 16"',
    description:
      'Blazing-fast performance meets all-day battery life. Built for creators, developers, and anyone who demands the best.',
    badges: ['M3 Pro', '18 GB RAM', '512 GB SSD'],
    price: 1499,
    originalPrice: 1999,
    image: laptopCollectionImage,
    imageSide: 'left',
    imageAlt: 'ProBook Ultra laptop product showcase',
  },
  {
    id: 'airedge-14',
    name: 'AirEdge 14"',
    description:
      'Ultra-thin, ultra-light, ultra-capable. The everyday laptop that does not compromise. Perfect for students and professionals on the go.',
    badges: ['i7-14700U', '16 GB RAM', '1 TB SSD'],
    price: 899,
    originalPrice: 1199,
    image: laptopCollectionImage,
    imageSide: 'right',
    imageAlt: 'AirEdge laptop product showcase',
  },
  {
    id: 'nexus-pro-max',
    name: 'Nexus Pro Max',
    description:
      'Flagship power, pro-grade camera system, and all-day battery. The phone that keeps up with everything you throw at it.',
    badges: ['200 MP', '5000 mAh', '5G'],
    price: 999,
    originalPrice: 1299,
    image: heroImage,
    imageSide: 'left',
    imageAlt: 'Nexus Pro Max smartphone showcase',
  },
  {
    id: 'nexus-lite',
    name: 'Nexus Lite',
    description:
      'All the essentials, none of the bloat. A clean, fast, and beautiful phone that punches way above its price range.',
    badges: ['108 MP', '4500 mAh', '5G'],
    price: 449,
    originalPrice: 599,
    image: heroImage,
    imageSide: 'right',
    imageAlt: 'Nexus Lite smartphone showcase',
  },
]

export function getProductById(productId) {
  return products.find((product) => product.id === productId) || null
}
