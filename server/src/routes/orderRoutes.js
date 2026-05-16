import { Router } from 'express'
import {
  createOrder,
  getMyOrders,
  getOrder,
  getAllOrders,
  updateOrderStatus,
  getAdminStats,
} from '../controllers/orderController.js'
import { protect } from '../middleware/authMiddleware.js'
import { adminOnly } from '../middleware/adminMiddleware.js'
import { validate } from '../middleware/validateMiddleware.js'
import {
  validateCreateOrder,
  validateUpdateOrderStatus,
} from '../validators/orderValidator.js'

const router = Router()

router.use(protect)

router.post('/', validate(validateCreateOrder), createOrder)
router.get('/my', getMyOrders)
router.get('/stats', adminOnly, getAdminStats)
router.get('/all', adminOnly, getAllOrders)
router.get('/:id', getOrder)
router.patch('/:id/status', adminOnly, validate(validateUpdateOrderStatus), updateOrderStatus)

export default router
