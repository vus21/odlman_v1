import dotenv from 'dotenv'
import mongoose from 'mongoose'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import Product from '../models/Product.js'
import User from '../models/User.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: join(__dirname, '../../.env') })

const seedProducts = [
  {
    name: 'Wool Overcoat',
    category: 'outerwear',
    price: 489,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce267608?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1539533018447-63fcce267608?w=1200&q=80',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=1200&q=80',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Charcoal'],
    description:
      'Italian wool overcoat with structured shoulders and minimalist silhouette. Fully lined for refined warmth.',
    featured: true,
    new: true,
    stock: 24,
  },
  {
    name: 'Structured Blazer',
    category: 'tailoring',
    price: 349,
    originalPrice: 429,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=1200&q=80'],
    sizes: ['46', '48', '50', '52'],
    colors: ['Midnight', 'Slate'],
    description:
      'Single-breasted blazer in premium stretch wool. Clean lapels and suppressed waist for modern tailoring.',
    featured: true,
    new: false,
    stock: 18,
  },
  {
    name: 'Merino Roll Neck',
    category: 'knitwear',
    price: 129,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=1200&q=80'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Heather Grey', 'Ivory'],
    description:
      'Fine-gauge merino roll neck with ribbed cuffs. Essential layering piece for understated luxury.',
    featured: false,
    new: true,
    stock: 42,
  },
  {
    name: 'Oxford Shirt',
    category: 'shirts',
    price: 89,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=1200&q=80'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Light Grey'],
    description:
      'Classic oxford cotton with mother-of-pearl buttons. Relaxed fit with refined collar structure.',
    featured: false,
    new: false,
    stock: 56,
  },
  {
    name: 'Wide-Leg Trousers',
    category: 'trousers',
    price: 159,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1594938291221-94f3130ee957?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1594938291221-94f3130ee957?w=1200&q=80'],
    sizes: ['30', '32', '34', '36'],
    colors: ['Black', 'Stone'],
    description:
      'High-rise wide-leg trousers in fluid wool blend. Pressed crease and concealed closure.',
    featured: true,
    new: false,
    stock: 31,
  },
  {
    name: 'Leather Belt',
    category: 'accessories',
    price: 79,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1624222247344-550fb60583fd?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1624222247344-550fb60583fd?w=1200&q=80'],
    sizes: ['85', '90', '95', '100'],
    colors: ['Black'],
    description:
      'Full-grain leather belt with brushed steel buckle. Hand-finished edges.',
    featured: false,
    new: false,
    stock: 67,
  },
  {
    name: 'Cashmere Scarf',
    category: 'accessories',
    price: 119,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=1200&q=80'],
    sizes: ['One Size'],
    colors: ['Charcoal', 'Camel'],
    description:
      '100% cashmere scarf with fringed hem. Lightweight warmth for transitional seasons.',
    featured: false,
    new: true,
    stock: 38,
  },
  {
    name: 'Puffer Jacket',
    category: 'outerwear',
    price: 279,
    originalPrice: 329,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80',
    images: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=1200&q=80'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black'],
    description:
      'Matte nylon puffer with recycled down fill. Packable hood and minimal branding.',
    featured: true,
    new: false,
    stock: 15,
  },
]

const run = async () => {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    console.error('MONGODB_URI is required')
    process.exit(1)
  }

  await mongoose.connect(uri)

  await Product.deleteMany({})
  await Product.insertMany(seedProducts)
  console.log(`Seeded ${seedProducts.length} products`)

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@oldman.com'
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123456'

  let admin = await User.findOne({ email: adminEmail })
  if (!admin) {
    admin = await User.create({
      name: 'Admin',
      email: adminEmail,
      password: adminPassword,
      role: 'admin',
    })
    console.log(`Admin user created: ${adminEmail}`)
  } else {
    console.log(`Admin user already exists: ${adminEmail}`)
  }

  await mongoose.disconnect()
  console.log('Seed complete')
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
