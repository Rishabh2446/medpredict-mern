import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: true,
            trim: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        password: {
            type: String,
            required: true,
        },

        mobileNumber: {
            type: String,
            required: true,
            unique: true,
        },

        aadhaarNumber: {
            type: String,
            required: true,
            unique: true,
        },

        age: {
            type: Number,
            required: true,
            min: 1,
            max: 120,
        },

        gender: {
            type: String,
            enum: ["Male", "Female", "Other"],
            required: true,
        },

        address: {
            type: String,
            required: true,
        },

        occupation: {
            type: String,
            default: "",
        },

        emergencyContact: {
            type: String,
            default: "",
        },

        profileImage: {
            type: String,
            default: "",
        },

        role: {
            type: String,
            enum: ["User", "Admin"],
            default: "User",
        },
    },
    {
        timestamps: true,
    }
);

const User = mongoose.model("User", userSchema);

export default User;