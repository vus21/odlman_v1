import mongoose from 'mongoose'

const CATEGORIES = [
  'outerwear',
  'tailoring',
  'knitwear',
  'shirts',
  'trousers',
  'accessories',
]

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: [200, 'Name cannot exceed 200 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: CATEGORIES,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    originalPrice: {
      type: Number,
      min: [0, 'Original price cannot be negative'],
      default: null,
    },
    image: {
      type: String,
      required: [true, 'Primary image is required'],
    },
    images: {
      type: [String],
      default: [],
    },
    sizes: {
      type: [String],
      required: [true, 'At least one size is required'],
      validate: {
        validator: (v) => Array.isArray(v) && v.length > 0,
        message: 'At least one size is required',
      },
    },
    colors: {
      type: [String],
      required: [true, 'At least one color is required'],
      validate: {
        validator: (v) => Array.isArray(v) && v.length > 0,
        message: 'At least one color is required',
      },
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    featured: { type: Boolean, default: false },
    new: { type: Boolean, default: false },
    stock: {
      type: Number,
      required: [true, 'Stock is required'],
      min: [0, 'Stock cannot be negative'],
      default: 0,
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
)

productSchema.index({ category: 1, featured: -1, price: 1 })
productSchema.index({ name: 'text', description: 'text', category: 'text' })

productSchema.methods.toClientJSON = function () {
  const obj = this.toObject()
  return {
    id: obj._id.toString(),
    name: obj.name,
    category: obj.category,
    price: obj.price,
    originalPrice: obj.originalPrice,
    image: obj.image,
    images: obj.images?.length ? obj.images : [obj.image],
    sizes: obj.sizes,
    colors: obj.colors,
    description: obj.description,
    featured: obj.featured,
    new: obj.new,
    stock: obj.stock,
    createdAt: obj.createdAt,
    updatedAt: obj.updatedAt,
  }
}

export { CATEGORIES }
export default mongoose.model('Product', productSchema)
