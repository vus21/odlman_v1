import { Router } from 'express'
import {
  getCart,
  addCartItem,
  updateCartItem,
  removeCartItem,
  clearCart,
} from '../controllers/cartController.js'
import { protect } from '../middleware/authMiddleware.js'
import { validate } from '../middleware/validateMiddleware.js'
import {
  validateAddCartItem,
  validateUpdateCartItem,
} from '../validators/cartValidator.js'

const router = Router()

router.use(protect)

router.get('/', getCart)
router.post('/items', validate(validateAddCartItem), addCartItem)
router.put('/items/:itemId', validate(validateUpdateCartItem), updateCartItem)
router.delete('/items/:itemId', removeCartItem)
router.delete('/', clearCart)

export default router
