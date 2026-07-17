# NexSkill Point of Sale (POS) System

A comprehensive, full-stack web application designed for seamless Point of Sale operations. This system provides a robust backend to handle products, salespersons, and sales transactions, paired with a modern, fast, and responsive frontend.

## 🚀 Technologies Used

### Frontend
- **React 19**: Modern UI library for building dynamic interfaces.
- **Vite**: Next-generation frontend tooling for fast, optimized builds.
- **Tailwind CSS v4**: Utility-first CSS framework for rapid UI styling.
- **Axios**: Promise-based HTTP client for seamless API communication.
- **Phosphor Icons & React Select**: For enhanced, beautiful UI components.

### Backend
- **Django**: High-level Python web framework for robust backend architecture.
- **SQLite3**: Lightweight, file-based database for local development and storage.
- **Django REST Framework**: For building powerful and scalable Web APIs.

## 🛠️ Core Features
- **Product Management:** Manage product inventory with cost, retail price, and image tracking.
- **Salesperson Tracking:** Keep a record of sales staff and accurately assign sales to them.
- **Sales Processing:** Record comprehensive sale transactions (Sales Master and Sales Details) including discounts, quantities, and totals.
- **Transaction Auditing:** Allows for tracking modifications on sales through edit flags and timestamps.

## ⚙️ Getting Started

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **Python** (v3.8 or higher)

### 1. Setting up the Backend
Navigate to the backend directory, set up your virtual environment, and run the development server:

```bash
cd Backend

# Create a virtual environment
python -m venv venv

# Activate the virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
# source venv/bin/activate

# Install dependencies (assuming you have a requirements.txt)
# pip install -r requirements.txt
# Alternatively: pip install django djangorestframework django-cors-headers

# Apply database migrations
python manage.py migrate

# Start the server
python manage.py runserver
```

### 2. Setting up the Frontend
Navigate to the frontend directory, install the required dependencies, and start the Vite development server:

```bash
cd Frontend

# Install node modules
npm install

# Start the development server
npm run dev
```

## 📁 Project Structure

```text
NexSkill Project/
│
├── Backend/                 # Django Backend Application
│   ├── core/                # Main project settings and configurations
│   ├── pos/                 # Point of Sale app (Models, Views, Serializers, URLs)
│   ├── manage.py            # Django command-line utility
│   └── db.sqlite3           # Local SQLite database
│
└── Frontend/                # React + Vite Frontend Application
    ├── public/              # Static assets
    ├── src/                 # React components, pages, and API services
    ├── package.json         # Node.js dependencies and scripts
    └── vite.config.js       # Vite configuration
```

## 📝 License
This project is proprietary and built as part of the NexSkill Project.
