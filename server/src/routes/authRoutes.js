import { Router } from 'express'
import { register, login, getMe, updateProfile } from '../controllers/authController.js'
import { protect } from '../middleware/authMiddleware.js'
import { validate } from '../middleware/validateMiddleware.js'
import {
  validateRegister,
  validateLogin,
  validateUpdateProfile,
} from '../validators/authValidator.js'

const router = Router()

router.post('/register', validate(validateRegister), register)
router.post('/login', validate(validateLogin), login)
router.get('/me', protect, getMe)
router.put('/profile', protect, validate(validateUpdateProfile), updateProfile)

export default router
