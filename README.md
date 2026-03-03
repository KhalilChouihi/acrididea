# Arcidia - Locust Farming Management System

Complete IoT-based locust farming management system with mobile (Flutter) and web (React) applications.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
  - [Backend Setup (Python FastAPI)](#backend-setup-python-fastapi)
  - [Web Application Setup (React + Vite)](#web-application-setup-react--vite)
  - [Mobile Application Setup (Flutter)](#mobile-application-setup-flutter)
- [Running the Applications](#running-the-applications)
  - [Start Backend Server](#1-start-backend-server)
  - [Start Web Application](#2-start-web-application)
  - [Start Mobile Application](#3-start-mobile-application)
- [Default Credentials](#default-credentials)
- [Features](#features)
- [Troubleshooting](#troubleshooting)

---

## 🌟 Overview

Arcidia is an intelligent locust farming management platform that provides:
- Real-time sensor monitoring (temperature, humidity, light, noise, luminosity)
- Automated environmental control systems
- Container management with live camera feeds
- AI-powered analytics and recommendations
- Mobile and web access with synchronized data
- Alert system for critical conditions

---

## 🛠 Tech Stack

### Backend
- **Python 3.8+** with FastAPI
- **SQLAlchemy** for database ORM
- **MySQL** database
- **JWT** authentication
- **Uvicorn** ASGI server

### Web Frontend
- **React 18**
- **Vite** build tool
- **TailwindCSS** for styling
- **Recharts** for data visualization
- **Axios** for API calls

### Mobile App
- **Flutter 3.x**
- **Dart**
- Cross-platform (iOS, Android, Web, Desktop)

---

## 📦 Prerequisites

Before starting, ensure you have the following installed:

### For Backend:
- **Python 3.8 or higher** - [Download](https://www.python.org/downloads/)
- **MySQL Server** - [Download](https://dev.mysql.com/downloads/)
- **pip** (Python package manager)

### For Web Application:
- **Node.js 16.x or higher** - [Download](https://nodejs.org/)
- **npm** or **yarn** package manager

### For Mobile Application:
- **Flutter SDK 3.x** - [Installation Guide](https://docs.flutter.dev/get-started/install)
- **Chrome** browser (for web deployment)
- **Android Studio** (optional, for Android deployment)
- **Xcode** (optional, for iOS deployment - macOS only)

---

## 📁 Project Structure

```
arcidia/
├── locust-farming-app/          # Web Application
│   ├── backend/                 # Python FastAPI Backend
│   │   ├── main.py             # Main API server
│   │   ├── models.py           # Database models
│   │   ├── schemas.py          # Pydantic schemas
│   │   ├── crud.py             # Database operations
│   │   ├── auth.py             # Authentication logic
│   │   ├── database.py         # Database connection
│   │   ├── requirements.txt    # Python dependencies
│   │   └── locust_farm.db      # SQLite database (auto-generated)
│   │
│   ├── src/                    # React Frontend Source
│   │   ├── pages/              # Application pages
│   │   ├── components/         # Reusable components
│   │   └── context/            # React context providers
│   │
│   ├── public/                 # Static assets
│   ├── index.html              # HTML entry point
│   ├── package.json            # Node.js dependencies
│   └── vite.config.js          # Vite configuration
│
├── pi_mobile/                   # Flutter Mobile Application
│   ├── lib/
│   │   ├── main.dart           # App entry point
│   │   ├── screens/            # UI screens
│   │   ├── services/           # API services
│   │   ├── models/             # Data models
│   │   └── widgets/            # Reusable widgets
│   │
│   ├── pubspec.yaml            # Flutter dependencies
│   └── assets/                 # Images and resources
│
└── README.md                    # This file
```

---

## 🚀 Installation & Setup

### Backend Setup (Python FastAPI)

#### 1. Navigate to backend directory
```bash
cd locust-farming-app/backend
```

#### 2. Create virtual environment (recommended)
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

#### 3. Install Python dependencies
```bash
pip install -r requirements.txt
```

#### 4. Configure MySQL database (if using MySQL instead of SQLite)

Edit `database.py` to configure your MySQL connection:
```python
DATABASE_URL = "mysql+pymysql://username:password@localhost/locust_farm"
```

Or use the default SQLite (no configuration needed):
```python
DATABASE_URL = "sqlite:///./locust_farm.db"
```

#### 5. Initialize database
```bash
python init_db.py
```

#### 6. Create demo user (optional)
```bash
python create_demo_user.py
```

---

### Web Application Setup (React + Vite)

#### 1. Navigate to web app directory
```bash
cd locust-farming-app
```

#### 2. Install Node.js dependencies
```bash
npm install
```

#### 3. Configure API endpoint (optional)

Edit `src/pages/Login.jsx` or create a `.env` file if needed:
```env
VITE_API_URL=http://127.0.0.1:8000
```

---

### Mobile Application Setup (Flutter)

#### 1. Navigate to Flutter app directory
```bash
cd pi_mobile
```

#### 2. Install Flutter dependencies
```bash
flutter pub get
```

#### 3. Configure API endpoint

Edit `lib/services/auth_service.dart` and update the base URL:
```dart
static const String baseUrl = 'http://127.0.0.1:8000';
```

**Note:** For Android emulator use `http://10.0.2.2:8000`  
**Note:** For iOS simulator use `http://127.0.0.1:8000`  
**Note:** For physical device use your computer's local IP (e.g., `http://192.168.1.100:8000`)

#### 4. Verify Flutter installation
```bash
flutter doctor
```

---

## ▶️ Running the Applications

### 1. Start Backend Server

#### Option A: Using Python directly
```bash
cd locust-farming-app/backend
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

#### Option B: Using the run script (Windows)
```bash
cd locust-farming-app/backend
start_backend.bat
```

**Backend will be available at:**
- API: `http://127.0.0.1:8000`
- API Docs: `http://127.0.0.1:8000/docs`
- Alternative Docs: `http://127.0.0.1:8000/redoc`

---

### 2. Start Web Application

#### In a new terminal:
```bash
cd locust-farming-app
npm run dev
```

**Web app will be available at:**
- `http://localhost:5173`

The development server will auto-reload on file changes.

---

### 3. Start Mobile Application

#### For Web (Chrome):
```bash
cd pi_mobile
flutter run -d chrome
```

#### For Windows Desktop:
```bash
flutter run -d windows
```

#### For Android Emulator:
```bash
# Start Android emulator first, then:
flutter run -d android
```

#### For iOS Simulator (macOS only):
```bash
flutter run -d ios
```

**Mobile app will open automatically in the selected platform.**

---

## 🔑 Default Credentials

After running `create_demo_user.py`, you can login with:

### Admin Account (Web & Mobile)
- **Email:** `admin@locustfarm.com`
- **Password:** `admin123`
- **Role:** ADMIN (can create and manage containers)

### Farmer Account (Mobile)
- **Email:** `farmer@locustfarm.com`
- **Password:** `farmer123`
- **Role:** FARMER (can be invited to containers)

**Note:** You can create additional users through the registration flow in the apps.

---

## ✨ Features

### 🎛️ Manual Controls
- **Ventilation System** - Control air circulation with timer and threshold stops
- **Humidifier** - Regulate moisture levels
- **Heating Element** - Maintain optimal temperature
- **Lighting System** - Control lighting duration and intensity
- **Mist Spray** - Fine cooling spray system

### 📊 Dashboard
- Real-time sensor monitoring (updates every 5 seconds)
- Live temperature, humidity, light level, luminosity, and noise tracking
- Historical data charts
- Sensor logs with filtering by date/sensor
- Override console for manual controls

### 📈 Analytics
- Temperature forecasts
- Breeding forecasts and metrics
- AI-powered recommendations
- Locust activity patterns
- Environmental stability metrics
- Estimated hatching predictions

### 🔔 Alerts & Logs
- Real-time critical alerts
- Warning notifications
- System health monitoring
- Searchable logs
- Container-specific alerts
- Notification counter

### 📦 Container Management
- Multiple container support
- Container selection and switching
- Status indicators (Active, Warning, Critical)
- Last updated timestamps
- Real-time data synchronization

### 👤 Profile & Settings
- User profile management
- Role display (Admin/Farmer)
- Theme switching (Light/Dark mode)
- Generate reports
- Account settings

---

## 🔧 Troubleshooting

### Backend Issues

**Port already in use:**
```bash
# Windows - Kill process on port 8000
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Linux/macOS
lsof -ti:8000 | xargs kill -9
```

**Database connection errors:**
- Verify MySQL is running (if using MySQL)
- Check database credentials in `database.py`
- Ensure `locust_farm.db` exists (SQLite) or database is created (MySQL)

**Missing dependencies:**
```bash
pip install -r requirements.txt --force-reinstall
```

---

### Web Application Issues

**Port 5173 already in use:**
```bash
# Kill the process or change port in vite.config.js
npm run dev -- --port 3000
```

**API connection errors:**
- Ensure backend is running at `http://127.0.0.1:8000`
- Check browser console for CORS errors
- Verify API URL in the code

**Dependencies errors:**
```bash
rm -rf node_modules package-lock.json
npm install
```

---

### Mobile Application Issues

**Flutter not found:**
```bash
# Add Flutter to PATH or use full path
flutter doctor
```

**Chrome not available:**
```bash
# Check available devices
flutter devices

# Use another device
flutter run -d <device-id>
```

**API connection from mobile:**
- **Android Emulator:** Use `http://10.0.2.2:8000` instead of `localhost`
- **iOS Simulator:** Use `http://127.0.0.1:8000`
- **Physical Device:** Use your computer's LAN IP (e.g., `http://192.168.1.100:8000`)
- Ensure firewall allows connections on port 8000

**Build errors:**
```bash
flutter clean
flutter pub get
flutter run -d chrome
```

**Hot reload not working:**
```bash
# Press 'r' in terminal to hot reload
# Press 'R' to hot restart
# Press 'q' to quit
```

---

## 🔄 Development Workflow

### Starting All Services at Once

#### Windows (PowerShell):
```powershell
# Terminal 1 - Backend
cd locust-farming-app/backend; python -m uvicorn main:app --reload

# Terminal 2 - Web App
cd locust-farming-app; npm run dev

# Terminal 3 - Mobile App
cd pi_mobile; flutter run -d chrome
```

### Making Changes

- **Backend:** Changes auto-reload with `--reload` flag
- **Web:** Vite hot-reloads automatically
- **Mobile:** Use `r` (hot reload) or `R` (hot restart) in terminal

---

## 📝 API Documentation

Once the backend is running, visit:
- **Swagger UI:** `http://127.0.0.1:8000/docs`
- **ReDoc:** `http://127.0.0.1:8000/redoc`

Key endpoints:
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login and get JWT token
- `GET /containers` - List user's containers
- `GET /containers/{id}/data` - Get container sensor data
- `PUT /containers/{id}/data` - Update container controls

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Authors

- **Nihel** - Initial work and development

---

## 🙏 Acknowledgments

- FastAPI for the excellent Python web framework
- React and Flutter communities for amazing tools
- All contributors and testers

---

## 📞 Support

For issues and questions:
- Open an issue on GitHub
- Contact the development team

---

**Happy Farming! 🦗🌱**

