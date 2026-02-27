# 🚀 CognifyDB

> Think in Natural Language. Query with Intelligence.

CognifyDB is a secure, hybrid AI-powered conversational intelligence layer for MongoDB that enables users to interact with databases using natural language — while ensuring schema-awareness, deterministic query generation, security enforcement, and explainable aggregation pipelines.

---

## 🌟 Overview

CognifyDB transforms MongoDB into a conversational analytics platform by introducing:

- 🧠 Intent Abstraction Layer
- 🔒 Security Guard Engine
- 📊 Deterministic Aggregation Builder
- 💬 Stateful Investigation Memory
- 🔍 Schema-Aware Validation
- 📖 Explainable Query Generation
- 🌐 Dual Deployment (Web App + Chrome Extension)

Unlike traditional NLIDB systems, CognifyDB separates AI reasoning from query execution to prevent hallucinations and unsafe database operations.

---

## 🏗 Architecture

```
Frontend (Web / Extension)
          ↓
Backend API (Node.js)
          ↓
Intent Service (LLM API)
          ↓
Validation Engine
          ↓
Query Builder
          ↓
Security Guard
          ↓
MongoDB
          ↓
Explain Engine
```

---

## 🧩 Deployment Modes

### 1️⃣ Web Application
- Connect via MongoDB URI
- Chat-based investigation interface
- Visualization support
- Context memory panel

### 2️⃣ Chrome Extension
- Embedded inside MongoDB Atlas
- Schema auto-detection
- Lightweight conversational assistant

---

## 🛠 Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB
- OpenAI API (Intent Extraction)

### Frontend (Web App)
- React.js
- Tailwind CSS
- Chart.js / Recharts

### Chrome Extension
- Manifest v3
- Content Scripts
- Background Service Worker

---

## 📁 Project Structure

```
cognifydb/
│
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   │   ├── intent/
│   │   │   ├── validator/
│   │   │   ├── queryBuilder/
│   │   │   ├── security/
│   │   │   ├── memory/
│   │   │   ├── explain/
│   │   │   └── schema/
│   │   ├── models/
│   │   └── config/
│   └── package.json
│
├── web-app/
│   └── (React application)
│
├── chrome-extension/
└── README.md
```

---

## ⚙ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/cognifydb.git
cd cognifydb
```

---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
OPENAI_API_KEY=your_openai_key
```

Run backend:

```bash
npm run dev
```

---

### 3️⃣ Web App Setup

```bash
cd web-app
npm install
npm start
```

---

### 4️⃣ Chrome Extension Setup

1. Go to `chrome://extensions/`
2. Enable **Developer Mode**
3. Click **Load Unpacked**
4. Select `chrome-extension/` folder

---

## 🧠 Core Features

- Natural language MongoDB querying
- Schema-aware validation
- Deterministic pipeline generation
- Secure read-only execution
- Query complexity scoring
- Clarification agent
- Investigation session memory
- Vocabulary learning
- Explainable output

---

## 🔐 Security Design

- Read-only query enforcement
- Unsafe operator blocking
- Query complexity thresholding
- Schema mismatch detection
- Role-based execution control

---

## 📊 Example Usage

User:
> Show total sales in 2024

System:
- Extracts structured intent
- Validates schema
- Builds aggregation pipeline
- Executes safely
- Returns result + explanation

---

## 🚧 Roadmap

- Multi-database support
- Role-based dashboards
- Index recommendation engine
- Predictive analytics mode
- Enterprise SaaS deployment

---

## 🤝 Contribution

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

---

## 📜 License

MIT License

---

## 👨‍💻 Team

**CognifyDB – Hack-N-Go with MongoDB 2026**
GenAI Powered Transformation in Database Management and Security
