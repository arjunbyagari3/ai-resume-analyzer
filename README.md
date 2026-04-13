"#AI Resume Analyzer" 


#  AI Resume Analyzer 

> A real-world, intelligent resume analysis platform that evaluates resumes against industry-level ATS standards and provides actionable insights for improving job selection chances.

---

##  Overview

The **AI Resume Analyzer** is designed to help students and job seekers optimize their resumes for modern Applicant Tracking Systems (ATS) used by top companies like **TCS, Infosys, Deloitte, Accenture**, and other MNCs.

Unlike basic keyword checkers, this project uses a **dynamic scoring engine + AI-based analysis** to evaluate resumes based on real-world hiring patterns powered by Artificial Intelligence.

---

## Key Features

### ATS-Based Resume Scoring

* Evaluates resumes using structured scoring logic
* Considers:

  * Keywords relevance
  * Projects
  * Skills
  * Experience
* Provides an overall ATS score (0–100)

---

### Company-Specific Evaluation

* Analyzes resume suitability for multiple companies
* Provides:

  * Company-wise score
  * Eligibility status (based on threshold)
* Easily extendable for more companies

---

### AI-Powered Suggestions

* Uses LLM API (Groq) to:

  * Improve resume content
  * Suggest missing sections
  * Enhance phrasing for ATS optimization

---

### Resume Parsing

* Extracts text from uploaded resumes
* Supports structured analysis from raw content

---

### Real-World Simulation

* Mimics ATS systems used in MNC hiring pipelines
* Helps users understand:

  * Where they stand
  * What to improve

---

## Tech Stack

### Frontend

* React (Vite)
* Axios
* Modern UI Components

### Backend

* Node.js
* Express.js
* Multer (file upload handling)

### Database

* MongoDB Atlas

### AI Integration

* Groq API (LLM-based analysis)

### Deployment

* Vercel (Frontend)
* Render (Backend)

---

## Project Architecture

```bash
Frontend (React)
        ↓
API Layer (Axios)
        ↓
Backend (Express Server)
        ↓
Resume Processing + AI Analysis
        ↓
MongoDB (Storage)
```

---

## Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/arjunbyagari3/ai-resume-analyzer.git
cd ai-resume-analyzer
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create `.env`:

```env
MONGO_URI=your_mongodb_uri
GROQ_API_KEY=your_api_key
PORT=5000
```

Run server:

```bash
npm start
```

---

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

##  Live Demo

* Frontend: https://ai-resume-analyzer-nine-bay.vercel.app
* Backend: https://ai-resume-analyzer-qf90.onrender.com

---

## Future Enhancements

* Job Description Matching (Resume vs JD score)
* User Authentication (Login/Signup)
* Resume History Tracking
* PDF Report Generation
* Advanced AI Resume Builder

---

## Why This Project Stands Out

✔ Not a basic CRUD app
✔ Solves a real problem (job selection)
✔ Combines AI + Full Stack + Data logic
✔ Designed with scalability in mind
✔ Industry-relevant use case

---

## Author

**Arjun Byagari**
Aspiring Full Stack & AI Developer

---

## ⭐ Final Note

This project reflects the idea of building **practical, real-world solutions** rather than just academic projects.
It aims to bridge the gap between **student resumes and industry expectations**.

---

> If you found this project useful, feel free to ⭐ the repository!
