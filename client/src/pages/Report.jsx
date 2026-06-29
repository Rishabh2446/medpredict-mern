import React, { useEffect, useState } from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import { getProfile } from "../services/userService";
import { getMyReports } from "../services/reportService";
import toast from "react-hot-toast";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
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
  FaFilePdf,
  FaChevronLeft,
  FaIdCard,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaBriefcase,
  FaAmbulance,
  FaInfoCircle,
  FaCheckCircle,
  FaTimesCircle,
  FaSpinner
} from "react-icons/fa";

function Report() {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();

  const [report, setReport] = useState(location.state?.report || null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isPrinting, setIsPrinting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const userRes = await getProfile();
        setUser(userRes.data.user);

        if (!report) {
          const reportRes = await getMyReports();
          const reportsList = reportRes.data.reports;
          if (id) {
            const foundReport = reportsList.find((r) => r._id === id);
            setReport(foundReport || reportsList[0]);
          } else {
            setReport(reportsList[0]);
          }
        }
      } catch (error) {
        console.error(error);
        toast.error("Failed to load report. Directing to profile.");
        navigate("/profile");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, report, navigate]);

  const downloadPDF = () => {
    const element = document.getElementById("report-content");
    if (!element || !report) return;

    setIsPrinting(true);
    const toastId = toast.loading("Generating clinical PDF...");

    html2canvas(element, { scale: 2, useCORS: true }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgWidth = 210;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
      pdf.save(`MedPredict_Report_${report._id.substring(0, 8)}.pdf`);

      setIsPrinting(false);
      toast.success("PDF report downloaded!", { id: toastId });
    }).catch(err => {
      console.error(err);
      setIsPrinting(false);
      toast.error("PDF generation failed.", { id: toastId });
    });
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-screen bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent mb-4"></div>
        <div className="text-slate-600 font-semibold">Generating Diagnostics Report...</div>
      </div>
    );
  }

  if (!report || !user) {
    return (
      <div className="flex flex-col justify-center items-center h-screen bg-slate-50 p-4 text-center">
        <FaInfoCircle className="h-12 w-12 text-slate-400 mb-4" />
        <h3 className="text-lg font-bold text-slate-800">Report details unavailable</h3>
        <p className="text-slate-500 text-sm max-w-sm mt-1">Please return to your patient dashboard to select a report.</p>
        <button
          onClick={() => navigate("/profile")}
          className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-full"
        >
          Go to Dashboard
        </button>
      </div>
    );
  }

  const getBMICategory = (bmi) => {
    const val = Number(bmi);
    if (val < 18.5) return { label: "Underweight", color: "text-yellow-600" };
    if (val < 24.9) return { label: "Normal Weight", color: "text-green-600" };
    if (val < 29.9) return { label: "Overweight", color: "text-orange-600" };
    return { label: "Obese", color: "text-red-600" };
  };

  const bmiDetails = getBMICategory(report.bmi);

  return (
    <div className="min-h-screen bg-slate-50/50 p-4 sm:p-8 text-slate-800 antialiased selection:bg-blue-500 selection:text-white">
      <div className="max-w-4xl mx-auto space-y-8">

        {/* Navigation Action Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <button
            onClick={() => navigate("/profile")}
            className="inline-flex items-center space-x-1 text-slate-500 hover:text-blue-600 font-semibold text-sm transition-colors cursor-pointer"
          >
            <FaChevronLeft className="h-3 w-3" />
            <span>Back to Dashboard</span>
          </button>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={downloadPDF}
              disabled={isPrinting}
              className="inline-flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all duration-150 cursor-pointer text-sm w-full sm:w-auto"
            >
              {isPrinting ? (
                <>
                  <FaSpinner className="animate-spin h-4 w-4" />
                  <span>Preparing...</span>
                </>
              ) : (
                <>
                  <FaFilePdf className="h-4 w-4" />
                  <span>Download PDF</span>
                </>
              )}
            </button>
          </div>
        </div>
        <img
          src={`http://localhost:5000/${user.profileImage.replace(/\\/g, "/")}`}
          className="w-28 h-28 rounded-full object-cover border-4 border-blue-500"
        />
        {/* 3. Printable Report Document Block */}
        <div
          id="report-content"
          className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden p-6 sm:p-10 space-y-8"
        >
          {/* Header Banner */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-100 pb-6 gap-4">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-blue-50 rounded-2xl text-blue-600 border border-blue-100">
                <FaHeartbeat className="h-8 w-8" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">MedPredict Clinical Analysis</h1>
                <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-0.5">
                  Report ID: {report._id}
                </p>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <p className="text-xs text-slate-400 font-medium">Generated Date</p>
              <p className="font-bold text-slate-800">{new Date(report.createdAt).toLocaleString()}</p>
            </div>
          </div>

          {/* Risk Level Color-Coded Alert Banner */}
          <div className={`p-6 rounded-2xl border flex items-center justify-between gap-4 ${report.risk === "Low" ? "bg-green-50/50 border-green-200 text-green-800" :
              report.risk === "Medium" ? "bg-yellow-50/50 border-yellow-200 text-yellow-800" :
                "bg-red-50/50 border-red-200 text-red-800"
            }`}>
            <div className="flex items-center space-x-3.5">
              <div className={`p-3 rounded-xl ${report.risk === "Low" ? "bg-green-100" :
                  report.risk === "Medium" ? "bg-yellow-100" :
                    "bg-red-100"
                }`}>
                <FaHeartbeat className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider opacity-75">Assessed Health Risk</p>
                <h3 className="text-2xl font-black tracking-tight">{report.risk} Risk Category</h3>
              </div>
            </div>

            <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-bold border ${report.risk === "Low" ? "bg-green-100 border-green-300 text-green-800" :
                report.risk === "Medium" ? "bg-yellow-100 border-yellow-300 text-yellow-800" :
                  "bg-red-100 border-red-300 text-red-800"
              }`}>
              Status Active
            </span>
          </div>

          {/* Patient Details & Physical Metrics Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Left section: Patient Details */}
            <div className="space-y-4 bg-slate-50/50 p-6 rounded-2xl border border-slate-100">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 border-b pb-2 flex items-center gap-1.5">
                <FaUser className="h-3.5 w-3.5" /> Patient Profile
              </h3>

              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Name</span>
                  <span className="font-bold text-slate-800">{user.fullName}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Age & Gender</span>
                  <span className="font-bold text-slate-800">{report.age} Years • {user.gender}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Aadhaar Number</span>
                  <span className="font-bold text-slate-800">{user.aadhaarNumber}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Mobile Number</span>
                  <span className="font-bold text-slate-800">{user.mobileNumber}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Email Address</span>
                  <span className="font-bold text-slate-800 truncate max-w-[200px]">{user.email}</span>
                </div>
              </div>
            </div>

            {/* Right section: Physiological Metrics */}
            <div className="space-y-4 bg-slate-50/50 p-6 rounded-2xl border border-slate-100">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 border-b pb-2 flex items-center gap-1.5">
                <FaFileMedical className="h-3.5 w-3.5" /> Physiological Metrics
              </h3>

              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500 flex items-center gap-1"><FaRuler className="h-3.5 w-3.5" /> Height & Weight</span>
                  <span className="font-bold text-slate-800">{report.height} cm • {report.weight} kg</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500 flex items-center gap-1"><FaWeightHanging className="h-3.5 w-3.5" /> Body Mass Index (BMI)</span>
                  <span className="font-bold text-slate-855">
                    {report.bmi} <span className={`text-xs ml-1 font-bold ${bmiDetails.color}`}>({bmiDetails.label})</span>
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500 flex items-center gap-1"><FaTemperatureHigh className="h-3.5 w-3.5" /> Body Temperature</span>
                  <span className="font-bold text-slate-800">{report.bodyTemperature}°{report.temperatureUnit}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500 flex items-center gap-1"><FaTint className="h-3.5 w-3.5 text-red-500" /> Blood Glucose</span>
                  <span className="font-bold text-slate-800">{report.glucose} mg/dL</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500 flex items-center gap-1"><FaHeartbeat className="h-3.5 w-3.5" /> Blood Pressure</span>
                  <span className="font-bold text-slate-800">{report.systolicBP} / {report.diastolicBP} mmHg</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500 flex items-center gap-1"><FaHeart className="h-3.5 w-3.5 text-red-500" /> Heart Rate</span>
                  <span className="font-bold text-slate-800">{report.heartRate} bpm</span>
                </div>
              </div>
            </div>
          </div>

          {/* Lifestyle Indicators & Symptoms Block */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-slate-100 pt-6">

            {/* Lifestyle */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Lifestyle Indicators</h4>
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3.5 bg-slate-50 border border-slate-100 rounded-xl flex flex-col items-center">
                  <span className="text-slate-400 text-xs mb-1 font-medium">Smoking</span>
                  {report.smoking ? (
                    <FaCheckCircle className="text-red-500 h-5 w-5" />
                  ) : (
                    <FaTimesCircle className="text-green-500 h-5 w-5" />
                  )}
                </div>

                <div className="p-3.5 bg-slate-50 border border-slate-100 rounded-xl flex flex-col items-center">
                  <span className="text-slate-400 text-xs mb-1 font-medium">Alcohol</span>
                  {report.alcohol ? (
                    <FaCheckCircle className="text-red-500 h-5 w-5" />
                  ) : (
                    <FaTimesCircle className="text-green-500 h-5 w-5" />
                  )}
                </div>

                <div className="p-3.5 bg-slate-50 border border-slate-100 rounded-xl flex flex-col items-center">
                  <span className="text-slate-400 text-xs mb-1 font-medium">Family History</span>
                  {report.familyHistory ? (
                    <FaCheckCircle className="text-red-500 h-5 w-5" />
                  ) : (
                    <FaTimesCircle className="text-green-500 h-5 w-5" />
                  )}
                </div>
              </div>
            </div>

            {/* Symptoms */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Patient Symptoms</h4>
              {report.symptoms && report.symptoms.length > 0 ? (
                <div className="flex flex-wrap gap-2 pt-1">
                  {report.symptoms.map((symptom, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-1.5 bg-blue-50/50 text-blue-700 border border-blue-100 text-xs font-bold rounded-full"
                    >
                      {symptom}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-400 italic pt-2">No symptoms selected.</p>
              )}
            </div>

          </div>

          {/* Clinical Recommendations Card */}
          <div className="p-6 rounded-2xl bg-blue-50 border border-blue-100/60 space-y-3">
            <h4 className="text-sm font-extrabold text-blue-900 uppercase tracking-wider flex items-center gap-1.5">
              <FaInfoCircle className="h-4 w-4" /> Physician Recommendation
            </h4>
            <p className="text-sm sm:text-base text-blue-800 leading-relaxed font-semibold">
              {report.recommendation || "Maintain a healthy lifestyle and continue regular checkups."}
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Report;
