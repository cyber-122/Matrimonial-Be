import User from '../users/user.model.js';
import jwt from 'jsonwebtoken';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

const registerUser = async (email, password) => {
  const userExists = await User.findOne({ email });

  if (userExists) {
    throw new Error('User already exists with this email');
  }

  const user = await User.create({ email, password });
  const token = generateToken(user._id);

  return { user, token };
};

const loginUser = async (email, password) => {
  // Check if user exists and select password explicitly
  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    throw new Error('Invalid email or password');
  }

  // Check if password matches
  const isMatch = await user.matchPassword(password);
  if (!isMatch) {
    throw new Error('Invalid email or password');
  }

  const token = generateToken(user._id);

  return { user, token };
};

export { registerUser, loginUser };
