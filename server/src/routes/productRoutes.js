import { Router } from 'express'
import {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  getLowStockProducts,
} from '../controllers/productController.js'
import { protect } from '../middleware/authMiddleware.js'
import { adminOnly } from '../middleware/adminMiddleware.js'
import { validate } from '../middleware/validateMiddleware.js'
import {
  validateCreateProduct,
  validateUpdateProduct,
} from '../validators/productValidator.js'

const router = Router()

router.get('/', getProducts)
router.get('/low-stock', protect, adminOnly, getLowStockProducts)
router.get('/:id', getProduct)

router.post('/', protect, adminOnly, validate(validateCreateProduct), createProduct)
router.put('/:id', protect, adminOnly, validate(validateUpdateProduct), updateProduct)
router.delete('/:id', protect, adminOnly, deleteProduct)

export default router
