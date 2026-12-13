const jwt = require('jsonwebtoken');
const User = require('../models/User');

const signToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

const register = async (req, res, next) => {
  try {
    const existingUser = await User.findOne({ email: req.body.email.toLowerCase().trim() });
    if (existingUser) return res.status(409).json({ message: 'Email is already registered' });

    const user = await User.create({ name: req.body.name.trim(), email: req.body.email.trim(), password: req.body.password });
    res.status(201).json({
      token: signToken(user._id),
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.body.email.toLowerCase().trim() }).select('+password');
    if (!user || !(await user.comparePassword(req.body.password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    res.json({ token: signToken(user._id), user: { id: user._id, name: user.name, email: user.email } });
  } catch (error) {
    next(error);
  }
};

const getMe = async (req, res) => {
  res.json({ id: req.user._id, name: req.user.name, email: req.user.email });
};

module.exports = { register, login, getMe };
