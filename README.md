# Gatherlytics 🎊

Gatherlytics is a premium event planning and prediction platform that helps users organize events, manage guest expectations, and predict the best event types and vendor categories using AI.

## 🚀 Tech Stack

- **Frontend**: React 19, Vite, TailwindCSS 4, Lucide React, React Router 7.
- **Backend**: Node.js (Express), MySQL (via `mysql2`), ESM.
- **Machine Learning**: Python (RandomForest), Scikit-learn, Pandas.
- **DevOps**: Docker, Docker Compose, Environment-based configuration.

## ✨ Key Features

- **AI Event Prediction**: Input your event details (budget, guests, etc.) and get a predicted event type and recommended vendor categories.
- **Smart Cart System**: Add vendors to your event cart and calculate budgets in real-time.
- **Order Tracking**: Live simulation of vendor booking lifecycle (Placed → Accepted → In Progress → Ready).
- **User Profiles**: Manage your booking history and event preferences.
- **Explore Events**: Browse vendors by specific event categories (Wedding, Birthday, Corporate, etc.).

## 🛠️ Getting Started

### Prerequisites

- Node.js (v18+)
- MySQL Database
- Python 3.10+ (for ML predictions)

### 1. Database Setup

Create a MySQL database named `gatherlytics` and run the following table structures (simplified):

```sql
CREATE TABLE vendors (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255),
  description TEXT,
  price_range VARCHAR(100),
  event_name VARCHAR(100),
  event_type VARCHAR(100),
  photo_url VARCHAR(255)
);

CREATE TABLE vendor_reviews (
  id INT PRIMARY KEY AUTO_INCREMENT,
  vendor_id INT,
  reviewer_name VARCHAR(255),
  rating INT,
  comment TEXT,
  created_at DATETIME,
  FOREIGN KEY (vendor_id) REFERENCES vendors(id)
);
```

### 2. Environment Variables

Create `.env` files based on the `.env.example` templates in both `frontend` and `backend` directories.

**Backend (.env):**
```env
PORT=5000
CORS_ORIGIN=http://localhost:3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=gatherlytics
```

**Frontend (.env):**
```env
VITE_API_URL=http://localhost:5000
```

### 3. Installation

**Backend:**
```bash
cd backend
npm install
pip install -r models/requirements.txt
npm start
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## 🐳 Docker Deployment

You can run the entire backend stack using Docker:

```bash
docker-compose up --build
```

## 📂 Project Structure

- `frontend/`: React + Vite application.
- `backend/`: Node.js + Express server.
- `backend/models/`: ML prediction script and trained `.pkl` models.
- `backend/public/images/`: Static image assets.
