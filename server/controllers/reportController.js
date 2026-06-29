import Report from "../models/Report.js";
import calculateRisk from "../utils/calculateRisk.js";

export const createReport = async (req, res) => {
    try {
        const {
            age,
            height,
            weight,
            bodyTemperature,
            temperatureUnit,
            glucose,
            systolicBP,
            diastolicBP,
            heartRate,
            smoking,
            alcohol,
            familyHistory,
            symptoms,
        } = req.body;

        // Calculate BMI
        const bmi = Number(
            (weight / ((height / 100) * (height / 100))).toFixed(2)
        );

        // Calculate Risk
        const risk = calculateRisk({
            age,
            bmi,
            glucose,
            systolicBP,
            smoking,
            alcohol,
            familyHistory,
        });

        // Recommendation
        let recommendation = "";

        if (risk === "Low") {
            recommendation =
                "Maintain a healthy lifestyle and continue regular checkups.";
        } else if (risk === "Medium") {
            recommendation =
                "Improve diet, exercise regularly, and consult a doctor.";
        } else {
            recommendation =
                "Please consult a doctor immediately for further evaluation.";
        }

        // Save Report
        const report = await Report.create({
            user: req.user.id,
            age,
            height,
            weight,
            bmi,
            bodyTemperature,
            temperatureUnit,
            glucose,
            systolicBP,
            diastolicBP,
            heartRate,
            smoking,
            alcohol,
            familyHistory,
            symptoms,
            risk,
            recommendation,
        });

        return res.status(201).json({
            success: true,
            message: "Report Generated Successfully",
            report,
        });
    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const getUserReports = async (req, res) => {
    try {
        const reports = await Report.find({
            user: req.user.id,
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            totalReports: reports.length,
            reports,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};