import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile } from "../services/userService";
import { getMyReports } from "../services/reportService";
import {
  FaUser,
  FaEnvelope,
  FaPhoneAlt,
  FaIdCard,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaBriefcase,
  FaAmbulance,
  FaFileMedical,
  FaHeartbeat,
  FaCalendarCheck,
  FaWeight,
  FaFilePdf,
  FaClipboardList
} from "react-icons/fa";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const profileRes = await getProfile();
      const reportRes = await getMyReports();

      setUser(profileRes.data.user);
      setReports(reportRes.data.reports);
    } catch (error) {
      console.log(error);

      localStorage.removeItem("token");
      navigate("/login");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-screen bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent mb-4"></div>
        <div className="text-slate-600 font-semibold">Loading Patient Profile...</div>
      </div>
    );
  }

  const latestReport = reports[0];

  return (
    <div className="min-h-screen bg-slate-50/50 p-4 sm:p-8 text-slate-800 antialiased selection:bg-blue-500 selection:text-white">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* Top Header Panel */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <span className="text-blue-600 font-bold text-xs uppercase tracking-widest flex items-center gap-1.5">
              <FaHeartbeat className="h-3.5 w-3.5 animate-pulse" /> Patient Portal
            </span>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">Patient Dashboard</h1>
          </div>

          <button
            onClick={() => navigate("/test")}
            className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3.5 rounded-full shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-150 cursor-pointer text-sm"
          >
            <FaClipboardList className="h-4 w-4" />
            <span>
              {reports.length === 0 ? "Take Your First Test" : "Take Test Again"}
            </span>
          </button>
          <button
            onClick={() => {
              localStorage.removeItem("token");
              navigate("/login");
            }}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-full"
          >
            Logout
          </button>
        </div>

        {/* Patient Profile Card (Grid layout with circular image on left, fields on right) */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* Left section: Circular profile photo */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-slate-100 pb-6 lg:pb-0 lg:pr-8">
              <div className="relative group mb-4">
                <div className="absolute inset-0 bg-blue-100 rounded-full blur-md opacity-50 group-hover:opacity-75 transition-opacity" />
                <img
                  src={user.profileImage ? `https://medpredict-mern.onrender.com/${user.profileImage}` : "https://via.placeholder.com/150"}
                  alt="Profile"
                  className="relative w-40 h-40 rounded-full object-cover border-4 border-white shadow-md ring-4 ring-blue-500/20"
                />
              </div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100">
                Verified Patient
              </span>
            </div>

            {/* Right section: Profile Fields */}
            <div className="lg:col-span-8 space-y-6">
              <h3 className="text-lg font-bold text-slate-900 border-b border-slate-50 pb-2">Medical Profile Details</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                {/* Full Name */}
                <div className="flex items-center space-x-3.5">
                  <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600">
                    <FaUser className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Full Name</p>
                    <p className="font-bold text-slate-800">{user.fullName || "N/A"}</p>
                  </div>
                </div>

                {/* Email Address */}
                <div className="flex items-center space-x-3.5">
                  <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600">
                    <FaEnvelope className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Email Address</p>
                    <p className="font-bold text-slate-800 break-all">{user.email || "N/A"}</p>
                  </div>
                </div>

                {/* Mobile Number */}
                <div className="flex items-center space-x-3.5">
                  <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600">
                    <FaPhoneAlt className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Mobile Number</p>
                    <p className="font-bold text-slate-800">{user.mobileNumber || "N/A"}</p>
                  </div>
                </div>

                {/* Aadhaar Number */}
                <div className="flex items-center space-x-3.5">
                  <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600">
                    <FaIdCard className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Aadhaar Number</p>
                    <p className="font-bold text-slate-800">{user.aadhaarNumber || "N/A"}</p>
                  </div>
                </div>

                {/* Age & Gender */}
                <div className="flex items-center space-x-3.5">
                  <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600">
                    <FaCalendarAlt className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Age & Gender</p>
                    <p className="font-bold text-slate-800">{user.age} Years • {user.gender}</p>
                  </div>
                </div>

                {/* Occupation */}
                <div className="flex items-center space-x-3.5">
                  <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600">
                    <FaBriefcase className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Occupation</p>
                    <p className="font-bold text-slate-800">{user.occupation || "Not Specified"}</p>
                  </div>
                </div>

                {/* Emergency Contact */}
                <div className="flex items-center space-x-3.5">
                  <div className="p-2.5 rounded-xl bg-red-50 text-red-600">
                    <FaAmbulance className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Emergency Contact</p>
                    <p className="font-bold text-slate-800">{user.emergencyContact || "Not Specified"}</p>
                  </div>
                </div>

                {/* Residential Address */}
                <div className="flex items-center space-x-3.5 md:col-span-2">
                  <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600">
                    <FaMapMarkerAlt className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Residential Address</p>
                    <p className="font-bold text-slate-800">{user.address || "N/A"}</p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* Card 1: Total Reports */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-lg flex items-center space-x-4">
            <div className="p-4 bg-blue-50 rounded-2xl text-blue-600">
              <FaFileMedical className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500">Total Reports</p>
              <p className="text-2xl font-black text-slate-900">{reports.length}</p>
            </div>
          </div>

          {/* Card 2: Latest Risk */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-lg flex items-center space-x-4">
            <div className="p-4 bg-blue-50 rounded-2xl text-blue-600">
              <FaHeartbeat className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500">Latest Risk</p>
              <div className="mt-1">
                {latestReport ? (
                  <span className={`inline-flex items-center px-3 py-0.5 rounded-full text-sm font-bold border ${latestReport.risk === "Low" ? "bg-green-50 text-green-700 border-green-200" :
                    latestReport.risk === "Medium" ? "bg-yellow-50 text-yellow-700 border-yellow-200" :
                      "bg-red-50 text-red-700 border-red-200"
                    }`}>
                    {latestReport.risk}
                  </span>
                ) : (
                  <span className="text-slate-500 font-bold text-base">N/A</span>
                )}
              </div>
            </div>
          </div>

          {/* Card 3: Last Test Date */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-lg flex items-center space-x-4">
            <div className="p-4 bg-blue-50 rounded-2xl text-blue-600">
              <FaCalendarCheck className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500">Last Test Date</p>
              <p className="text-lg font-black text-slate-900">
                {latestReport ? new Date(latestReport.createdAt).toLocaleDateString() : "N/A"}
              </p>
            </div>
          </div>

          {/* Card 4: Latest BMI */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-lg flex items-center space-x-4">
            <div className="p-4 bg-blue-50 rounded-2xl text-blue-600">
              <FaWeight className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500">Latest BMI</p>
              <p className="text-2xl font-black text-slate-900">
                {latestReport ? latestReport.bmi : "N/A"}
              </p>
            </div>
          </div>



        </div>

        {/* Previous Reports Table section */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-xl font-bold text-slate-900">Previous Reports</h2>
          </div>

          {reports.length === 0 ? (
            <div className="text-center py-12 p-6">
              <FaFileMedical className="h-12 w-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-slate-800 mb-1">No reports available yet</h3>
              <p className="text-slate-500 text-sm max-w-sm mx-auto mb-6">
                Take a medical test to generate your risk analysis report and download details.
              </p>
              <button
                onClick={() => navigate("/test")}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-full transition-all cursor-pointer"
              >
                Take Your First Test
              </button>

              <button
                onClick={() => {
                  localStorage.removeItem("token");
                  navigate("/login");
                }}
                className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-full"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 font-bold uppercase text-xs tracking-wider border-b border-slate-100">
                    <th className="py-4 px-6">Test Date</th>
                    <th className="py-4 px-6">Risk Category</th>
                    <th className="py-4 px-6">BMI Index</th>
                    <th className="py-4 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {reports.map((report) => (
                    <tr key={report._id} className="hover:bg-slate-50/50 border-b border-slate-100 transition-colors">
                      <td className="py-4 px-6 font-semibold text-slate-700 text-sm">
                        {new Date(report.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${report.risk === "Low" ? "bg-green-50 text-green-700 border-green-200" :
                          report.risk === "Medium" ? "bg-yellow-50 text-yellow-700 border-yellow-200" :
                            "bg-red-50 text-red-700 border-red-200"
                          }`}>
                          {report.risk}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-slate-600 font-bold text-sm">
                        {report.bmi}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() =>
                            navigate(`/report/${report._id}`, {
                              state: {
                                report,
                              },
                            })
                          }
                          className="inline-flex items-center space-x-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 hover:text-blue-800 font-bold px-4 py-2 rounded-xl transition-all shadow-sm text-xs cursor-pointer"
                        >
                          <FaFilePdf className="h-3.5 w-3.5" />
                          <span>View / Download PDF</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default Profile;