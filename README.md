<div align="center">

# 🩺 CareSentry AI

<a href="https://care-sentry-ai.vercel.app/">
	<img src="https://img.shields.io/badge/CareSentry%20AI-Digital%20Health%20Companion-6366f1?style=for-the-badge" alt="CareSentry AI" />
</a>

### **Medication reminders • Prescription digitization • Symptom guidance**

[![Node.js](https://img.shields.io/badge/Node.js-20.19+-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6+-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Flask](https://img.shields.io/badge/Flask-API-000000?style=flat-square&logo=flask&logoColor=white)](https://flask.palletsprojects.com/)

<br />

[🚀 Quick Start](#-quick-start) • [✨ Features](#-feature-highlights) • [🎯 Users](#-target-users) • [🔐 Security](#-security--privacy) • [🛠️ Tech Stack](#️-tech-stack) • [📖 Local Setup](#-project-setup-guide) • [📡 API](#-api-reference) • [🗺️ Roadmap](#️-project-roadmap)

<br />

</div>

## 🎯 What is CareSentry AI?

CareSentry AI is an intelligent health management platform designed to assist users with **medication reminders**, **quick symptom guidance**, and **AI-powered analysis** for minor health issues. Built with a focus on accessibility and reliability, it serves as a digital health companion for individuals and caregivers alike.

**Deployed Link:** https://care-sentry-ai.vercel.app/

---

## ✨ Feature Highlights

<table>
<tr>
<td align="center" width="25%">
<h3>⏰</h3>
<b>Medication Scheduling</b><br/>
<sub>Set routines and avoid missed doses</sub>
</td>
<td align="center" width="25%">
<h3>📨</h3>
<b>Telegram Reminders</b><br/>
<sub>Automated notifications via Telegram bot</sub>
</td>
<td align="center" width="25%">
<h3>🧾</h3>
<b>Prescription Digitization</b><br/>
<sub>OCR scanning for medicines and details</sub>
</td>
<td align="center" width="25%">
<h3>🤖</h3>
<b>Symptom Guidance</b><br/>
<sub>AI-powered quick symptom checking</sub>
</td>
</tr>
</table>

---

## 🎯 Target Users

<table>
<tr>
<td width="50%">

### 👵 Elderly Individuals
- Simplified interface for ease of use
- Large fonts & clear instructions

</td>
<td width="50%">

### 💊 People with Chronic Conditions
- Consistent reminders and health monitoring
- Better adherence tracking through schedules

</td>
</tr>
<tr>
<td width="50%">

### 🧑‍⚕️ Caregivers
- Better patient management tools
- Visibility into schedules and prescriptions

</td>
<td width="50%">

### 🩹 General Health-Conscious Users
- Quick, reliable first-aid and symptom guidance
- Easy prescription scanning and storage

</td>
</tr>
</table>

**Key User Needs:**
- Simple, user-friendly design
- Large fonts & clear instructions
- Quick, reliable responses

---

## 🔐 Security & Privacy

CareSentry AI prioritizes data protection with:
- End-to-end encryption for sensitive health data
- API calls secured with HTTPS & AES-256 encryption at rest
- JWT-based authentication with role-based access control

---

## 🛠️ Tech Stack

<table>
<tr>
<th>Layer</th>
<th>Technology</th>
</tr>
<tr>
<td>Frontend</td>
<td>React.js + Vite + Tailwind CSS</td>
</tr>
<tr>
<td>Backend</td>
<td>Node.js + Express.js</td>
</tr>
<tr>
<td>Database</td>
<td>MongoDB</td>
</tr>
<tr>
<td>AI/ML Components</td>
<td>Symptom-checking chatbot & image analysis (OCR)</td>
</tr>
<tr>
<td>Communication</td>
<td>Telegram notifications (plus WhatsApp & SMS integration in services)</td>
</tr>
</table>

---

## 🚀 Quick Start

Run all services locally (Backend + Frontend + ML + optional Disease Model):

```bash
# 1) Backend
cd backend
npm install

# 2) Frontend
cd ../frontend
npm install

# 3) ML OCR server
cd ../ml
pip install -r requirements.txt

# 4) (Optional) Disease model server
cd ../disease_model
pip install -r requirements.txt
```

Then start each service in its own terminal:

```bash
# Backend (http://localhost:3000)
cd backend
npm run dev

# Frontend (http://localhost:5173)
cd ../frontend
npm run dev

# OCR / ML (http://localhost:5000)
cd ../ml
python test_server_pythonic.py

# Disease model (http://localhost:5001)
cd ../disease_model
python app.py
```

---

## 📖 Project Setup Guide

This guide explains how to **install dependencies**, **configure environment variables**, and **run all servers** (Backend, Frontend, and ML) locally.

### Python/ML Setup (OCR Service)

This setup is for the Python-based Machine Learning server under `./ml/`.

#### 1) Environment Variables

Create a file named `.env` inside the `./ml/` directory:

```env
# Required
# Use a GitHub token that has GitHub Models access (needs models:read)
GITHUB_TOKEN=your_github_token_here

# Alternative name supported as well
# GITHUB_API_KEY=your_github_token_here

# Optional
CORS_ORIGIN=http://localhost:5173,https://your-frontend.vercel.app
OCR_MODEL=openai/gpt-4o
HEALTH_VALIDATE_CACHE_TTL=300
```

#### 2) Install Dependencies

```bash
cd ml
pip install -r requirements.txt
```

#### 3) Run Server

```bash
python test_server_pythonic.py
```

Useful endpoints:
- `GET /health` (validates token + readiness)
- `POST /extract` (multipart form field `image`)

---

### Frontend Setup

#### 1) Install Dependencies

```bash
cd frontend
npm install
```

#### 2) Environment Variables

Create `./frontend/.env` for local development:

```env
VITE_API_BASE_URL=http://localhost:3000
VITE_OCR_BASE_URL=http://localhost:5000
```

#### 3) Run Server

```bash
npm run dev
```

---

### Vercel and Render Deployment

The repository includes a Render Blueprint at `render.yaml` for the backend, OCR service, and disease-model service. Vercel rewrites `/api/*` requests to the Render backend while keeping the browser request same-origin, so login cookies work without cross-site cookie dependencies. Prescription image uploads go directly from the browser to the OCR service.

#### 1) Create the Vercel project and deploy the frontend first

1. Import the same repository into Vercel and set **Root Directory** to `frontend`.
2. Use `npm run build` and `dist` for the build command and output directory. Set the Vercel Node.js version to `22.x` or newer.
3. Deploy the frontend. API-backed features will remain unavailable until the Render services are deployed and connected.

#### 2) Deploy the Render services

1. In Render, create a new Blueprint from this GitHub repository and approve the services defined in `render.yaml`.
2. Provide `MONGO_URI_ATLAS` for your MongoDB Atlas database, `GITHUB_TOKEN` with GitHub Models `models:read` access, and `MODEL_URL` pointing to your own downloadable pickle model. Render generates `ACCESS_TOKEN_SECRET`.
3. Wait for the backend, OCR, and disease-model services to deploy. The Blueprint wires their service URLs together. Add `TELEGRAM_BOT_TOKEN` to the backend service if Telegram reminders are needed.

#### 3) Connect and redeploy Vercel

1. If your Render backend URL differs from `https://caresentryai-backend.onrender.com`, update the `/api/:path*` rewrite destination in `frontend/vercel.json`.
2. Add `VITE_OCR_BASE_URL` as a Vite environment variable containing the public Render OCR service URL, with no trailing slash.
3. Do not set `VITE_API_BASE_URL` or `VITE_BACKEND_URL` in Vercel. Production API requests use the same-origin rewrite at `/api`.
4. If you use a custom Vercel domain, add it to the OCR service's `CORS_ORIGIN` value and redeploy that service.
5. Redeploy Vercel, then test login, a prescription scan, schedule creation, and disease prediction. Check the Render backend's `/health` endpoint if an API request fails.

Keep tokens, MongoDB credentials, and model download URLs in Render/Vercel environment settings only. Do not commit `.env` files. Render's free services can spin down when idle, which may delay the first request after inactivity.

---

### Backend Setup

#### 1) Install Dependencies

```bash
cd backend
npm install
```

#### 2) Environment Variables

Create a file named `.env` inside the `./backend/` directory:

```env
PORT=3000
CORS_ORIGIN=http://localhost:5173

ACCESS_TOKEN_SECRET=your_long_secure_secret_here
ACCESS_TOKEN_EXPIRY=1d

MONGO_URI_ATLAS=your_mongodb_atlas_connection_string

DISEASE_MODEL_BASE=http://localhost:5001

# Optional Telegram reminders
TELEGRAM_BOT_TOKEN=your_telegram_bot_token
```

#### 3) Run Server

```bash
npm run dev
```

Backend health endpoints:
- `GET /health`
- `GET /api/health`

---

### Disease Prediction Model Service (for `/api/predict`)

The backend's `/api/predict` is a proxy and expects a separate model server exposing:
- `GET /symptoms`
- `POST /predict`

This repo includes a deployable service under `./disease_model/`.

#### Environment Variables

Create `./disease_model/.env` with:

```env
MODEL_URL=https://example.com/path/to/your/model.pkl
CORS_ORIGIN=http://localhost:5173,https://your-frontend.vercel.app
```

Then run locally:

```bash
cd disease_model
pip install -r requirements.txt
python app.py
```

---

## 📡 API Reference

### Backend (Express)

**Base URL (local):** `http://localhost:3000`

**Health**
- `GET /health`
- `GET /api/health`

**Users** (`/api/users`)
- `POST /api/users/register`
- `POST /api/users/login`
- `GET /api/users/auth/me` (auth)
- `POST /api/users/logout` (auth)

**Prescriptions**
- `POST /api/prescriptions` (auth)
- `GET /api/prescriptions` (auth)
- `PUT /api/prescriptions/:id` (auth)
- `DELETE /api/prescriptions/:id` (auth)

**Schedules (Telegram)**
- `POST /api/schedules` (auth)

**Prescription analytics** (`/api/aggregation`, auth)
- `GET /medications/stats`
- `GET /prescriptions/dashboard`
- `GET /prescriptions/with-user`
- `GET /prescriptions/by-medication-bucket`
- `GET /schedules/stats`
- `POST /prescriptions/export-summary`
- `GET /prescriptions/paginated`
- `GET /medications/search`

**Advanced queries** (`/api/queries`, auth)
- `GET /schedules/remaining-runs`
- `GET /schedules/exclude-medicines`
- `GET /prescriptions/by-date`
- `GET /prescriptions/by-status-multiple`
- `GET /prescriptions/advanced-filter`
- `GET /prescriptions/recent-active-completed`
- `GET /prescriptions/validate-structure`
- `GET /prescriptions/find-by-multiple-meds`
- `GET /prescriptions/find-by-med-freq`
- `GET /prescriptions/by-medication-count`
- `POST /prescriptions/:prescriptionId/add-medication`
- `POST /prescriptions/:prescriptionId/add-multiple-medications`
- `POST /prescriptions/:prescriptionId/add-allergy`
- `PATCH /prescriptions/:prescriptionId/remove-last-medication`
- `PATCH /prescriptions/remove-by-name`
- `PATCH /prescriptions/:prescriptionId/remove-medicines`
- `PATCH /users/avatar`
- `PATCH /schedules/:scheduleId/increment-reminder`
- `PATCH /prescriptions/:prescriptionId/update-if-newer`
- `PATCH /prescriptions/:prescriptionId/refresh-timestamp`
- `POST /prescriptions/bulk-create`
- `GET /medications/search-by-name`
- `GET /medications/high-dosage`
- `GET /users/without-avatar`

**Disease Prediction Proxy**
- `POST /api/predict`
- `GET /api/predict/symptoms`

**Debug** (for local debugging)
- `POST /api/debug/send`
- `GET /api/debug/schedules`

### OCR / ML Service (Flask)

**Base URL (local):** `http://localhost:5000`

- `GET /health`
- `POST /extract` (multipart/form-data, file field `image`)

### Disease Model Service (Flask)

**Base URL (local):** `http://localhost:5001`

- `GET /symptoms`
- `POST /predict`

---

## 🗺️ Project Roadmap

1. Initial design & scope finalization
2. Implement MERN stack setup with authentication & user profiles
3. Integrate OCR, AI Symptoms Predictor
4. Deploy production-ready health companion platform

---

## 🧩 Project Structure

<details>
<summary><b>📁 Folder layout</b></summary>

```
CareSentryAi/
├── .gitignore
├── render.yaml
├── backend/
│   ├── src/
│   │   ├── app.js
│   │   ├── index.js
│   │   ├── controllers/
│   │   ├── db/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── services/
│   └── package.json
├── frontend/
│   ├── api/
│   │   └── [...path].js
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── store/
│   │   └── api/
│   └── package.json
├── ml/
│   ├── requirements.txt
│   ├── Procfile
│   └── test_server_pythonic.py
└── disease_model/
    ├── requirements.txt
    ├── Procfile
    └── app.py
```

</details>
