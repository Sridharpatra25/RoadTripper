import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// --- User Registration ---
export const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User with this email already exists.' });
    }

    // Create a new user
    const newUser = new User({ username, email, password });
    await newUser.save();

    res.status(201).json({ message: 'User registered successfully!' });
  } catch (error) {
    // THIS IS THE NEW, IMPORTANT LINE
    console.error('REGISTRATION ERROR:', error); 
    res.status(500).json({ message: 'Server error during registration.' });
  }
};

// --- User Login ---
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials.' });
    }

    // Compare provided password with stored hashed password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials.' });
    }

    // Create a JWT payload
    const payload = {
      user: {
        id: user.id,
      },
    };

    // Sign the token
    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '7d' }, 
      (err, token) => {
        if (err) throw err;
        res.status(200).json({
          token,
          user: { id: user.id, username: user.username, email: user.email },
        });
      }
    );
  } catch (error) {
    // THIS IS THE NEW, IMPORTANT LINE
    console.error('LOGIN ERROR:', error); 
    res.status(500).json({ message: 'Server error during login.' });
  }
};