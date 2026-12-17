
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/userModel.js";
import Student from "../models/studentModel.js";

// REGISTER USER (ADMIN ONLY)
export const register = async (req, res) => {
    try {
        const { name, email, password, role, student } = req.body;

        if (!name || !email || !password || !role) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            });
        }

        if (!["admin", "teacher", "student"].includes(role)) {
            return res.status(400).json({
                success: false,
                message: "Invalid role"
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }

        if (role === "student") {
            if (!student) {
                return res.status(400).json({
                    success: false,
                    message: "Student reference is required"
                });
            }

            const studentExists = await Student.findById(student);

            if (!studentExists) {
                return res.status(404).json({
                    success: false,
                    message: "Student record not found"
                });
            }

            const alreadyLinked = await User.findOne({ student });

            if (alreadyLinked) {
                return res.status(409).json({
                    success: false,
                    message: "This student already has an account"
                });
            }
        }

        const user = await User.create({
            name,
            email,
            password,
            role,
            ...(role === "student" && { student })
        });

        return res.status(201).json({
            success: true,
            message: "Account created successfully",
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// LOGIN USER
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        return res.status(200).json({
            success: true,
            message: "You have been logged in successfully",
            token
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET LOGGED-IN USER
export const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
            .select("-password")
            .populate("student");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "User information retrieved successfully",
            data: user
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
