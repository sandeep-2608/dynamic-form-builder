# Dynamic Form Builder

A full-stack web application for creating, managing, and submitting dynamic forms with field reordering, built with React, Node.js, MongoDB, and Docker.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running with Docker](#running-with-docker)
- [Running Locally](#running-locally)
- [Environment Variables](#environment-variables)
- [API Documentation](#api-documentation)
- [Deployment](#deployment)

---

## Features

### Admin Features

- **Admin Authentication** - Token-based authentication
- **Form Management** - Create, read, update, delete forms
- **Field Management** - Add/edit 8 field types (text, email, number, date, textarea, select, radio, checkbox)
- **Drag & Drop Reordering** - Reorder fields with smooth drag-and-drop
- **Field Validation** - Min/max length, regex patterns, required fields
- **Submission Management** - View all form submissions with pagination

### Public Features

- **Form Listing** - Browse all available forms
- **Form Submission** - Fill out and submit forms

### Technical Features

- **Docker Support** - Easy deployment with Docker Compose
- **Tailwind CSS v4** - Modern styling with utility classes
- **Server-side Validation** - Joi validation for all inputs

---

## 🛠️ Tech Stack

### Frontend

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **React Router v6** - Client-side routing
- **Axios** - HTTP client
- **React DnD** - Drag and drop functionality
- **Tailwind CSS v4** - Utility-first CSS framework

### Backend

- **Node.js 22** - Runtime environment
- **Express** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **Joi** - Schema validation

---

## 📁 Project Structure

```
form-builder/
├── backend/
│   ├── controllers/
│   │   ├── formController.js
│   │   ├── fieldController.js
│   │   └── submissionController.js
│   ├── models/
│   │   ├── Form.js
│   │   └── Submission.js
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── publicRoutes.js
│   │   └── submissionRoutes.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── validators/
│   │   └── formValidator.js
│   ├── server.js
│   ├── package.json
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── nodemon.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   │   ├── AdminLogin.jsx
│   │   │   │   ├── FormList.jsx
│   │   │   │   ├── FormEditor.jsx
│   │   │   │   ├── FieldManager.jsx
│   │   │   │   ├── FieldForm.jsx
│   │   │   │   └── DragFieldItem.jsx
|   |   |   |   |__SubmissionsViewer.jsx
│   │   │   └── public/
│   │   │       ├── PublicForms.jsx
│   │   │       ├── FormRenderer.jsx
│   │   │       └── FormField.jsx
│   │   ├── services/
│   │   │   ├── formService.js
│   │   │   └── authService.js
│   │   ├── components/
│   │   │   └── ProtectedRoute.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── package.json
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── .env
│   └── index.html
│
├── docker-compose.yml
├── README.md
└── .gitignore
```

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v22 or higher)
- **Docker** (v20 or higher)
- **Docker Compose** (v2 or higher)

---

## 🚀 Installation

### Option 1: Quick Start with Docker (Recommended)

1. **Clone the repository**

   ```bash
   git clone https://github.com/sandeep-2608/dynamic-form-builder.git
   cd dynamic-form-builder
   ```

2. **Start all services**

   ```bash
   docker-compose up --build
   ```

3. **Access the application**

   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000/api
   - MongoDB: mongodb://localhost:27017

4. **Login credentials**
   - Admin Token: `admin123`

### Option 2: Local Development Setup

#### Backend Setup

1. **Navigate to backend directory**

   ```bash
   cd backend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Create .env file**

   ```env
   MONGODB_URI
   PORT=5000
   ADMIN_TOKEN=admin123
   NODE_ENV=development
   ```

4. **Start backend server**
   ```bash
   npm run dev
   ```

#### Frontend Setup

1. **Navigate to frontend directory**

   ```bash
   cd frontend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Create .env file**

   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   ```

4. **Start frontend development server**

   ```bash
   npm run dev
   ```

5. **Open browser**
   - Navigate to http://localhost:5173

---

## 🐳 Running with Docker

### Start All Services

```bash
docker-compose up
```

### Start in Background

```bash
docker-compose up -d
```

### Stop All Services

```bash
docker-compose down
```

---

## 🌐 Environment Variables

### Backend (.env)

```env
# Database
MONGODB_URI

# Server
PORT=5000
NODE_ENV=development

# Authentication
ADMIN_TOKEN=admin123

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env)

```env
# API Base URL
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## 📡 API Documentation

### Base URL

```
http://localhost:5000/api
```

### Admin Endpoints (Requires Authorization Header)

#### Forms

- `POST /admin/forms` - Create new form
- `GET /admin/forms` - Get all forms
- `GET /admin/forms/:id` - Get single form
- `PUT /admin/forms/:id` - Update form
- `DELETE /admin/forms/:id` - Delete form

#### Fields

- `POST /admin/forms/:formId/fields` - Add field to form
- `PUT /admin/forms/:formId/fields/:fieldId` - Update field
- `DELETE /admin/forms/:formId/fields/:fieldId` - Delete field
- `PUT /admin/forms/:formId/fields/reorder` - Reorder fields

#### Submissions

- `GET /admin/submissions/:formId` - Get form submissions (with pagination)

### Public Endpoints (No Authentication Required)

#### Forms

- `GET /forms` - Get all public forms
- `GET /forms/:id` - Get single form

#### Submissions

- `POST /forms/:formId/submit` - Submit form

### Authentication

Add this header to all admin requests:

```
Authorization: Bearer admin123
```

---

## 🔄 Changelog

### Version 1.0.0 (2025-11-11)

- Initial release
- Admin authentication
- Form CRUD operations
- Field management with 8 field types
- Drag and drop field reordering
- Form submissions
- Docker support
- Tailwind CSS v4 integration
- React 19 support

---

Made by Sandeep
