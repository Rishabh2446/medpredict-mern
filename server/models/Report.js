import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        age: {
            type: Number,
            required: true,
        },

        height: {
            type: Number,
            required: true,
        },

        weight: {
            type: Number,
            required: true,
        },

        bmi: {
            type: Number,
            required: true,
        },

        bodyTemperature: {
            type: Number,
            required: true,
        },

        temperatureUnit: {
            type: String,
            enum: ["C", "F"],
            required: true,
        },

        glucose: {
            type: Number,
            required: true,
        },

        systolicBP: {
            type: Number,
            required: true,
        },

        diastolicBP: {
            type: Number,
            required: true,
        },

        heartRate: {
            type: Number,
            required: true,
        },

        smoking: {
            type: Boolean,
            default: false,
        },

        alcohol: {
            type: Boolean,
            default: false,
        },

        familyHistory: {
            type: Boolean,
            default: false,
        },

        symptoms: {
            type: [String],
            default: [],
        },

        risk: {
            type: String,
            enum: ["Low", "Medium", "High"],
            required: true,
        },

        recommendation: {
            type: String,
            default: "",
        },

        pdfPath: {
            type: String,
            default: "",
        },
    },
    {
        timestamps: true,
    }
);

const Report = mongoose.model("Report", reportSchema);

export default Report;