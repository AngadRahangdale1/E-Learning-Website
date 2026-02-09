# 🎓 E-Learning Platform

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Status](https://img.shields.io/badge/status-Active-success.svg)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)

> An interactive e-learning platform designed to connect students and teachers in a digital learning environment.

## 🌟 Overview

The **E-Learning Platform** connects students and instructors seamlessly. Students can browse diverse courses, enroll, and track their progress, while instructors can easily create, manage, and monetize their content. Built with a focus on simplicity, performance, and accessibility.

## 🚀 Tech Stack

### Frontend
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)

### Backend
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens)

## ✨ key Features

### 👨‍🎓 For Students
- **Course Discovery:** Browse and search for courses by category.
- **Easy Enrollment:** Secure payment integration via Razorpay.
- **Learning Dashboard:** Track progress and access purchased content.
- **Interactive Quizzes:** Test your knowledge.

### 👩‍🏫 For Instructors
- **Course Creation:** Intuitive tools to upload videos and create curriculum.
- **Student Management:** View enrolled students.
- **Earnings Tracking:** Monitor course sales.

## 🛠️ Local Installation Guide

Follow these steps to set up the project locally.

### Prerequisites
- [Node.js](https://nodejs.org/) (v14+)
- [MongoDB](https://www.mongodb.com/) (Local or Atlas URI)

### 1. Clone the Repository
```bash
git clone https://github.com/AngadRahangdale1/E-Learning-Website.git
cd E-Learning-Website
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

Start the server:
```bash
npm start
# Server runs on http://localhost:5000
```

### 3. Frontend Setup
Open a new terminal and navigate to the frontend:
```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend` directory (if required):
```env
VITE_API_URL=http://localhost:5000
```

Start the application:
```bash
npm run dev
# App runs on http://localhost:5173
```

## 📂 Project Structure

```bash
E-Learning-Website/
├── backend/            # Express & MongoDB API
│   ├── models/         # Database schemas
│   ├── routes/         # API endpoints
│   ├── controllers/    # Request handlers
│   └── config/         # DB connection
├── frontend/           # React & Vite App
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── pages/      # Route pages
│   │   ├── context/    # State management
│   │   └── services/   # API calls
└── README.md
```

## 🤝 Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
