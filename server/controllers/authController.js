import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// ========================= SIGNUP =========================
export const signup = async (req, res) => {
    try {
        const {
            fullName,
            email,
            password,
            mobileNumber,
            aadhaarNumber,
            age,
            gender,
            address,
            occupation,
            emergencyContact,
        } = req.body;

        // Validation
        if (
            !fullName ||
            !email ||
            !password ||
            !mobileNumber ||
            !aadhaarNumber ||
            !age ||
            !gender ||
            !address
        ) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields",
            });
        }

        // Check existing email
        const emailExists = await User.findOne({ email });

        if (emailExists) {
            return res.status(400).json({
                success: false,
                message: "Email already registered",
            });
        }

        // Check mobile
        const mobileExists = await User.findOne({ mobileNumber });

        if (mobileExists) {
            return res.status(400).json({
                success: false,
                message: "Mobile number already exists",
            });
        }

        // Check Aadhaar
        const aadhaarExists = await User.findOne({ aadhaarNumber });

        if (aadhaarExists) {
            return res.status(400).json({
                success: false,
                message: "Aadhaar already exists",
            });
        }

        // Hash Password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Image Path
        const profileImage = req.file ? req.file.path : "";

        // Create User
        const user = await User.create({
            fullName,
            email,
            password: hashedPassword,
            mobileNumber,
            aadhaarNumber,
            age,
            gender,
            address,
            occupation,
            emergencyContact,
            profileImage,
        });

        // Generate JWT
        const token = jwt.sign(
            {
                id: user._id,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d",
            }
        );

        return res.status(201).json({
            success: true,
            message: "Signup Successful",
            token,
            user,
        });
    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// ========================= LOGIN =========================

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check if email and password are provided
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and Password are required",
            });
        }

        // Find user
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid Password",
            });
        }

        // Generate JWT
        const token = jwt.sign(
            {
                id: user._id,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d",
            }
        );

        // Don't send password
        const userResponse = {
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
            mobileNumber: user.mobileNumber,
            aadhaarNumber: user.aadhaarNumber,
            age: user.age,
            gender: user.gender,
            address: user.address,
            occupation: user.occupation,
            emergencyContact: user.emergencyContact,
            profileImage: user.profileImage,
            role: user.role,
        };

        return res.status(200).json({
            success: true,
            message: "Login Successful",
            token,
            user: userResponse,
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};