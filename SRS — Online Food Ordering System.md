# Software Requirements Specification (SRS)

**Project:** Online Food Ordering System  
**Backend:** Django REST Framework  
**Frontend:** React.js  
**UI Framework:** Tailwind CSS

---

## 1. Introduction

### 1.1 Purpose

The Online Food Ordering System is a full-stack web application that allows customers to browse available food items, search for food, manage a shopping cart and wishlist, place orders, track order status, manage their profiles, and submit food reviews and ratings.

The system also provides separate administrative functionality for managing food categories, food items, users, reviews, and orders. The administrator can update order statuses and monitor business-related information such as sales summaries, top-selling food items, and user-registration trends through dashboard APIs.

The backend is implemented using Django REST Framework and exposes REST APIs consumed by the React.js frontend.

### 1.2 Scope

The system provides functionality for:

- Customer registration and login
- Customer profile management
- Password change
- Food category management
- Food item management
- Food search
- Food availability management
- Random food display
- Shopping cart management
- Wishlist management
- Order placement
- Order history
- Order details
- Order cancellation
- Order tracking
- Delivery address management as part of checkout
- Payment-mode selection
- Invoice generation
- Food reviews and ratings
- Admin user management
- Admin food and category management
- Admin review management
- Admin order management
- Order status management
- Order search and date-based filtering
- Sales and user-registration analytics

### 1.3 Definitions, Acronyms, and Abbreviations

- **API:** Application Programming Interface
- **REST:** Representational State Transfer
- **CRUD:** Create, Read, Update, Delete
- **DRF:** Django REST Framework
- **Admin:** Authorized administrator responsible for managing the food ordering system
- **Customer:** Registered user who browses food and places orders
- **Order Number:** Unique identifier generated for a placed order
- **COD:** Cash on Delivery
- **UI:** User Interface

---

# 2. Overall Description

## 2.1 Product Perspective

The Online Food Ordering System is a full-stack web application consisting of:

- **React.js** for the frontend
- **Tailwind CSS** for frontend styling
- **Django REST Framework** for backend REST APIs
- **Django ORM** for database operations

The React frontend communicates with the Django backend through REST APIs.

The backend is responsible for managing:

- Users
- Categories
- Food items
- Cart items
- Orders
- Delivery addresses
- Food tracking
- Payment information
- Reviews
- Wishlists
- Administrative operations
- Dashboard analytics

The application separates customer-oriented functionality from administrator-oriented functionality.

---

## 2.2 Product Functions

### Customer Functions

The customer can:

- Register an account
- Login
- View and update profile
- Change password
- Browse food items
- Search food items
- View food details
- Add food to cart
- Update food quantity in cart
- Remove cart items
- Add food to wishlist
- Remove food from wishlist
- View wishlist
- Place an order
- View order history
- View order details
- View invoice
- Track order status
- Cancel an order
- Submit food reviews
- Edit or delete reviews
- View food ratings

### Administrator Functions

The administrator can:

- Login through the admin login API
- Manage users
- Delete users
- Manage food categories
- Manage food items
- Edit food items
- Delete food items
- View all reviews
- Delete reviews
- View all orders
- Search orders
- Filter orders between dates
- View order details
- Update order status
- View dashboard metrics
- View monthly sales
- View weekly sales
- View top-selling foods
- View weekly user-registration statistics

---

## 2.3 User Classes and Characteristics

### Customer

A customer is a registered user who uses the application to browse food and place orders.

Customers can manage their own:

- Profile
- Cart
- Wishlist
- Orders
- Reviews

### Administrator

An administrator is responsible for managing the application and monitoring orders and business information.

The administrator has access to management functionality for:

- Users
- Food categories
- Food items
- Reviews
- Orders
- Dashboard analytics

---

## 2.4 Operating Environment

### Backend

- Python 3.x
- Django
- Django REST Framework
- Django ORM

### Frontend

- React.js
- Tailwind CSS

### Database

- Relational database supported by Django ORM

### Application Architecture

- REST API based backend
- React.js client application
- Django media handling for food images

---

## 2.5 Design and Implementation Constraints

- Backend functionality is implemented using Django REST Framework.
- Database operations are handled using Django ORM.
- Passwords are hashed using Django's password hashing utilities.
- Customer and administrator functionality are separated.
- Food images are handled using Django's `ImageField`.
- REST APIs are consumed by the React.js frontend.
- The current implementation does not use JWT authentication.
- The current implementation does not integrate a third-party payment gateway.

---

# 3. Functional Requirements

## 3.1 Authentication and User Management

### 3.1.1 Customer Registration

The system shall allow customers to register using:

- First name
- Last name
- Email
- Mobile number
- Password

The email address must be unique.

During registration, the password is hashed before being stored in the database using Django's password hashing utility.

### 3.1.2 Customer Login

The customer provides:

- Email
- Password

The backend:

1. Searches for the user by email.
2. Retrieves the stored password hash.
3. Uses `check_password()` to verify the supplied password.
4. Returns a successful response containing the user ID and username when the credentials are valid.
5. Returns an unauthorized response for invalid credentials.

### 3.1.3 Customer Profile

Customers can:

- View their profile
- Update profile information
- Change their password

When changing the password, the system verifies the current password before storing the newly hashed password.

### 3.1.4 Administrator Login

The administrator logs in using:

- Username
- Password

The backend uses Django's authentication mechanism and verifies that the authenticated user has staff privileges.

Only a staff user is allowed to successfully log in through the administrator login API.

---

## 3.2 Food Category Management

Administrators can:

- Create food categories
- View category details

Each food item belongs to a category through a foreign-key relationship.

---

## 3.3 Food Management

Administrators can:

- Add food items
- Edit food items
- Delete food items
- Manage food availability
- Set food price
- Set available quantity
- Upload food images
- Add food descriptions

Each food item contains:

- Category
- Item name
- Price
- Description
- Image
- Quantity
- Availability status

Customers can:

- Browse food items
- View individual food details
- Search food items
- View randomly selected food items

The system supports normal food-item searching and does not currently provide location-based restaurant searching.

---

## 3.4 Cart Management

Customers can:

- Add food items to their cart
- View their cart
- Increase quantity
- Decrease quantity
- Remove items from the cart

Cart items are represented using the `Order` model before the order has been finalized.

The system identifies unplaced cart records using the `is_order_placed` field.

The cart flow is:

```text
Select Food
     ↓
Add to Cart
     ↓
is_order_placed = False
     ↓
Update Quantity / Remove Item
     ↓
Checkout
     ↓
Convert Cart Items into Placed Order
```

---

## 3.5 Wishlist Management

Customers can:

- Add food to wishlist
- Remove food from wishlist
- View wishlist

The `Wishlist` model uses a unique constraint on:

```text
user + food
```

This prevents the same customer from adding the same food item to the wishlist multiple times.

---

## 3.6 Order Management

Customers can:

- Place orders
- View order history
- View order details
- View invoice
- Track order
- Cancel orders

When an order is placed:

1. The backend identifies the customer's unplaced cart items.
2. The system checks whether the cart contains items.
3. A unique order number is generated.
4. The cart records are marked as placed.
5. Customer delivery information is stored.
6. An `OrderAddress` record is created.
7. Payment-mode information is recorded.
8. The API returns the generated order number.

Example:

```text
Customer Cart
     ↓
Place Order
     ↓
Generate Unique Order Number
     ↓
Mark Cart Items as Placed
     ↓
Save Delivery Address
     ↓
Save Payment Information
     ↓
Order Created
```

---

## 3.7 Order Tracking and Status Management

The system provides separate APIs for managing different stages of the order.

The intended customer-facing order lifecycle is:

```text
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

An order can also be marked as:

```text
Cancelled
```

The customer can retrieve the current order status using the order number.

The `FoodTracking` model records:

- Order
- Status
- Remark
- Status time
- Whether the order was cancelled by the customer

This provides a history of order-status updates.

---

## 3.8 Payment Handling

The system supports two payment modes:

- Cash on Delivery
- Online Payment

The selected payment mode is associated with the order number.

The `PaymentDetail` model contains payment-related information such as:

- User
- Order number
- Payment mode
- Payment date
- Online payment information where applicable

### Current System Limitation

The current implementation does not integrate an external payment gateway such as Razorpay or Stripe.

Therefore, the payment functionality should be considered **payment-mode handling rather than real payment gateway processing**.

For a production system, sensitive card information should be handled by a certified payment provider rather than storing raw card details or CVV in the application database.

---

## 3.9 Invoice Generation

The system provides invoice generation using the order number.

The invoice contains:

- Order number
- Ordered food items
- Food price
- Quantity
- Total price per item
- Delivery address
- Grand total
- Order information

The total for an individual food item is calculated as:

```text
Item Total = Food Price × Quantity
```

The grand total is calculated by adding the totals of all food items belonging to the order.

---

## 3.10 Reviews and Ratings

Customers can:

- Add reviews
- View food reviews
- Edit reviews
- Delete reviews
- View rating summaries

Each review is associated with:

- User
- Food
- Rating
- Comment
- Creation date

Administrators can:

- View all reviews
- Delete reviews

---

## 3.11 Administrator Dashboard and Analytics

The administrator dashboard provides APIs for monitoring application and business activity.

The system provides:

### Dashboard Metrics

General application-level metrics.

### Monthly Sales Summary

Provides sales information grouped by month.

### Weekly Sales Summary

Provides sales information grouped by week.

### Top-Selling Foods

Identifies food items that have generated the highest sales/order quantities.

### Weekly User Registration

Provides statistics showing user registrations over weekly periods.

These APIs allow the React admin dashboard to display business-level information rather than only CRUD data.

---

# 4. External Interface Requirements

## 4.1 REST API

The backend exposes REST APIs under:

```text
/api/
```

The main API modules are:

- Authentication
- Users
- Categories
- Foods
- Cart
- Orders
- Wishlist
- Reviews
- Admin
- Order tracking

---

## 4.2 Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/register/` | Register customer |
| POST | `/api/login/` | Customer login |
| POST | `/api/admin-login/` | Administrator login |

---

## 4.3 User APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/user/<user_id>/` | Get user profile |
| PUT | `/api/user_update/<user_id>/` | Update profile |
| POST | `/api/change_password/<user_id>/` | Change password |

---

## 4.4 Food and Category APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/add-category/` | Add category |
| GET | `/api/category/<id>/` | Get category |
| POST | `/api/add-food-item/` | Add food item |
| GET | `/api/foods/<id>/` | Get food details |
| PUT | `/api/edit-food/<id>/` | Edit food |
| DELETE | `/api/delete-food/<id>/` | Delete food |
| GET | `/api/food_search/` | Search food |
| GET | `/api/random_foods/` | Get random foods |
e
---

## 4.5 Cart APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/cart-add/` | Add food to cart |
| GET | `/api/cart/<user_id>/` | Get user's cart |
| PATCH/POST | `/api/cart-update_quantity/` | Update cart quantity |
| DELETE | `/api/cart-remove/<id>/` | Remove cart item |

---

## 4.6 Order APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/place_order/` | Place order |
| GET | `/api/orders/<user_id>/` | Get user's orders |
| GET | `/api/orders/by_order_number/<order_number>/` | Get order details |
| GET | `/api/invoice/<order_number>/` | Generate invoice |
| POST/PATCH | `/api/cancel_order/<order_number>/` | Cancel order |
| GET | `/api/track_order/<order_number>/` | Track order |

---

## 4.7 Admin Order APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/orders-not-confirmed/` | View unconfirmed orders |
| GET | `/api/orders-confirmed/` | View confirmed orders |
| GET | `/api/food_being_prepared/` | View food preparation orders |
| GET | `/api/foodpickup/` | View pickup orders |
| GET | `/api/orders-delivered/` | View delivered orders |
| GET | `/api/orders-cancelled/` | View cancelled orders |
| GET | `/api/all-orders/` | View all orders |
| GET | `/api/order-between-dates/` | Filter orders by date |
| GET | `/api/admin-view-order-detail/<order_number>/` | View order details |
| POST/PATCH | `/api/update-order-status/` | Update order status |
| GET | `/api/search-order/` | Search orders |

---

## 4.8 Wishlist APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/wishlist/add/` | Add food to wishlist |
| DELETE | `/api/wishlist/remove/` | Remove wishlist item |
| GET | `/api/wishlist/<user_id>/` | Get wishlist |

---

## 4.9 Review APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/reviews/add/<food_id>/` | Add review |
| GET | `/api/reviews/<food_id>/` | Get food reviews |
| PUT/DELETE | `/api/review_edit/<id>/` | Edit/delete review |
| GET | `/api/food_rating_summary/<food_id>/` | Get rating summary |

---

## 4.10 Admin Dashboard APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/dashboard_metrics/` | Dashboard metrics |
| GET | `/api/monthly_sales_summary/` | Monthly sales |
| GET | `/api/weekly_sales_summary/` | Weekly sales |
| GET | `/api/top_selling_foods/` | Top-selling foods |
| GET | `/api/weekly_user_registration/` | Weekly registrations |

---

# 5. Data Model Overview

## 5.1 User

The `User` entity stores customer information.

Main fields:

- `id`
- `first_name`
- `last_name`
- `email`
- `mobile`
- `password`
- `reg_date`

The email field is unique.

---

## 5.2 Category

Stores food categories.

Main fields:

- `id`
- `category_name`
- `create_date`

---

## 5.3 Food

Stores food-item information.

Main fields:

- `id`
- `category`
- `item_name`
- `item_price`
- `item_description`
- `image`
- `item_quantity`
- `is_available`

Relationship:

```text
Category 1 ─────────── * Food
```

One category can contain multiple food items.

---

## 5.4 Order

The `Order` model represents both cart items and placed order items.

Main fields:

- `id`
- `user`
- `food`
- `quantity`
- `is_order_placed`
- `order_number`
- `status`
- `full_name`
- `phone_number`
- `delivery_address`
- `created_at`

The `is_order_placed` field distinguishes between:

```text
Cart item → False
Placed order → True
```

Relationship:

```text
User 1 ─────────── * Order
Food 1 ─────────── * Order
```

---

## 5.5 OrderAddress

Stores delivery information associated with an order.

Main fields:

- `user`
- `order_number`
- `address`
- `order_time`
- `order_final_status`

---

## 5.6 FoodTracking

Stores order tracking information.

Main fields:

- `order`
- `remark`
- `status`
- `status_time`
- `order_cancelled_by_user`

Relationship:

```text
Order 1 ─────────── * FoodTracking
```

This allows multiple tracking/status records to be associated with an order.

---

## 5.7 PaymentDetail

Stores selected payment mode and payment-related information.

Main fields:

- `user`
- `order_number`
- `payment_mode`
- `card_holder`
- `card_number`
- `expiry_date`
- `cvv`
- `payment_date`

Payment modes:

```text
COD
Online Payment
```

---

## 5.8 Review

Stores food reviews and ratings.

Main fields:

- `user`
- `food`
- `rating`
- `comment`
- `created_at`

Relationships:

```text
User 1 ─────────── * Review
Food 1 ─────────── * Review
```

---

## 5.9 Wishlist

Stores food items saved by customers.

Main fields:

- `user`
- `food`
- `added_on`

A unique constraint prevents duplicate user-food wishlist entries.

```text
User 1 ─────────── * Wishlist
Food 1 ─────────── * Wishlist
```

---

# 6. Security Requirements

The current implementation provides the following security-related mechanisms:

- Customer passwords are hashed using Django's password hashing utilities.
- `check_password()` is used during password verification.
- Admin login verifies Django authentication and staff privileges.
- Email addresses are unique.
- Customer and administrator functionality are separated.

### Important implementation consideration

The current API uses user IDs in several URLs, such as:

```text
/user/<user_id>/
/cart/<user_id>/
/orders/<user_id>/
/wishlist/<user_id>/
```

For a production application, these endpoints should be protected using proper authentication and authorization so that one customer cannot access another customer's resources simply by changing the ID.

Similarly, administrative endpoints should be protected using explicit permission classes rather than relying only on the frontend to hide admin functionality.

---

# 7. Non-Functional Requirements

## 7.1 Performance

- APIs should provide efficient responses for normal operations.
- Database queries should retrieve only the required records.
- Related objects should be fetched efficiently using Django ORM techniques such as `select_related()` where appropriate.

## 7.2 Security

- Passwords should never be stored as plain text.
- Django password hashing utilities are used.
- Administrator access should be restricted to authorized staff users.
- Customer resources should be protected from unauthorized access.

## 7.3 Maintainability

- Backend functionality is organized into API views.
- Serializers handle conversion between Django models and API responses.
- URL routing separates application functionality.
- Django ORM handles database operations.
- React and Django are separated through REST APIs.

## 7.4 Usability

- React.js provides an interactive frontend.
- Tailwind CSS provides responsive styling.
- REST APIs provide a structured communication layer between frontend and backend.

## 7.5 Reliability

- Order creation involves multiple related records such as order items, address information, and payment information.
- The application should maintain consistency between these records during checkout.

---

# 8. API Documentation

The backend is implemented using Django REST Framework.

If an API schema/documentation package has been configured, interactive API documentation can be exposed through the configured documentation endpoint.

The current project does not inherently provide `/docs` simply by using DRF; an API documentation package or schema configuration must be added separately.

---

# 9. Future Enhancements

The following features can be considered for future versions:

### Payment

- Razorpay/Stripe integration
- Secure payment confirmation
- Payment transaction tracking

### Security

- JWT or session-based authentication with DRF permissions
- Role-based API permissions
- Object-level authorization
- Rate limiting

### Food Discovery

- Personalized food recommendations
- Semantic food search
- Category-based recommendations
- AI-powered food recommendations

### Customer Support

- AI-powered food-ordering chatbot
- RAG-based FAQ and order-support assistant
- Automated order-support agent

### Notifications

- Email order confirmation
- Order-status notifications
- SMS/WhatsApp notifications

### Ordering

- Restaurant/location-based food discovery
- Estimated delivery time
- Inventory/stock management
- Coupon and discount system

### Reviews

- Verified-purchase reviews
- Review moderation
- Review sorting and filtering
- Review sentiment analysis

---

# 10. System Architecture

The overall application architecture is:

```text
                 ┌─────────────────────┐
                 │      Customer       │
                 │      / Admin        │
                 └──────────┬──────────┘
                            │
                            ↓
                 ┌─────────────────────┐
                 │     React.js UI     │
                 │    Tailwind CSS     │
                 └──────────┬──────────┘
                            │
                       REST API
                            │
                            ↓
                 ┌─────────────────────┐
                 │ Django REST         │
                 │ Framework           │
                 └──────────┬──────────┘
                            │
             ┌──────────────┼──────────────┐
             ↓              ↓              ↓
        API Views       Serializers     Django ORM
             │                             │
             └──────────────┬──────────────┘
                            ↓
                     Database
                            │
             ┌──────────────┼──────────────┐
             ↓              ↓              ↓
           Users          Foods          Orders
                            │
                  ┌─────────┼─────────┐
                  ↓         ↓         ↓
                Cart     Wishlist   Reviews
```

---

# 11. End-to-End Application Flow

```text
Customer Registration
        ↓
Customer Login
        ↓
Browse/Search Food
        ↓
View Food Details
        ↓
Add to Cart / Wishlist
        ↓
View Cart
        ↓
Checkout
        ↓
Enter Delivery Information
        ↓
Select Payment Mode
        ↓
Generate Unique Order Number
        ↓
Create Order
        ↓
Admin Receives Order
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
        ↓
Customer Views Order / Invoice
        ↓
Customer Reviews Food
```

---

# 12. Summary

The Online Food Ordering System provides a complete customer-to-order workflow through a React.js frontend and Django REST Framework backend.

The system covers food discovery, cart management, wishlist management, checkout, order tracking, reviews, and administrative management. The administrator dashboard additionally provides sales and user-registration analytics.

The architecture separates frontend presentation from backend business logic through REST APIs, making the system suitable for future extension with features such as real payment gateways, stronger API authentication and authorization, notifications, personalized recommendations, and AI-powered customer support.