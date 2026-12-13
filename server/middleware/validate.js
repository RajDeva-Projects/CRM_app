const validateRegistration = (req, res, next) => {
  const { name, email, password } = req.body;
  const errors = {};
  if (!name?.trim() || name.trim().length < 2) errors.name = 'Name must be at least 2 characters';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '')) errors.email = 'Enter a valid email address';
  if (!password || password.length < 6) errors.password = 'Password must be at least 6 characters';
  if (Object.keys(errors).length) return res.status(400).json({ message: 'Validation failed', errors });
  next();
};

const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  const errors = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '')) errors.email = 'Enter a valid email address';
  if (!password) errors.password = 'Password is required';
  if (Object.keys(errors).length) return res.status(400).json({ message: 'Validation failed', errors });
  next();
};

const validateCustomer = (req, res, next) => {
  const { name, email, phone } = req.body;
  const errors = {};
  if (!name?.trim() || name.trim().length < 2) errors.name = 'Name must be at least 2 characters';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '')) errors.email = 'Enter a valid email address';
  if (!phone?.trim()) errors.phone = 'Phone number is required';
  if (Object.keys(errors).length) return res.status(400).json({ message: 'Validation failed', errors });
  next();
};

module.exports = { validateRegistration, validateLogin, validateCustomer };
