# Smart Health Monitoring System using AI

This project is a full-stack Smart Health Monitoring System that uses a Flask backend, a React frontend, and a Scikit-learn machine learning model to monitor patient vitals, detect anomalies, and visualize health data.

## Features

- **Patient & Vitals Management**: Add patients and submit their vital signs through the frontend.
- **AI-Powered Anomaly Detection**: An Isolation Forest model detects unusual patterns in vitals.
- **Real-time Dashboard**: A doctor's dashboard to switch between patients and view real-time data.
- **Data Visualization**: Vitals are plotted on a chart for easy tracking.
- **Tabular Data View**: A clear table of recent vitals with anomalies highlighted.

## Tech Stack

- **Frontend**: ReactJS, Axios, Recharts
- **Backend**: Flask, Flask-SQLAlchemy, Flask-CORS
- **AI**: Python, Scikit-learn, Pandas
- **Database**: SQLite

## Getting Started

### Prerequisites

- Python 3.x
- Node.js and npm

### 1. Backend Setup

```bash
# Navigate to the backend directory
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Train the AI model (this saves it to the backend/app directory)
cd ../ml
python train_model.py
cd ../backend

# Seed the database with sample data
python seed.py

# Run the Flask server
python run.py
```
The backend server will be running at `http://127.0.0.1:5000`.

### 2. Frontend Setup

Open a new terminal for the frontend.

```bash
# Navigate to the frontend directory
cd frontend

# Install npm packages
npm install

# Start the React development server
npm start
```
The frontend will be available at `http://localhost:3000`.
