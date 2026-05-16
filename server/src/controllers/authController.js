import User from '../models/User.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { AppError } from '../utils/AppError.js'
import { sendSuccess } from '../utils/apiResponse.js'
import { generateToken } from '../utils/generateToken.js'

const formatUser = (user) => ({
  id: user._id.toString(),
  name: user.name,
  email: user.email,
  role: user.role,
  phone: user.phone,
  address: user.address,
  createdAt: user.createdAt,
})

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body

  const exists = await User.findOne({ email: email.toLowerCase() })
  if (exists) {
    throw new AppError('Email already registered', 409)
  }

  const user = await User.create({ name, email, password })
  const token = generateToken(user._id)

  sendSuccess(res, {
    statusCode: 201,
    message: 'Account created successfully',
    data: { user: formatUser(user), token },
  })
})

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body

  const user = await User.findOne({ email: email.toLowerCase() }).select('+password')
  if (!user || !(await user.comparePassword(password))) {
    throw new AppError('Invalid email or password', 401)
  }

  const token = generateToken(user._id)

  sendSuccess(res, {
    message: 'Welcome back',
    data: { user: formatUser(user), token },
  })
})

export const getMe = asyncHandler(async (req, res) => {
  sendSuccess(res, { data: { user: formatUser(req.user) } })
})

export const updateProfile = asyncHandler(async (req, res) => {
  const allowed = ['name', 'phone', 'address']
  const updates = {}

  for (const key of allowed) {
    if (req.body[key] !== undefined) updates[key] = req.body[key]
  }

  const user = await User.findByIdAndUpdate(req.user._id, updates, {
    new: true,
    runValidators: true,
  })

  sendSuccess(res, {
    message: 'Profile updated',
    data: { user: formatUser(user) },
  })
})
