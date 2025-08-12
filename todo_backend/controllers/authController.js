const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { registerSchema } = require('../utils/validators');


// Register new user
exports.register = async (req, res) => {
  try {
    const { error } = registerSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });
    const { name, email, mobile, password, county, city, state, gender } = req.body;

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'Email already registered.' });

    const user = await User.create({ name, email, mobile, password, county, city, state, gender });
    res.status(201).json({ message: 'User registered successfully.',name:user.name });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Login user
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials.' });

    const isMatch = await user.matchPassword(password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials.' });

    // Generate JWT
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

    res.json({
      token,
      user: {
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        county: user.county,
        city: user.city,
        state: user.state,
        gender: user.gender
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};