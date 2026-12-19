

# 💬 Real-Time Chat Application

A modern, full-stack real-time chat application built using **React, Node.js, Express, MongoDB, and Socket.IO**. Designed to deliver seamless messaging, online presence, media sharing, and a personalized chatting experience.

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/Socket.IO-010101?style=for-the-badge&logo=socketdotio&logoColor=white" />
</p>

<p align="center">
  <a href="https://imessage-kny3.onrender.com/">
    <img src="https://img.shields.io/badge/Live%20Demo-Render-46E3B7?style=for-the-badge&logo=render&logoColor=white" />
  </a>
</p>

---

## 🌐 Live Demo

<badge color="success">Live application</badge>

**Live Application:** https://imessage-kny3.onrender.com/

**Backend Health Check:** https://imessage-kny3.onrender.com/health

**Hosting Platform:** Render

**Architecture:** Full-Stack Monorepo

---

## ✨ Features

### 💬 Real-Time Messaging
- Instant one-to-one messaging using Socket.IO.
- Real-time message delivery and updates.
- Online and offline user presence tracking.
- Custom WebSocket server implementation.

### 🔐 Authentication & Security
- Secure user authentication with Clerk.
- Clerk webhook integration.
- Express middleware for authentication and request handling.

### 🖼️ Media Sharing
- Share images and videos in conversations.
- Media uploads powered by ImageKit.
- Optimized media storage and delivery.
- File upload and handling support.

### 🎨 Personalization
- Light and Dark Mode.
- 13 custom chat wallpapers.
- 11 application themes.
- Optional keyboard sound effects.

### ⚡ Backend & Infrastructure
- MongoDB database integration.
- Socket.IO event handling.
- Webhook implementation.
- Cron jobs and scheduled tasks.
- Custom Express middleware.
- No Firebase or Supabase dependency.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, Vite 8 |
| Styling | Tailwind CSS 4, HeroUI 3 |
| State Management | Zustand |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Real-Time Communication | Socket.IO |
| Authentication | Clerk |
| Media Management | ImageKit |
| Deployment | Render |
| Database Hosting | MongoDB Atlas |

---

## 🏗️ Project Architecture

This project follows a **Monorepo Architecture**, where frontend and backend applications are maintained in a single GitHub repository with separate dependencies and configurations.

```text
iMessage/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── lib/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── webhooks/
│   │
│   ├── scripts/
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── .env.example
│   └── package.json
│
├── scripts/
│   └── dev.js
│
├── package.json
└── README.md
```

### Monorepo Highlights

- Single GitHub repository.
- Separate frontend and backend applications.
- Independent dependencies and environment variables.
- Root-level scripts to manage both applications.
- Unified project build and deployment workflow.

---

## ⚙️ Environment Variables

Create the following environment files before starting the application.

### Backend — `backend/.env`

```env
PORT=3000
NODE_ENV=development

MONGO_URI=your_mongodb_connection_string

CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
CLERK_WEBHOOK_SIGNING_SECRET=your_clerk_webhook_signing_secret

IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key

FRONTEND_URL=http://localhost:5173
```

### Frontend — `frontend/.env`

```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
```

**Important:** Never commit `.env` files or expose private API keys and secrets in your GitHub repository.

---

## 🚀 Getting Started

Follow these steps to run the application locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- [MongoDB Atlas](https://www.mongodb.com/atlas)
- [Clerk](https://clerk.com/)
- [ImageKit](https://imagekit.io/)
- Git
- VS Code (recommended)

### 1. Clone the Repository

```bash
git clone https://github.com/mohdmusab701/iMessage.git
```

```bash
cd iMessage
```

### 2. Install Dependencies

Install backend dependencies:

```bash
npm install --prefix backend
```

Install frontend dependencies:

```bash
npm install --prefix frontend
```

### 3. Configure Environment Variables

Copy the example environment files.

**Windows CMD:**

```cmd
copy backend\.env.example backend\.env
copy frontend\.env.example frontend\.env
```

**macOS / Linux:**

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Add your MongoDB, Clerk, and ImageKit credentials to the backend environment file. Add your Clerk publishable key to the frontend environment file.

### 4. Start the Application

Run this command from the repository root:

```bash
npm run dev
```

This starts both frontend and backend development servers simultaneously.

### 5. Open the Application

**Frontend:**

```text
http://localhost:5173
```

**Backend:**

```text
http://localhost:3000
```

**Health Check:**

```text
http://localhost:3000/health
```

---

## 📦 Available Scripts

### Root Directory

| Command | Description |
|---|---|
| `npm run dev` | Starts frontend and backend together |
| `npm run build` | Builds backend and frontend |
| `npm start` | Starts backend server |

### Backend

| Command | Description |
|---|---|
| `npm run dev` | Starts backend using Nodemon |
| `npm run build` | Runs backend build script |
| `npm start` | Starts backend server |
| `npm run db:seed` | Runs user seed script |

### Frontend

| Command | Description |
|---|---|
| `npm run dev` | Starts Vite development server |
| `npm run build` | Creates production frontend build |
| `npm run preview` | Previews production build |

---

## 🌐 Deployment

The application is deployed on **Render** using a monorepo-based project structure.

| Component | Technology / Platform |
|---|---|
| Application | Render |
| Frontend | React + Vite |
| Backend | Node.js + Express |
| Database | MongoDB Atlas |
| Authentication | Clerk |
| Real-Time Communication | Socket.IO |
| Media Storage | ImageKit |

### Production Links

- **Live Application:** https://imessage-kny3.onrender.com/
- **Backend Health Check:** https://imessage-kny3.onrender.com/health

The frontend and backend are served through the same deployed application URL in this setup.

### Deployment Checklist

- Configure backend environment variables in Render.
- Configure the Clerk publishable key for the frontend build.
- Set `FRONTEND_URL` to the deployed application
