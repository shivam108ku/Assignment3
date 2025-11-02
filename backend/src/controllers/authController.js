const { prisma } = require('../config/database');
const { generateToken } = require('../utils/tokenUtils');
const { hashPassword, comparePassword } = require('../utils/passwordUtils');
const { validateSignup, validateLogin } = require('../validators/authValidators');
const { successResponse, errorResponse } = require('../utils/responses');

exports.signup = async (req, res, next) => {
  try {
    const { email, password, firstName, lastName } = req.body;

    // Validate input
    const validation = validateSignup({ email, password, firstName, lastName });
    if (!validation.isValid) {
      return res.status(400).json(
        errorResponse('Validation failed', 400, validation.errors)
      );
    }

    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(409).json(
        errorResponse('Email already registered', 409)
      );
    }

    // Hash password and create user
    const hashedPassword = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        firstName,
        lastName,
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        createdAt: true,
      },
    });

    // Generate token
    const token = generateToken(user.id, user.email);

    res.status(201).json(
      successResponse(
        { user, token },
        'User registered successfully',
        201
      )
    );
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Validate input
    const validation = validateLogin({ email, password });
    if (!validation.isValid) {
      return res.status(400).json(
        errorResponse('Validation failed', 400, validation.errors)
      );
    }

    // Find user
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return res.status(401).json(
        errorResponse('Invalid email or password', 401)
      );
    }

    // Compare password
    const isPasswordValid = await comparePassword(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json(
        errorResponse('Invalid email or password', 401)
      );
    }

    // Generate token
    const token = generateToken(user.id, user.email);

    res.status(200).json(
      successResponse(
        {
          user: {
            id: user.id,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
          },
          token,
        },
        'Logged in successfully',
        200
      )
    );
  } catch (error) {
    next(error);
  }
};

exports.getProfile = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        avatar: true,
        createdAt: true,
      },
    });

    if (!user) {
      return res.status(404).json(
        errorResponse('User not found', 404)
      );
    }

    res.status(200).json(
      successResponse(user, 'Profile retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};
