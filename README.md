# 🩺 MedPredict - AI Inspired Health Risk Prediction System

> A full-stack MERN healthcare application that predicts a user's health risk based on medical parameters, generates personalized recommendations, stores previous reports, and allows downloading professional PDF medical reports.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green?logo=mongodb)
![JWT](https://img.shields.io/badge/Auth-JWT-orange)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-blue?logo=tailwindcss)

---

## 📌 Project Overview

MedPredict is a modern healthcare web application built using the MERN stack. It enables users to securely register, complete a health assessment, calculate their health risk based on multiple medical parameters, generate downloadable PDF reports, and maintain a history of previous health reports.

The application demonstrates complete full-stack development including authentication, database management, REST APIs, protected routes, file uploads, PDF generation, and responsive UI design.

---

# 🚀 Features

## 👤 User Authentication

- Secure User Registration
- Login using JWT Authentication
- Password Hashing using bcrypt
- Protected Routes
- Logout Functionality

---

## 🧑 Patient Profile

- Upload Profile Image
- Personal Information
- Medical Information
- Previous Health Reports
- Dashboard Overview

---

## 🩺 Health Risk Assessment

Users can enter:

- Height
- Weight
- Body Temperature
- Blood Glucose
- Blood Pressure
- Heart Rate
- Smoking Status
- Alcohol Consumption
- Family History
- Symptoms

The application automatically calculates:

- BMI
- Health Risk Level
- Personalized Medical Recommendation

---

## 📄 Medical Report

Every assessment generates a professional report containing:

- Patient Information
- Health Parameters
- BMI
- Risk Level
- Recommendations
- Report Date
- Report ID

---

## 📥 PDF Download

Users can download their medical report as a professionally formatted PDF.

---

## 📊 Previous Reports

- View all previous reports
- Open any report
- Download previous reports again

---

# 🛠 Tech Stack

## Frontend

- React.js
- React Router DOM
- Tailwind CSS
- Axios
- React Icons
- jsPDF
- html2canvas

---

## Backend

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- bcryptjs
- Multer
- CORS
- dotenv

---

# 📂 Project Structure

```
MedPredict-MERN
│
├── client
│   ├── src
│   ├── public
│   └── package.json
│
├── server
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── utils
│   └── server.js
│
└── README.md
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/MedPredict-MERN.git
```

```bash
cd MedPredict-MERN
```

---

## Install Frontend

```bash
cd client
npm install
```

---

## Install Backend

```bash
cd ../server
npm install
```

---

# 🔑 Environment Variables

Create a `.env` file inside the **server** folder.

```env
PORT=5000

MONGODB_URI=your_mongodb_atlas_connection_string

JWT_SECRET=your_secret_key
```

---

# ▶️ Run Backend

```bash
cd server
npm run dev
```

---

# ▶️ Run Frontend

```bash
cd client
npm run dev
```

---

# 📸 Application Workflow

```
Home
   │
   ▼
Signup / Login
   │
   ▼
Profile Dashboard
   │
   ▼
Health Assessment
   │
   ▼
Risk Prediction
   │
   ▼
Medical Report
   │
   ▼
Download PDF
   │
   ▼
Previous Reports
```

---

# 📚 REST API Endpoints

## Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/auth/signup` | Register User |
| POST | `/api/auth/login` | Login User |

---

## User

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/user/profile` | User Profile |

---

## Reports

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/report/create` | Generate Report |
| GET | `/api/report/history` | Previous Reports |
| GET | `/api/report/:id` | Get Report By ID |

---

# 🎯 Future Improvements

- AI/ML Based Prediction Model
- Doctor Dashboard
- Appointment Booking
- Email Report Sharing
- Health Trend Analytics
- Dark Mode
- Multi-language Support
- OTP Verification

---

# 👨‍💻 Developed By

**Rishabh Gupta**

B.Tech Computer Science Engineering

Full Stack MERN Developer

📧 Email: your-email@example.com

🔗 LinkedIn: https://linkedin.com/in/your-profile

💻 GitHub: https://github.com/YOUR_USERNAME

---

# ⭐ If you like this project

Give this repository a ⭐ on GitHub.
