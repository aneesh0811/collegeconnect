const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// REGISTER new user
const registerUser = async (req, res) => {
  try {
    // Extract data sent from frontend (JSON body)
    const { name, email, password } = req.body;

    // Step 1: Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: "User already exists" });

    // Step 2: Encrypt password before saving
    const salt = await bcrypt.genSalt(10);             // Generate salt
    const hashedPassword = await bcrypt.hash(password, salt); // Create hash

    // Step 3: Save user in DB with encrypted password
    const user = await User.create({ name, email, password: hashedPassword });

    // Step 4: Create JWT token (used to authenticate later)
    const token = jwt.sign(
      { id: user._id },             // Payload (user ID)
      process.env.JWT_SECRET,       // Secret key
      { expiresIn: "7d" }           // Token expiry
    );

    // Step 5: Send response
    res.status(201).json({ 
      _id: user._id, 
      name: user.name, 
      email: user.email, 
      token 
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// LOGIN existing user
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Step 1: Check if user exists
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    // Step 2: Match password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    // Step 3: Generate JWT token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    // Step 4: Send response
    res.json({ 
      _id: user._id, 
      name: user.name, 
      email: user.email, 
      token 
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { registerUser, loginUser };