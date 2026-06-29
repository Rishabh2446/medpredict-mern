import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FaHeartbeat, FaEye, FaEyeSlash, FaSpinner, FaCamera, FaUserCircle } from 'react-icons/fa';
import { useNavigate } from "react-router-dom";
import { signupUser } from "../services/authService";
import toast from "react-hot-toast";

function Signup() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobileNumber: '',
    aadhaarNumber: '',
    age: '',
    gender: '',
    address: '',
    password: '',
    confirmPassword: '',
    emergencyContact: '',
    occupation: '',
  });

  const [profileImage, setProfileImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Error States
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setErrors({ ...errors, profileImage: 'Image size should be less than 2MB' });
        return;
      }
      setProfileImage(file);
      setImagePreview(URL.createObjectURL(file));
      setErrors({ ...errors, profileImage: '' });
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current.click();
  };

  const validateForm = () => {
    const tempErrors = {};

    if (!formData.fullName.trim()) tempErrors.fullName = 'Full Name is required';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      tempErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }

    const mobileRegex = /^[0-9]{10}$/;
    if (!formData.mobileNumber) {
      tempErrors.mobileNumber = 'Mobile number is required';
    } else if (!mobileRegex.test(formData.mobileNumber)) {
      tempErrors.mobileNumber = 'Please enter a valid 10-digit mobile number';
    }

    const aadhaarRegex = /^[0-9]{12}$/;
    if (!formData.aadhaarNumber) {
      tempErrors.aadhaarNumber = 'Aadhaar number is required';
    } else if (!aadhaarRegex.test(formData.aadhaarNumber)) {
      tempErrors.aadhaarNumber = 'Please enter a valid 12-digit Aadhaar number';
    }

    if (!formData.age) {
      tempErrors.age = 'Age is required';
    } else if (isNaN(formData.age) || parseInt(formData.age) <= 0 || parseInt(formData.age) > 120) {
      tempErrors.age = 'Please enter a valid age (1-120)';
    }

    if (!formData.gender) tempErrors.gender = 'Gender is required';
    if (!formData.address.trim()) tempErrors.address = 'Address is required';

    if (!formData.password) {
      tempErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters long';
    }

    if (!formData.confirmPassword) {
      tempErrors.confirmPassword = 'Confirm Password is required';
    } else if (formData.password !== formData.confirmPassword) {
      tempErrors.confirmPassword = 'Passwords do not match';
    }

    // Optional emergency contact check
    if (formData.emergencyContact && !mobileRegex.test(formData.emergencyContact)) {
      tempErrors.emergencyContact = 'Please enter a valid 10-digit contact number';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setGeneralError("");

    if (!validateForm()) return;

    try {
      setIsLoading(true);

      const data = new FormData();

      data.append("fullName", formData.fullName);
      data.append("email", formData.email);
      data.append("password", formData.password);
      data.append("mobileNumber", formData.mobileNumber);
      data.append("aadhaarNumber", formData.aadhaarNumber);
      data.append("age", formData.age);
      data.append("gender", formData.gender);
      data.append("address", formData.address);
      data.append("occupation", formData.occupation);
      data.append("emergencyContact", formData.emergencyContact);

      if (profileImage) {
        data.append("profileImage", profileImage);
      }

      const response = await signupUser(data);

      localStorage.setItem("token", response.data.token);

      toast.success("Account Created Successfully");

      navigate("/profile");

    } catch (error) {

      console.log(error);

      setGeneralError(
        error.response?.data?.message || "Signup Failed"
      );

    } finally {

      setIsLoading(false);

    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      {/* Background blobs */}
      <div className="absolute top-10 left-10 -z-10 h-96 w-96 rounded-full bg-cyan-100/40 blur-3xl" />
      <div className="absolute bottom-10 right-10 -z-10 h-96 w-96 rounded-full bg-blue-100/40 blur-3xl" />

      {/* Form container */}
      <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-100 shadow-2xl max-w-3xl w-full">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <Link to="/" className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors mb-4">
            <div className="p-3 bg-blue-50 rounded-2xl border border-blue-100 shadow-sm">
              <FaHeartbeat className="h-8 w-8" />
            </div>
          </Link>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Create Your Account</h2>
          <p className="text-slate-500 text-sm mt-1">Set up your health profile with MedPredict today</p>
        </div>

        {generalError && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 text-red-700 text-sm font-medium">
            ⚠️ {generalError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Profile Picture Upload Box */}
          <div className="flex flex-col items-center justify-center mb-8">
            <div
              onClick={triggerFileSelect}
              className="relative group h-28 w-28 rounded-full border-2 border-dashed border-slate-300 hover:border-blue-500 bg-slate-50 flex flex-col items-center justify-center cursor-pointer overflow-hidden transition-all duration-300 shadow-inner"
            >
              {imagePreview ? (
                <>
                  <img src={imagePreview} alt="Preview" className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <FaCamera className="text-white h-6 w-6" />
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center p-4">
                  <FaUserCircle className="text-slate-400 h-10 w-10 mb-1" />
                  <span className="text-[10px] text-slate-500 font-semibold group-hover:text-blue-500 transition-colors text-center">
                    Upload Photo
                  </span>
                </div>
              )}
            </div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageChange}
              accept="image/*"
              className="hidden"
            />
            {errors.profileImage && (
              <p className="text-red-600 text-xs mt-2 font-medium">{errors.profileImage}</p>
            )}
          </div>

          {/* Form Grid (2 Columns on Desktop) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Full Name */}
            <div>
              <label htmlFor="fullName" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                name="fullName"
                id="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="John Doe"
                className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition-all text-slate-900 text-sm ${errors.fullName
                    ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500'
                    : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-500'
                  }`}
              />
              {errors.fullName && <p className="text-red-600 text-xs mt-1.5 font-medium">{errors.fullName}</p>}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition-all text-slate-900 text-sm ${errors.email
                    ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500'
                    : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-500'
                  }`}
              />
              {errors.email && <p className="text-red-600 text-xs mt-1.5 font-medium">{errors.email}</p>}
            </div>

            {/* Mobile Number */}
            <div>
              <label htmlFor="mobileNumber" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Mobile Number
              </label>
              <input
                type="tel"
                name="mobileNumber"
                id="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleChange}
                maxLength={10}
                placeholder="9876543210"
                className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition-all text-slate-900 text-sm ${errors.mobileNumber
                    ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500'
                    : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-500'
                  }`}
              />
              {errors.mobileNumber && <p className="text-red-600 text-xs mt-1.5 font-medium">{errors.mobileNumber}</p>}
            </div>

            {/* Aadhaar Number */}
            <div>
              <label htmlFor="aadhaarNumber" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Aadhaar Number
              </label>
              <input
                type="text"
                maxLength={12}
                name="aadhaarNumber"
                id="aadhaarNumber"
                value={formData.aadhaarNumber}
                onChange={handleChange}
                placeholder="123456789012"
                className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition-all text-slate-900 text-sm ${errors.aadhaarNumber
                    ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500'
                    : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-500'
                  }`}
              />
              {errors.aadhaarNumber && <p className="text-red-600 text-xs mt-1.5 font-medium">{errors.aadhaarNumber}</p>}
            </div>

            {/* Age */}
            <div>
              <label htmlFor="age" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Age
              </label>
              <input
                type="number"
                name="age"
                id="age"
                min={1}
                max={120}
                value={formData.age}
                onChange={handleChange}
                placeholder="25"
                className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition-all text-slate-900 text-sm ${errors.age
                    ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500'
                    : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-500'
                  }`}
              />
              {errors.age && <p className="text-red-600 text-xs mt-1.5 font-medium">{errors.age}</p>}
            </div>

            {/* Gender */}
            <div>
              <label htmlFor="gender" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Gender
              </label>
              <select
                name="gender"
                id="gender"
                value={formData.gender}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition-all text-slate-900 bg-white text-sm ${errors.gender
                    ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500'
                    : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-500'
                  }`}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
              {errors.gender && <p className="text-red-600 text-xs mt-1.5 font-medium">{errors.gender}</p>}
            </div>

            {/* Address */}
            <div className="md:col-span-2">
              <label htmlFor="address" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Address
              </label>
              <textarea
                name="address"
                id="address"
                rows="2"
                value={formData.address}
                onChange={handleChange}
                placeholder="123 Main St, New York, NY"
                className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition-all text-slate-900 text-sm ${errors.address
                    ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500'
                    : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-500'
                  }`}
              />
              {errors.address && <p className="text-red-600 text-xs mt-1.5 font-medium">{errors.address}</p>}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  id="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={`w-full pl-4 pr-10 py-3 rounded-xl border focus:outline-none focus:ring-2 transition-all text-slate-900 text-sm ${errors.password
                      ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500'
                      : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-500'
                    }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none"
                >
                  {showPassword ? <FaEyeSlash className="h-4 w-4" /> : <FaEye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="text-red-600 text-xs mt-1.5 font-medium">{errors.password}</p>}
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  id="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={`w-full pl-4 pr-10 py-3 rounded-xl border focus:outline-none focus:ring-2 transition-all text-slate-900 text-sm ${errors.confirmPassword
                      ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500'
                      : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-500'
                    }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none"
                >
                  {showConfirmPassword ? <FaEyeSlash className="h-4 w-4" /> : <FaEye className="h-4 w-4" />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-red-600 text-xs mt-1.5 font-medium">{errors.confirmPassword}</p>
              )}
            </div>

            {/* Emergency Contact (Optional) */}
            <div>
              <label htmlFor="emergencyContact" className="block text-sm font-semibold text-slate-500 mb-1.5">
                Emergency Contact <span className="text-slate-400 text-xs font-normal">(Optional)</span>
              </label>
              <input
                type="tel"
                name="emergencyContact"
                id="emergencyContact"
                value={formData.emergencyContact}
                onChange={handleChange}
                placeholder="9876543211"
                className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition-all text-slate-900 text-sm ${errors.emergencyContact
                    ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500'
                    : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-500'
                  }`}
              />
              {errors.emergencyContact && (
                <p className="text-red-600 text-xs mt-1.5 font-medium">{errors.emergencyContact}</p>
              )}
            </div>

            {/* Occupation (Optional) */}
            <div>
              <label htmlFor="occupation" className="block text-sm font-semibold text-slate-500 mb-1.5">
                Occupation <span className="text-slate-400 text-xs font-normal">(Optional)</span>
              </label>
              <input
                type="text"
                name="occupation"
                id="occupation"
                value={formData.occupation}
                onChange={handleChange}
                placeholder="Software Engineer"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-900 text-sm"
              />
            </div>

          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full flex items-center justify-center space-x-2 py-4 px-6 rounded-xl text-white font-bold shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-150 cursor-pointer ${isLoading ? 'bg-blue-400 hover:bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
                }`}
            >
              {isLoading ? (
                <>
                  <FaSpinner className="animate-spin h-5 w-5" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <span>Create Account</span>
              )}
            </button>
          </div>

        </form>

        {/* Footer Redirect */}
        <div className="mt-8 text-center border-t border-slate-100 pt-6">
          <p className="text-sm text-slate-600">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-600 hover:text-blue-700 font-bold">
              Login
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}

export default Signup;
