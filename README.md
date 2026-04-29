# LeadFlow - Lead Management System

LeadFlow is a modern, full-stack Lead Management System designed to help businesses track and manage their sales leads efficiently. It features a responsive dashboard, real-time statistics, and a robust search/filter system.

## 🚀 Features

- **Dashboard Statistics**: Quick overview of lead counts and status distribution.
- **Lead Management**: Create, Read, Update, and Delete (CRUD) operations for leads.
- **Search & Filter**: Find leads easily by name, email, or source, and filter by status.
- **Responsive Design**: Built with a "mobile-first" approach using Tailwind CSS.
- **Data Persistence**: Powered by PostgreSQL and Prisma ORM.

## 🛠️ Tech Stack

**Frontend:**
- React 19 (Vite)
- Tailwind CSS 4
- Lucide React (Icons)

**Backend:**
- Node.js & Express
- Prisma ORM
- PostgreSQL (Neon DB)
- Cors & Dotenv

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- A PostgreSQL database (e.g., Neon, Supabase, or local)

## ⚙️ Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd LeadManagementSystem
```

### 2. Backend Setup
```bash
cd backend
npm install
```

- Create a `.env` file in the `backend` directory:
```env
DATABASE_URL="your-postgresql-url"
PORT=5000
```

- Initialize the database:
```bash
npm run build
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

## 🏃‍♂️ Running the Application

### Start Backend
```bash
cd backend
npm run dev
```
The server will start on `http://localhost:5000`.

### Start Frontend
```bash
cd frontend
npm run dev
```
The application will be available at `http://localhost:5173`.

## 📁 Project Structure

```
LeadManagementSystem/
├── backend/
│   ├── prisma/         # Database schema and migrations
│   ├── src/            # Backend source code
│   │   └── index.js    # Express server & API routes
│   └── .env            # Backend environment variables
├── frontend/
│   ├── src/
│   │   ├── api/        # API service calls
│   │   ├── components/ # Reusable UI components
│   │   ├── App.jsx     # Main application component
│   │   └── main.jsx    # Entry point
│   └── vite.config.js  # Vite configuration
└── README.md           # Project documentation
```

## 📡 API Endpoints

### Leads
- `GET /api/leads` - Fetch all leads (supports search/filter)
- `POST /api/leads` - Create a new lead
- `GET /api/leads/stats` - Get dashboard statistics
- `PATCH /api/leads/:id/status` - Update a lead's status
- `DELETE /api/leads/:id` - Delete a lead

### Health
- `GET /api/health` - Check API health status

## 📄 License

This project is licensed under the MIT License.
