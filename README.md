<img width="1920" height="1488" alt="admin-login-page" src="https://github.com/user-attachments/assets/a4e81342-e6e3-4283-bd4b-2d88420560ad" /><img width="1920" height="1488" alt="admin-login-page" src="https://github.com/user-attachments/assets/175d50bd-f5fc-4483-ad44-855bad38bfb4" /># 🍔 Online Food Ordering System

A full-stack online food ordering platform built with **Django REST Framework, React.js, and Tailwind CSS**.

The application allows customers to browse and search food items, manage their cart and wishlist, place and track orders, and submit reviews and ratings. It also provides a separate admin interface for managing food items, categories, users, reviews, orders, and business analytics.

---

## 📸 Project Preview

### Customer Application

**Screenshot 1 — Home / Food Listing/Food Menu**

`
<img width="1920" height="3548" alt="Home-page" src="https://github.com/user-attachments/assets/4c3f82cd-2816-4d76-a935-9df7908ad80a" />
<img width="1920" height="2647" alt="food-menu-page" src="https://github.com/user-attachments/assets/1b67a6f1-7742-443d-9f06-5ec66f7bb8c5" />

`

**Screenshot 2 — Food Details**

`
<img width="1920" height="2556" alt="individual-food-page" src="https://github.com/user-attachments/assets/269eb9c2-6502-412e-a839-e70a617bc259" />

`

**Screenshot 3 — Cart / Checkout**

`<img width="1920" height="2072" alt="payment-page" src="https://github.com/user-attachments/assets/1f16dede-b26c-4371-9d11-2cec648aae52" />

<img width="1920" height="1942" alt="cart-page" src="https://github.com/user-attachments/assets/a0b74de0-44ba-404b-a952-671626d2e9cd" />
`

**Screenshot 4 — Order Tracking and My Order**

`<img width="1920" height="1731" alt="track-order-page (2)" src="https://github.com/user-attachments/assets/c902226a-a691-4844-9e26-f9356eb28c0f" />
<img width="1920" height="2647" alt="my-orders-page" src="https://github.com/user-attachments/assets/678b05fe-2995-4c3a-acc1-b1eccb660168" />

`

---

### Admin Dashboard

**Screenshot 5 — Admin Dashboard and admin Login**

`<img width="1920" height="1488" alt="admin-login-page" src="https://github.com/user-attachments/assets/6117a4d3-498c-47a3-9b01-03f5403ac5e9" />

<img width="1920" height="3177" alt="admin-dashboard-page" src="https://github.com/user-attachments/assets/e3f777e5-f2a0-4e96-8606-cce71dc134ca" />
`

**Screenshot 6 — Order Management**

`<img width="1920" height="1207" alt="admin-view-order-detail-page" src="https://github.com/user-attachments/assets/a7244435-f013-4187-996a-ba981b666b9e" />
<img width="1920" height="912" alt="order-not-confirmed-page" src="https://github.com/user-attachments/assets/3627bbc6-2bb5-4545-882f-f9c1c532cb34" />
<img width="1920" height="1096" alt="all-orders-page" src="https://github.com/user-attachments/assets/f9f1522e-a3ce-4430-8e89-8593091fd09f" />

`

**Screenshot 7 — Food Management**

`<img width="1920" height="1072" alt="add-category-page" src="https://github.com/user-attachments/assets/377faa55-1a71-4fe0-ab6a-617b2c2358f8" />

<img width="1920" height="1420" alt="add-food-page" src="https://github.com/user-attachments/assets/a16dbb96-1dec-4f23-9a5b-7715eb6ad58c" />

<img width="1920" height="1277" alt="manage-food-page" src="https://github.com/user-attachments/assets/0021ae78-0dd7-42e6-872e-0e0b94177f43" />

<img width="1920" height="1717" alt="edit-food-page" src="https://github.com/user-attachments/assets/9aba50ef-270e-4198-a20d-218c200ab92e" />
`

---

## 🎥 Project Demo

---

## 🚀 Key Features

### 👤 Customer

- User registration and login
- Profile management and password change
- Browse and search food items
- Food availability display
- Add/remove items from cart
- Update cart quantity
- Wishlist management
- Place orders
- Order history and order details
- Order cancellation
- Order tracking
- Invoice generation
- Food reviews and ratings

### 🛠️ Admin

- Admin login
- Food category management
- Food item management
- User management
- Review management
- Order management
- Order search and date-based filtering
- Order status updates
- Dashboard metrics
- Weekly/monthly sales summaries
- Top-selling food analysis
- Weekly user-registration statistics

---

## 🔄 Order Flow

The application follows a defined order lifecycle:

```text
Customer Places Order
        ↓
   Not Confirmed
        ↓
      Confirmed
        ↓
 Food Being Prepared
        ↓
    Food Pickup
        ↓
     Delivered
```

An order can also be cancelled when applicable.

Customers can track the current status of their order using the order number.

---

## 🏗️ System Architecture

```text
┌──────────────────────┐
│      React.js        │
│    Tailwind CSS      │
└──────────┬───────────┘
           │
        REST API
           │
           ↓
┌──────────────────────┐
│ Django REST Framework│
│      API Layer       │
└──────────┬───────────┘
           │
           ↓
┌──────────────────────┐
│      Django ORM      │
└──────────┬───────────┘
           │
           ↓
       Database
```

The frontend and backend are separated, with React communicating with Django through REST APIs.

---

## 🧩 Main Modules

```text
Online Food Ordering
│
├── Authentication & Users
├── Food & Categories
├── Cart
├── Wishlist
├── Orders
├── Order Tracking
├── Payment Mode Handling
├── Invoice
├── Reviews & Ratings
└── Admin Dashboard
```

---

## 🛠️ Tech Stack

### Backend

- Python
- Django
- Django REST Framework
- Django ORM

### Frontend

- React.js
- Tailwind CSS

### Other

- REST APIs
- Django ImageField for food images
- Password hashing using Django's password hashing utilities

---

## 🔐 Authentication

The project uses a custom authentication flow rather than JWT.

### Customer Login

Customers log in using their email and password. Passwords are hashed using Django's password hashing utilities.

```text
Registration
     ↓
Password Hashing
     ↓
Database
     ↓
Login
     ↓
check_password()
     ↓
Authentication Result
```

### Admin Login

The admin login uses Django authentication and verifies that the authenticated user has staff privileges.

> **Note:** JWT authentication is not currently implemented.

---

## 🛒 Order & Checkout Flow

When a customer places an order:

1. The backend retrieves the customer's unplaced cart items.
2. A unique order number is generated.
3. Cart items are marked as placed.
4. Delivery information is stored.
5. Payment mode is recorded.
6. The order becomes available for admin processing.
7. The customer can track the order using the generated order number.

---

## 💳 Payment

The application currently supports:

- Cash on Delivery
- Online Payment mode

The project does **not currently integrate a third-party payment gateway** such as Razorpay or Stripe.

Payment gateway integration can be added in a future version.

---

## 📊 Admin Dashboard

The admin dashboard provides business-level information including:

- Overall dashboard metrics
- Monthly sales
- Weekly sales
- Top-selling foods
- Weekly user registrations

This allows administrators to monitor both order activity and basic business trends.

---

## ⭐ Reviews & Ratings

Customers can submit ratings and comments for food items.

The system supports:

- Add review
- View reviews
- Edit review
- Delete review
- Rating summary

Administrators can also view and remove reviews.

---

## 📁 Project Structure

A simplified structure of the project:

```text
project/
│
├── backend/
│   ├── foodordering/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── ...
│   │
│   └── manage.py
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation & Setup

### Backend

Clone the repository:

```bash
git clone <your-repository-url>
cd <project-folder>
```

Create and activate a virtual environment:

```bash
python -m venv venv
```

Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run migrations:

```bash
python manage.py makemigrations
python manage.py migrate
```

Start the Django server:

```bash
python manage.py runserver
```

The backend will run at:

```text
http://127.0.0.1:8000/
```

### Frontend

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

---

## 🔗 API Base URL

The backend APIs are available under:

```text
/api/
```

Examples:

```text
POST /api/register/
POST /api/login/
GET  /api/food_search/
POST /api/cart-add/
POST /api/place_order/
GET  /api/track_order/<order_number>/
GET  /api/reviews/<food_id>/
```

The complete API specification is documented separately in the project's **SRS document**.

---

## 🗃️ Core Data Models

The main database entities are:

```text
User
  │
  ├── Order
  ├── Review
  └── Wishlist

Category
  │
  └── Food
       │
       ├── Order
       ├── Review
       └── Wishlist

Order
  ├── OrderAddress
  ├── FoodTracking
  └── PaymentDetail
```

---

## 🔮 Future Enhancements

Potential improvements include:

- Razorpay/Stripe payment integration
- Stronger authentication and API permissions
- Email/SMS order notifications
- Location-based food discovery
- Personalized food recommendations
- AI-powered customer-support chatbot
- Semantic food search
- RAG-based food/FAQ assistant
- Inventory management
- Coupons and discounts

---

## 📚 Documentation

For detailed requirements, data models, functional requirements, API specifications, security requirements, and system design, refer to:

**[Software Requirements Specification (SRS)](./SRS.md)**

---

## 👩‍💻 Author

**Kajal Yadav**

Full-Stack / Backend Developer  
Django | Django REST Framework | React.js | Python
