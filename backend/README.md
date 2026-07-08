# Shubhayatra Divine Food

Coupon Donation Management Platform v1.0

---

# Technology Stack

- FastAPI 0.115
- PostgreSQL 17
- SQLAlchemy 2
- React 19
- Tailwind CSS 4

---

# Features

- JWT Authentication
- OTP Login
- Coupon Management
- Sponsor Dashboard
- Programme Centers
- Facility Centers
- Coupon Tracking
- Razorpay Integration
- SMS Notifications
- Reports
- RBAC
- Docker Ready

---

# Project Setup

## Step 1: Create Virtual Environment

```powershell
python -m venv venv
```

---

## Step 2: Activate Virtual Environment

### Windows PowerShell

```powershell
.\venv\Scripts\Activate
```

### Windows CMD

```cmd
venv\Scripts\activate
```

After activation, you should see:

```text
(venv) PS C:\backend>
```

---

## Step 3: Upgrade pip

```powershell
python -m pip install --upgrade pip
```

---

## Step 4: Install Dependencies

```powershell
pip install -r requirements.txt
```

---

## Step 5: Run the FastAPI Server

```powershell
uvicorn main:app --reload
```

You should see output similar to:

```text
INFO:     Uvicorn running on http://127.0.0.1:8000
```

---

## Step 6: Open API Documentation

Swagger UI

```text
http://127.0.0.1:8000/docs
```

ReDoc

```text
http://127.0.0.1:8000/redoc
```

---

# Project Structure

```
Router
   ↓
Service
   ↓
Repository
   ↓
Database (SQLAlchemy)
   ↓
PostgreSQL
```

---

# Deactivate Virtual Environment

When you're finished working:

```powershell
deactivate
```