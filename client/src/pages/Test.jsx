import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile } from "../services/userService";
import { createReport } from "../services/reportService";
import toast from "react-hot-toast";
import {
  FaHeartbeat,
  FaUser,
  FaCalendarAlt,
  FaVenusMars,
  FaRuler,
  FaWeightHanging,
  FaTemperatureHigh,
  FaTint,
  FaHeart,
  FaFileMedical,
  FaSpinner,
  FaChevronLeft
} from "react-icons/fa";

function Test() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [isFetchingUser, setIsFetchingUser] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    height: "",
    weight: "",
    bodyTemperature: "",
    temperatureUnit: "C",
    glucose: "",
    systolicBP: "",
    diastolicBP: "",
    heartRate: "",
    smoking: false,
    alcohol: false,
    familyHistory: false,
    symptoms: [],
  });

  const availableSymptoms = [
    "Fatigue",
    "Headache",
    "Dizziness",
    "Chest Pain",
    "Shortness of Breath",
    "Frequent Urination",
    "Blurred Vision"
  ];

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await getProfile();
        setUser(response.data.user);

        if (response.data.user.gender !== "Female") {
          toast.error(
            "Pregnancy risk assessment is available only for female patients."
          );

          navigate("/profile");
          return;
        }
      } catch (error) {
        console.error(error);
        toast.error("Session expired. Please log in again.");
        localStorage.removeItem("token");
        navigate("/login");
      } finally {
        setIsFetchingUser(false);
      }
    };
    fetchUser();
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSymptomChange = (symptom) => {
    setFormData((prev) => {
      const isSelected = prev.symptoms.includes(symptom);
      const updatedSymptoms = isSelected
        ? prev.symptoms.filter((s) => s !== symptom)
        : [...prev.symptoms, symptom];
      return { ...prev, symptoms: updatedSymptoms };
    });
  };

  const calculateBMI = () => {
    const h = Number(formData.height) / 100;
    const w = Number(formData.weight);
    if (h > 0 && w > 0) {
      return (w / (h * h)).toFixed(1);
    }
    return null;
  };

  const bmiValue = calculateBMI();

  const getBMICategory = (bmi) => {
    if (!bmi) return { label: "Enter height & weight", color: "text-slate-400", bg: "bg-slate-50", border: "border-slate-100" };
    const val = Number(bmi);
    if (val < 18.5) return { label: "Underweight", color: "text-yellow-600", bg: "bg-yellow-50", border: "border-yellow-200" };
    if (val < 24.9) return { label: "Normal Weight", color: "text-green-600", bg: "bg-green-50", border: "border-green-200" };
    if (val < 29.9) return { label: "Overweight", color: "text-orange-600", bg: "bg-orange-50", border: "border-orange-200" };
    return { label: "Obese", color: "text-red-600", bg: "bg-red-50", border: "border-red-200" };
  };

  const bmiCategory = getBMICategory(bmiValue);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error("User profile is not loaded.");
      return;
    }

    if (
      !formData.height ||
      !formData.weight ||
      !formData.bodyTemperature ||
      !formData.glucose ||
      !formData.systolicBP ||
      !formData.diastolicBP ||
      !formData.heartRate
    ) {
      toast.error("Please fill in all medical parameters");
      return;
    }

    try {
      setIsLoading(true);
      const payload = {
        ...formData,
        age: user.age,
        height: Number(formData.height),
        weight: Number(formData.weight),
        bodyTemperature: Number(formData.bodyTemperature),
        glucose: Number(formData.glucose),
        systolicBP: Number(formData.systolicBP),
        diastolicBP: Number(formData.diastolicBP),
        heartRate: Number(formData.heartRate),
      };

      const response = await createReport(payload);

      toast.success("Health risk assessment generated successfully!");

      navigate(`/report/${response.data.report._id}`, {
        state: {
          report: response.data.report
        }
      });
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to create assessment");
    } finally {
      setIsLoading(false);
    }
  };

  if (isFetchingUser) {
    return (
      <div className="flex flex-col justify-center items-center h-screen bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent mb-4"></div>
        <div className="text-slate-600 font-semibold">Loading Health Portal...</div>
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-slate-50/50 p-4 sm:p-8 text-slate-800 antialiased selection:bg-blue-500 selection:text-white">
      <div className="max-w-4xl mx-auto space-y-8">

        {/* Header Panel */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate("/profile")}
            className="inline-flex items-center space-x-1 text-slate-500 hover:text-blue-600 font-semibold text-sm transition-colors cursor-pointer"
          >
            <FaChevronLeft className="h-3 w-3" />
            <span>Back to Dashboard</span>
          </button>

          <div className="text-right">
            <span className="text-blue-600 font-bold text-xs uppercase tracking-widest flex items-center gap-1 justify-end">
              <FaHeartbeat className="h-3.5 w-3.5 animate-pulse" /> Clinical Screening
            </span>
          </div>
        </div>

        {/* 1. Patient Information Card */}
        {user && (
          <div className="bg-white rounded-3xl border border-slate-100 shadow-lg p-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center space-x-4">
              <div className="h-14 w-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                <FaUser className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Patient Name</p>
                <h2 className="text-xl font-bold text-slate-900">{user.fullName}</h2>
              </div>
            </div>

            <div className="flex items-center gap-8 border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-8 w-full md:w-auto justify-around md:justify-start">
              <div>
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider flex items-center gap-1.5">
                  <FaCalendarAlt className="text-slate-400" /> Age
                </p>
                <p className="font-bold text-slate-800 text-lg mt-0.5">{user.age} Years</p>
              </div>

              <div>
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider flex items-center gap-1.5">
                  <FaVenusMars className="text-slate-400" /> Gender
                </p>
                <p className="font-bold text-slate-800 text-lg mt-0.5">{user.gender}</p>
              </div>
            </div>
          </div>
        )}

        {/* 2. Health Assessment Form */}
        <form onSubmit={handleSubmit} className="space-y-8">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Left/Main Column - Physiological Metrics */}
            <div className="md:col-span-2 space-y-6 bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-xl">
              <h3 className="text-lg font-bold text-slate-900 border-b border-slate-50 pb-2 flex items-center gap-2">
                <FaFileMedical className="text-blue-500" /> Physiological Parameters
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Height */}
                <div>
                  <label htmlFor="height" className="block text-sm font-semibold text-slate-700 mb-1.5 flex items-center gap-1">
                    <FaRuler className="text-slate-400 h-3.5 w-3.5" /> Height (cm)
                  </label>
                  <input
                    type="number"
                    name="height"
                    id="height"
                    required
                    value={formData.height}
                    onChange={handleChange}
                    placeholder="e.g. 175"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-900 text-sm"
                  />
                </div>

                {/* Weight */}
                <div>
                  <label htmlFor="weight" className="block text-sm font-semibold text-slate-700 mb-1.5 flex items-center gap-1">
                    <FaWeightHanging className="text-slate-400 h-3.5 w-3.5" /> Weight (kg)
                  </label>
                  <input
                    type="number"
                    name="weight"
                    id="weight"
                    required
                    value={formData.weight}
                    onChange={handleChange}
                    placeholder="e.g. 70"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-900 text-sm"
                  />
                </div>

                {/* Body Temperature */}
                <div>
                  <label htmlFor="bodyTemperature" className="block text-sm font-semibold text-slate-700 mb-1.5 flex items-center gap-1">
                    <FaTemperatureHigh className="text-slate-400 h-3.5 w-3.5" /> Body Temperature
                  </label>
                  <div className="flex rounded-xl overflow-hidden border border-slate-200 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all">
                    <input
                      type="number"
                      step="0.1"
                      name="bodyTemperature"
                      id="bodyTemperature"
                      required
                      value={formData.bodyTemperature}
                      onChange={handleChange}
                      placeholder={formData.temperatureUnit === "C" ? "e.g. 36.8" : "e.g. 98.6"}
                      className="w-full px-4 py-3 focus:outline-none text-slate-900 text-sm border-r border-slate-200"
                    />
                    <select
                      name="temperatureUnit"
                      value={formData.temperatureUnit}
                      onChange={handleChange}
                      className="bg-slate-50 px-3 text-sm font-bold text-slate-600 focus:outline-none cursor-pointer"
                    >
                      <option value="C">°C</option>
                      <option value="F">°F</option>
                    </select>
                  </div>
                </div>

                {/* Blood Glucose */}
                <div>
                  <label htmlFor="glucose" className="block text-sm font-semibold text-slate-700 mb-1.5 flex items-center gap-1">
                    <FaTint className="text-red-500 h-3.5 w-3.5" /> Blood Glucose (mg/dL)
                  </label>
                  <input
                    type="number"
                    name="glucose"
                    id="glucose"
                    required
                    value={formData.glucose}
                    onChange={handleChange}
                    placeholder="e.g. 90"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-900 text-sm"
                  />
                </div>

                {/* Blood Pressure Systolic */}
                <div>
                  <label htmlFor="systolicBP" className="block text-sm font-semibold text-slate-700 mb-1.5 flex items-center gap-1">
                    <FaHeartbeat className="text-slate-400 h-3.5 w-3.5" /> Systolic BP (mmHg)
                  </label>
                  <input
                    type="number"
                    name="systolicBP"
                    id="systolicBP"
                    required
                    value={formData.systolicBP}
                    onChange={handleChange}
                    placeholder="e.g. 120"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-900 text-sm"
                  />
                </div>

                {/* Blood Pressure Diastolic */}
                <div>
                  <label htmlFor="diastolicBP" className="block text-sm font-semibold text-slate-700 mb-1.5 flex items-center gap-1">
                    <FaHeartbeat className="text-slate-400 h-3.5 w-3.5" /> Diastolic BP (mmHg)
                  </label>
                  <input
                    type="number"
                    name="diastolicBP"
                    id="diastolicBP"
                    required
                    value={formData.diastolicBP}
                    onChange={handleChange}
                    placeholder="e.g. 80"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-900 text-sm"
                  />
                </div>

                {/* Heart Rate */}
                <div>
                  <label htmlFor="heartRate" className="block text-sm font-semibold text-slate-700 mb-1.5 flex items-center gap-1">
                    <FaHeart className="text-red-500 h-3.5 w-3.5" /> Heart Rate (bpm)
                  </label>
                  <input
                    type="number"
                    name="heartRate"
                    id="heartRate"
                    required
                    value={formData.heartRate}
                    onChange={handleChange}
                    placeholder="e.g. 72"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-900 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Right Column - Live BMI preview & switches */}
            <div className="space-y-6">

              {/* BMI Live Preview Box */}
              <div className={`p-6 rounded-3xl border transition-all duration-300 shadow-lg ${bmiCategory.bg} ${bmiCategory.border}`}>
                <div className="flex items-center space-x-3 text-slate-500">
                  <FaWeightHanging className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Live BMI Metric</span>
                </div>

                <div className="mt-4">
                  <p className="text-4xl font-black text-slate-900 tracking-tight">
                    {bmiValue || "0.0"}
                  </p>
                  <p className={`text-sm font-extrabold mt-1.5 ${bmiCategory.color}`}>
                    {bmiCategory.label}
                  </p>
                </div>
                <div className="mt-4 text-xs text-slate-500 leading-relaxed border-t border-slate-200/50 pt-3">
                  BMI is calculated dynamically from your inputted weight and height parameters.
                </div>
              </div>

              {/* Lifestyle / Family History switches */}
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-lg space-y-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-50 pb-2">
                  History & Lifestyle
                </h4>

                {/* Smoking */}
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-700">Tobacco Smoking</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      name="smoking"
                      checked={formData.smoking}
                      onChange={handleChange}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:height-5 after:width-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                {/* Alcohol */}
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-700">Alcohol Intake</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      name="alcohol"
                      checked={formData.alcohol}
                      onChange={handleChange}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:height-5 after:width-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                {/* Family History */}
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-700">Family History Risk</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      name="familyHistory"
                      checked={formData.familyHistory}
                      onChange={handleChange}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:height-5 after:width-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

              </div>

            </div>

          </div>

          {/* 3. Symptoms Select Box */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900 border-b border-slate-50 pb-2">
              Associated Symptoms
            </h3>
            <p className="text-xs text-slate-500">Select any symptoms currently experienced by the patient:</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {availableSymptoms.map((symptom) => {
                const isSelected = formData.symptoms.includes(symptom);
                return (
                  <button
                    key={symptom}
                    type="button"
                    onClick={() => handleSymptomChange(symptom)}
                    className={`p-3.5 rounded-2xl text-left border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${isSelected
                      ? "bg-blue-50 border-blue-500 text-blue-700 shadow-sm"
                      : "bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                      }`}
                  >
                    {symptom}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Calculate Risk Action Button */}
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full flex items-center justify-center space-x-2 py-4 px-6 rounded-2xl text-white font-extrabold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-150 cursor-pointer ${isLoading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
              }`}
          >
            {isLoading ? (
              <>
                <FaSpinner className="animate-spin h-5 w-5" />
                <span>Processing Risk Indicators...</span>
              </>
            ) : (
              <span>Calculate Risk Indicators</span>
            )}
          </button>

        </form>

      </div>
    </div>
  );
}

export default Test;
