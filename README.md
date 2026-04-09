# 🍔 FAST Food Delivery App
### Full-Stack Java + React | Like Swiggy / Zomato

A production-ready food delivery platform with 500+ dishes, AI chatbot, Stripe payments, real-time order tracking, and a full admin dashboard — built with Java Spring Boot + React.

---

## 🖥️ Live Demo

| App | URL |
|-----|-----|
| 🛒 Customer App | [fast-food-delivery-srinidhi.netlify.app](https://fast-food-delivery-srinidhi.netlify.app) |
| 🛠️ Admin Panel | [fast-food-admin-srinidhi.netlify.app](https://fast-food-admin-srinidhi.netlify.app) |

**Demo Credentials:**
- Admin: `admin@fastfood.com` / `admin123`
- OTP for register: printed in backend console

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Java 17 + Spring Boot 3 + Spring Security + JWT |
| Database | MySQL 8 |
| Payment | Stripe (Card / UPI / COD) |
| Gen AI | Spring AI + OpenAI GPT-3.5 |
| Frontend | React 18 + Vite + Tailwind CSS |
| Admin Panel | React 18 + Vite + Recharts |

---

## ✨ Features

- ✅ JWT Authentication (register / login / protected routes)
- ✅ 500+ food items across 16 categories — auto-seeded on first run
- ✅ Real-time search with autocomplete
- ✅ Category filter + Sort + Veg filter
- ✅ 3D flip product cards with Add to Cart
- ✅ Coupon / promo code system (WELCOME50, FAST20, NEWUSER, WEEKEND)
- ✅ Stripe card payment + UPI + Cash on Delivery
- ✅ Order tracking with live status steps
- ✅ AI-powered chatbot (Gen AI / GPT)
- ✅ AI food recommendations by mood/preference
- ✅ Admin dashboard with revenue charts (Recharts)
- ✅ Admin CRUD for foods, orders, users
- ✅ Image upload for food items
- ✅ Responsive mobile-first design

---

## 📁 Project Structure

```
FAST-Food-Delivery-App/
├── backend/          ← Spring Boot REST API (port 8080)
│   ├── src/main/java/com/fastfood/app/
│   │   ├── controller/   # Auth, Food, Order, Admin, AI
│   │   ├── model/        # User, Food, Order, OrderItem, Review, Coupon
│   │   ├── repository/   # JPA repositories
│   │   ├── security/     # JWT filter + config
│   │   └── service/      # Business logic + DataSeeder
│   └── src/main/resources/application.properties
├── frontend/         ← React Customer App (port 5173)
│   └── src/
│       ├── components/   # Navbar, FoodCard, AiChatBot, Logo
│       ├── context/      # AppContext (cart, auth, orders)
│       ├── pages/        # Home, Menu, Cart, Checkout, Orders
│       └── utils/        # foodImages.js
├── admin/            ← React Admin Panel (port 5174)
│   └── src/pages/    # Dashboard, ManageFoods, ManageOrders, AddFood
├── START-APP.bat     ← One-click launcher (Windows)
└── STOP-APP.bat      ← One-click stopper (Windows)
```

---

## ⚡ Quick Start

### Prerequisites
- Java 17+, Maven 3.8+
- MySQL 8+
- Node.js 18+
- Stripe account (free test keys)

### 1. Backend

```bash
cd backend
# Edit src/main/resources/application.properties:
# spring.datasource.password=YOUR_MYSQL_PASSWORD
# stripe.secret.key=sk_test_YOUR_KEY
mvn spring-boot:run
```
✅ Backend starts at `http://localhost:8080`  
✅ MySQL DB `fastfood_db` auto-created  
✅ 500+ foods auto-seeded on first run

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```
✅ Opens at `http://localhost:5173`

### 3. Admin Panel

```bash
cd admin
npm install
npm run dev
```
✅ Opens at `http://localhost:5174`

### 4. One-Click Start (Windows)

```bash
# Just double-click:
START-APP.bat
```

---

## 🔑 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login |

### Foods
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/foods` | All foods (500+) |
| GET | `/api/foods/search?q=` | Search |
| GET | `/api/foods/bestsellers` | Bestsellers |
| GET | `/api/foods/categories` | All categories |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/orders/place` | Place order |
| GET | `/api/orders/my-orders` | User orders |

### Gen AI
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/ai/chat` | AI chatbot |
| GET | `/api/ai/recommend?preference=` | AI recommendations |

### Admin (requires ADMIN JWT)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/dashboard` | Stats |
| POST | `/api/admin/foods` | Add food |
| PATCH | `/api/admin/orders/{id}/status` | Update status |

---

## 💳 Payment Test Cards

| Card | Scenario |
|------|----------|
| 4242 4242 4242 4242 | Success |
| 4000 0000 0000 9995 | Declined |

## 🎟️ Coupon Codes

| Code | Discount |
|------|----------|
| WELCOME50 | 50% off up to ₹100 |
| FAST20 | 20% off up to ₹80 |
| NEWUSER | 30% off up to ₹60 |
| WEEKEND | 25% off up to ₹120 |

---

## 🚀 Deployment

### Frontend + Admin → Netlify

```bash
cd frontend && npm run build   # deploy /dist
cd admin    && npm run build   # deploy /dist
```

### Backend → Railway / Render

- Push repo, set start command: `mvn spring-boot:run`
- Add environment variables for DB + Stripe + OpenAI

---

## 👨‍💻 Author

**Srinidhi** · [GitHub](https://github.com/SRINIDHI-2524)

---

> Built as a portfolio project | Java Spring Boot · React · MySQL · Stripe · Gen AI
