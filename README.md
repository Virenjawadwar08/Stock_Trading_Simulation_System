# Stock Trading Simulation System — MERN Stack

A full-stack stock trading platform  built using the MERN stack (MongoDB, Express, React, Node.js).

## Project Structure

Zerodha-main/
├── frontend/     → Landing page (React) — Port 3000
├── dashboard/    → Trading dashboard (React) — Port 3001
└── backend/      → Express REST API + MongoDB — Port 3002

## Features

- Landing page with Home, About, Products, Pricing and Support pages
- Trading dashboard with Watchlist, Holdings, Positions and Orders
- Place buy orders that are saved to MongoDB
- REST API built with Express and Node.js
- MongoDB database connected via Mongoose
- Responsive UI using Bootstrap and Material UI

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, React Router, Bootstrap |
| Dashboard | React, Axios, Material UI, Chart.js |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Tools | Nodemon, dotenv, CORS |

## Getting Started

### Prerequisites
- Node.js v16+
- MongoDB Atlas account

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/zerodha-clone.git
cd zerodha-clone
```

### 2. Setup Backend
```bash
cd backend
npm install
```

Create a `.env` file in the backend folder:
MONGO_URL=your_mongodb_connection_string_here

```bash
npm start
# Backend runs on http://localhost:3002
```

### 3. Setup Frontend
```bash
cd frontend
npm install
npm start
# Frontend runs on http://localhost:3000
```

### 4. Setup Dashboard
```bash
cd dashboard
npm install
npm start
# Dashboard runs on http://localhost:3001
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /allHoldings | Fetch all holdings |
| GET | /allPositions | Fetch all positions |
| POST | /newOrder | Place a new order |

## How It Works

1. User visits the landing page on port 3000
2. Clicks Dashboard to go to port 3001
3. Dashboard fetches holdings and positions from the backend API on port 3002
4. User places a buy order → Axios sends POST request to backend → saved to MongoDB

## Screenshots

*(Add screenshots of your project here)*

## Author

Your Name — [GitHub](https://github.com/Virenjawadwar08)