import { registerUser, loginUser } from './auth.service.js';

// @desc    Register a user
// @route   POST /api/v1/auth/register
// @access  Public
const register = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400);
      throw new Error('Please provide an email and password');
    }

    const result = await registerUser(email, password);

    // Remove password from response
    result.user.password = undefined;

    res.status(201).json({
      status: 'success',
      data: {
        user: result.user,
        token: result.token,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Login user
// @route   POST /api/v1/auth/login
// @access  Public
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400);
      throw new Error('Please provide an email and password');
    }

    const result = await loginUser(email, password);

    // Remove password from response
    result.user.password = undefined;

    res.status(200).json({
      status: 'success',
      data: {
        user: result.user,
        token: result.token,
      },
    });
  } catch (error) {
    // Return a 401 for bad credentials
    if (error.message === 'Invalid email or password') {
      res.status(401);
    }
    next(error);
  }
};

export { register, login };
