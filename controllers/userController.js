import { User } from "../model/user.js";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const handleGetAllUsers = async (req, res) => {
    try {
  const userData = await User.find();
  return res.json(userData);       
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
}

export const handlePostUser = async (req, res) => {
    try {
     const {firstName, lastName, email, password} = req.body;  
      // Check for existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: ["Email already exists"] });
    }
    // Password Hashing
      const hashPassword = await bcrypt.hash(password, 10);

    // Create and Save User
       const newUser = new User({
        firstName,
        lastName,
        email,
        password : hashPassword
       }) 
       await newUser.save();
         res.status(201).json({message: 'User Registered Successfully'})
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
}

// Login Controller
export const handleLoginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};