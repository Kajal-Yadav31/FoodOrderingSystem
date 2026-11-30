# Software Requirements Specification (SRS)
## Food Online – AI-Powered Food Ordering Platform

**Project:** Food Online  
**Backend:** Python, Django, Django REST Framework  
**Frontend:** React.js, Tailwind CSS  
**AI Integration:** Groq LLM, Tool Calling, AI Agent Architecture,LangChain
**RAG Framework:** ChromaDB, PyPDF  
**Real-Time Communication:** Server-Sent Events (SSE)

---

# 1. Introduction

## 1.1 Purpose

Food Online is a full-stack food ordering platform enhanced with Generative AI capabilities.

The application allows customers to browse food items, search for food, manage their cart and wishlist, place orders, track deliveries, and submit reviews and ratings.

In addition to traditional food ordering functionality, the application integrates an AI-powered food assistant that allows customers to interact with the platform using natural language.

The AI assistant uses a Groq-hosted Large Language Model (LLM) with a tool-calling architecture to understand customer requests and execute predefined backend operations such as food searching, cart management, wishlist management, and order-related operations.

The project also incorporates a Retrieval-Augmented Generation (RAG) pipeline that retrieves relevant information from knowledge documents using embeddings and ChromaDB.

LangChain is used to organize the document-processing and retrieval workflow, while Server-Sent Events (SSE) provide real-time monitoring of AI agent execution events through the admin interface.

The backend is developed using Django REST Framework, while React.js provides the customer and administrator interfaces.

## 1.2 Project Objectives

The main objectives are:

- Develop a complete food ordering application using React.js and Django REST Framework.
- Implement customer and administrator functionality.
- Integrate an AI assistant that understands natural-language requests.
- Enable the AI assistant to interact with existing backend business logic through predefined tools.
- Implement a RAG pipeline for retrieving information from knowledge documents.
- Use LangChain to organize document processing and retrieval.
- Use ChromaDB for vector storage and similarity search.
- Implement real-time monitoring of AI agent execution using SSE.
- Maintain conversation history for continuous AI interactions.
- Provide a modular architecture that can be extended with additional AI capabilities.

## 1.3 Scope

The system is divided into four major functional areas.

**1. Food Ordering Application**
- Customer registration and login.
- Food browsing and searching.
- Cart and wishlist management.
- Order placement and tracking.
- Reviews and ratings.

**2. Administrative Application**
- User management.
- Food and category management.
- Order and review management.
- Business analytics.
- AI agent monitoring.

**3. AI Food Assistant**
- Natural-language understanding.
- LLM-based tool selection.
- Backend tool execution.
- Food search and filtering.
- Cart and wishlist operations.
- Order-related interactions.
- Conversation history management.

**4. RAG and AI Monitoring**
- PDF document processing.
- Text chunking.
- Embedding generation.
- Vector storage using ChromaDB.
- Similarity-based document retrieval.
- Context-based answer generation.
- LangChain-based retrieval workflow.
- Real-time AI execution monitoring using SSE.

## 1.4 Definitions and Abbreviations

| Term | Description |
|---|---|
| API | Application Programming Interface |
| REST | Representational State Transfer |
| DRF | Django REST Framework |
| CRUD | Create, Read, Update, Delete |
| LLM | Large Language Model |
| AI Agent | An LLM-based system capable of selecting and executing tools to accomplish tasks |
| Tool Calling | A mechanism through which an LLM requests predefined application functions |
| RAG | Retrieval-Augmented Generation |
| Embedding | Numerical representation of text |
| Vector Database | Database designed to store and search vector embeddings |
| ChromaDB | Vector database used for document embeddings |
| LangChain | Framework for developing LLM-powered applications |
| SSE | Server-Sent Events |
| COD | Cash on Delivery |
| ORM | Object Relational Mapper |

---

# 2. Overall System Description

## 2.1 Product Perspective

Food Online follows a client-server architecture.

The React frontend communicates with Django REST Framework through REST APIs.

The Django backend handles application business logic, database operations, authentication, and AI integration.

The AI components extend the existing backend rather than operating as an independent application.

The system consists of the following major components:

| Component | Responsibility |
|---|---|
| React.js | Customer, admin, and AI assistant interfaces |
| Tailwind CSS | Frontend styling |
| Django REST Framework | Backend API layer |
| Django ORM | Database operations |
| Groq LLM | Natural-language understanding and tool selection |
| AI Tool Executor | Validation and execution of predefined tools |
| LangChain | RAG document processing and retrieval workflow |
| ChromaDB | Vector storage and similarity search |
| PyPDF | PDF text extraction |
| SSE | Real-time event streaming |
| Database | Application data and conversation history |

## 2.2 Product Functions

The system provides the following major functionalities.

### Customer Functions
- Registration and login.
- Profile management.
- Food browsing and searching.
- Cart management.
- Wishlist management.
- Order placement.
- Order tracking.
- Invoice generation.
- Reviews and ratings.
- AI-powered food assistance.

### Administrator Functions
- Admin authentication.
- User management.
- Food and category management.
- Order management.
- Review management.
- Dashboard analytics.
- AI agent execution monitoring.

### AI Functions
- Natural-language query processing.
- LLM-based tool selection.
- Structured tool execution.
- Backend integration.
- Conversation history.
- Document-based question answering.
- Context retrieval through ChromaDB.

### Monitoring Functions
- Agent execution event tracking.
- Tool-call monitoring.
- Tool-result monitoring.
- Real-time event streaming to the admin interface.

## 2.3 User Classes

### Customer

A registered user who can browse food, place orders, manage personal information, and interact with the AI assistant.

### Administrator

An authorized staff user responsible for managing application data, orders, reviews, analytics, and monitoring AI agent activity.

### AI Assistant

An LLM-powered application component that interprets user requests and interacts with predefined backend tools.

The AI assistant does not have unrestricted database access. Application operations are performed through controlled backend functions.

## 2.4 Operating Environment

**Backend**
- Python 3.x
- Django
- Django REST Framework
- Django ORM

**Frontend**
- React.js
- Tailwind CSS
- Axios

**AI**
- Groq API
- LLM tool calling
- Prompt engineering

**RAG**
- LangChain
- ChromaDB
- PyPDF
- Embedding models

**Communication**
- REST APIs
- Server-Sent Events

**Database**
- Relational database supported by Django ORM.

## 2.5 Design Constraints

- React communicates with Django through REST APIs.
- Backend business logic is implemented using Django.
- Database operations are performed through Django ORM.
- AI tools must be predefined and validated before execution.
- The LLM must not directly execute arbitrary database queries.
- Customer-specific operations must use the authenticated user's context.
- RAG answers should use retrieved document context.
- ChromaDB stores document embeddings for semantic retrieval.
- SSE is used for one-way server-to-client event streaming.
- The current application does not integrate a third-party payment gateway.

---

# 3. Functional Requirements

## 3.1 Authentication and User Management

### 3.1.1 Customer Registration

The system shall allow customers to register using:

- First name.
- Last name.
- Email.
- Mobile number.
- Password.

The email address must be unique.

Passwords are hashed using Django's password hashing utilities before being stored.

### 3.1.2 Customer Login

The customer provides email and password.

The backend verifies the supplied credentials using the stored password hash.

The system returns an authentication result and relevant user information.

Invalid credentials must return an appropriate error response.

### 3.1.3 Customer Profile

Customers can:

- View their profile.
- Update profile information.
- Change their password.

The system verifies the current password before accepting a password change.

### 3.1.4 Administrator Login

Administrators log in through the admin authentication functionality.

The backend verifies the user's credentials and staff privileges.

Only authorized staff users should access administrative functionality.

---

## 3.2 Food Category Management

Administrators can:

- Create food categories.
- View category information.
- Manage category records.

Each food item belongs to a category through a foreign-key relationship.

## 3.3 Food Management

Administrators can:

- Add food items.
- Edit food items.
- Delete food items.
- Manage food availability.
- Set food prices.
- Set available quantities.
- Upload food images.
- Add food descriptions.

Each food item contains:

- Category.
- Item name.
- Price.
- Description.
- Image.
- Quantity.
- Availability status.
- Food type, where applicable.

Customers can:

- Browse food items.
- View food details.
- Search food items.
- Filter food by price and food type.
- View available and unavailable food items.
- View randomly selected food items.

## 3.4 Cart Management

Customers can:

- Add food items to their cart.
- View cart items.
- Increase or decrease quantities.
- Remove items from the cart.

The application uses the `Order` model to represent cart items before checkout.

The `is_order_placed` field distinguishes between cart items and finalized order items.

```text
Select Food
     |
     v
Add to Cart
     |
     v
is_order_placed = False
     |
     v
Update Quantity / Remove Item
     |
     v
Checkout
     |
     v
Convert Cart Items into Placed Order
```

The backend must validate food availability and quantity before accepting cart operations.

## 3.5 Wishlist Management

Customers can:

- Add food to wishlist.
- Remove food from wishlist.
- View saved food items.

The Wishlist model uses a unique constraint on:

```text
user + food
```

This prevents duplicate wishlist entries for the same user and food item.

## 3.6 Order Management

Customers can:

- Place orders.
- View order history.
- View order details.
- View invoices.
- Track orders.
- Cancel eligible orders.

When an order is placed:

1. The backend retrieves the customer's unplaced cart items.
2. The system validates that the cart contains items.
3. A unique order number is generated.
4. Cart records are marked as placed.
5. Delivery information is stored.
6. An OrderAddress record is created.
7. Payment-mode information is recorded.
8. The generated order number is returned.

```text
Customer Cart
     |
     v
Place Order
     |
     v
Generate Unique Order Number
     |
     v
Mark Cart Items as Placed
     |
     v
Save Delivery Address
     |
     v
Save Payment Information
     |
     v
Order Created
```

## 3.7 Order Tracking

The system provides order status management.

The customer-facing order lifecycle is:

```text
Not Confirmed
      |
      v
Confirmed
      |
      v
Food Being Prepared
      |
      v
Out for Delivery
      |
      v
Completed
```

An order can also be cancelled when applicable.

The customer can retrieve the current order status using the order number.

The FoodTracking model maintains status history, remarks, and status timestamps.

## 3.8 Payment Handling

The system supports:

- Cash on Delivery.
- Online Payment mode.

The selected payment mode is associated with the order.

**Current limitation:** The application does not currently integrate a third-party payment gateway such as Razorpay or Stripe. Therefore, online payment mode selection should not be interpreted as actual payment processing.

## 3.9 Invoice Generation

The system generates an invoice using the order number.

The invoice contains:

- Order number.
- Ordered food items.
- Food price.
- Quantity.
- Item total.
- Delivery address.
- Grand total.
- Order information.

Calculation:

```text
Item Total = Food Price × Quantity

Grand Total = Sum of All Item Totals
```

## 3.10 Reviews and Ratings

Customers can:

- Add reviews.
- View food reviews.
- Edit their reviews.
- Delete their reviews.
- View rating summaries.

Each review is associated with a user, food item, rating, and comment.

Administrators can view and remove reviews.

## 3.11 Administrator Dashboard

The admin dashboard provides business-related analytics.

It includes:

- Overall dashboard metrics.
- Monthly sales summaries.
- Weekly sales summaries.
- Top-selling food items.
- Weekly user-registration statistics.

These metrics help administrators monitor order activity and basic business trends.

---

# 4. AI Assistant Requirements

## 4.1 AI Food Assistant Overview

The system shall provide an AI-powered food assistant that allows customers to interact with the food ordering application using natural language.

The assistant uses a Groq-hosted LLM with a tool-calling architecture.

Instead of requiring customers to manually navigate through different pages, they can describe what they want in conversational language.

For example:

**User:**

"Find spicy vegetarian food under ₹300."

The assistant understands the request, identifies the relevant food-search operation, and generates a structured tool call containing the required filters.

The backend executes the corresponding Django function and returns the results to the LLM.

The LLM then generates a user-friendly response.

## 4.2 AI Assistant Functional Requirements

The assistant shall support the following categories of operations, according to the tools exposed to it:

### Food Operations

- Search food items.
- Filter food by price.
- Filter food by category.
- Filter by vegetarian or non-vegetarian type.
- Find cheapest food items.
- Find expensive food items.
- Retrieve food details.
- Retrieve food reviews and ratings.

### Cart Operations

- View cart items.
- Add food to cart.
- Update cart quantity.
- Remove cart items.

### Wishlist Operations

- View wishlist.
- Add food to wishlist.
- Remove food from wishlist.

### Order Operations

- Support available order-related operations.
- Retrieve order-related information where exposed through the backend tools.

All customer-specific operations must use the authenticated user context.

The LLM must not be trusted to supply or modify the identity of the customer performing an operation.

## 4.3 AI Agent Architecture

The assistant follows a tool-calling execution workflow.

```text
              React Chat Interface
                      |
                      v
               Django API Endpoint
                      |
                      v
            Conversation Management
                      |
                      v
                  Groq LLM
                      |
                      v
                Tool Selection
                      |
                      v
                Tool Executor
                      |
                      v
              Argument Validation
                      |
                      v
           Django Backend Functions
                      |
                      v
                  Django ORM
                      |
                      v
                   Database
                      |
                      v
                  Tool Result
                      |
                      v
                   Groq LLM
                      |
                      v
              Final AI Response
                      |
                      v
                  React UI
```

## 4.4 AI Assistant Modules

The AI assistant is organized into separate modules.

| Module | Responsibility |
|---|---|
| `agents.py` | Initializes the LLM and manages the agent execution loop |
| `prompts.py` | Defines system instructions and assistant behavior |
| `tool_schemas.py` | Defines available tools and their argument structures |
| `tools.py` | Contains backend functions for food, cart, wishlist, and order operations |
| `tool_executor.py` | Validates and executes tool calls |

### Agent Execution Requirements

The system shall:

1. Receive a customer message.
2. Retrieve the relevant conversation history.
3. Send the conversation and available tool definitions to the LLM.
4. Receive the LLM response.
5. Identify whether a tool call is required.
6. Validate the requested tool and its arguments.
7. Execute the corresponding backend function.
8. Return the tool result to the LLM.
9. Continue the execution loop when another tool call is required.
10. Return the final response to the customer.

The execution loop should have a configured maximum number of tool rounds to avoid uncontrolled execution.

## 4.5 Backend Tool Execution and Security

The LLM is responsible for deciding which available tool is appropriate.

The backend is responsible for executing the actual operation.

The system shall:

- Allow only predefined tools.
- Validate tool arguments.
- Validate prices, quantities, identifiers, and supported actions.
- Check user authentication and permissions.
- Perform database operations through Django ORM.
- Handle invalid tool requests and execution errors.
- Prevent unauthorized access to another customer's data.

The LLM must not directly access Django models or execute arbitrary SQL or ORM queries.

## 4.6 Conversation Management and Memory

The application maintains conversation history through Conversation and Message models.

The system shall:

- Create and identify conversations.
- Store user messages.
- Store assistant messages.
- Maintain conversation identifiers.
- Retrieve previous messages when continuing a conversation.
- Provide relevant history to the LLM as context.

This allows the assistant to maintain continuity across multiple messages.

---

# 5. Retrieval-Augmented Generation (RAG) Requirements

## 5.1 RAG Overview

The project implements a Retrieval-Augmented Generation pipeline to answer questions using information from external knowledge documents.

A general-purpose LLM may not know application-specific policies or support information.

RAG addresses this limitation by retrieving relevant document content and supplying it to the LLM before generating an answer.

The knowledge base can contain information such as:

- Order cancellation policies.
- Refund procedures.
- Delivery guidelines.
- Customer support information.
- Other application-specific documentation.

## 5.2 RAG Functional Requirements

The system shall:

- Load PDF knowledge documents.
- Extract document text.
- Divide large documents into smaller chunks.
- Generate embeddings for text chunks.
- Store embeddings in ChromaDB.
- Convert user questions into embeddings.
- Retrieve relevant document chunks.
- Construct context from retrieved content.
- Provide retrieved context to the LLM.
- Generate a response based on the supplied context.

## 5.3 RAG Architecture

```text
           Knowledge Documents
                   |
                   v
              PDF Loading
                   |
                   v
                PyPDF
                   |
                   v
                Chunking
                   |
                   v
               Embeddings
                   |
                   v
                ChromaDB
              Vector Storage
                   |
                   |
              User Question
                   |
                   v
             Query Embedding
                   |
                   v
            Similarity Search
                   |
                   v
          Relevant Document Chunks
                   |
                   v
           Context Construction
                   |
                   v
                   LLM
                   |
                   v
              Final Answer
```

## 5.4 Document Processing

The system uses PyPDF to extract text from PDF documents.

The extracted content is divided into smaller chunks.

Chunking helps:

- Manage large documents.
- Improve retrieval relevance.
- Avoid sending entire documents to the LLM.
- Keep the retrieved context within model token limits.

## 5.5 Embedding Generation

The system converts document chunks into numerical vector representations using an embedding model.

Embeddings capture semantic information about the text.

This allows the retrieval system to identify related content even when the user and document use different words.

## 5.6 Vector Database

ChromaDB is used as the vector database.

It stores:

- Document embeddings.
- Associated text chunks.
- Relevant document metadata.

The vector database supports similarity-based retrieval.

## 5.7 Similarity Search

When a user submits a question:

1. The question is converted into an embedding.
2. The query embedding is compared with stored document embeddings.
3. The most relevant document chunks are retrieved.
4. Retrieved content is passed to the LLM as context.

## 5.8 Answer Generation

The LLM receives:

- The user's question.
- Retrieved document content.
- Instructions for generating a response using the supplied context.

The objective is to produce answers grounded in the available knowledge documents instead of relying entirely on the model's internal knowledge.

RAG reduces the likelihood of unsupported responses but does not guarantee that hallucinations will never occur.

---

# 6. LangChain Integration

## 6.1 Purpose

LangChain is used in the project's RAG workflow to organize document processing and retrieval operations.

It provides reusable components that reduce the amount of manual integration code required to connect document loaders, text splitters, embeddings, and vector stores.

## 6.2 LangChain Responsibilities

The RAG implementation uses the relevant LangChain components for:

- Document loading and processing.
- Text splitting.
- Embedding integration.
- Vector store integration.
- Document retrieval.

ChromaDB serves as the vector store, while the LLM uses retrieved document context to generate answers.

## 6.3 LangChain Workflow

```text
             PDF Documents
                   |
                   v
            Document Loader
                   |
                   v
              Text Splitter
                   |
                   v
             Embedding Model
                   |
                   v
             ChromaDB Vector Store
                   |
                   v
             Document Retriever
                   |
                   v
              Relevant Context
                   |
                   v
                   LLM
                   |
                   v
              Final Response
```

**Architecture clarification:** The Groq tool-calling food agent and the LangChain-based RAG workflow are separate responsibilities. The agent uses its tool-calling execution architecture, while LangChain organizes the document retrieval pipeline. They should not be presented as one identical workflow.

---

# 7. Real-Time AI Agent Monitoring Using SSE

## 7.1 Purpose

The system provides an administrator monitoring mechanism using Server-Sent Events (SSE).

An AI agent performs several internal operations before generating its final response.

Simply displaying the final answer does not provide visibility into these internal execution steps.

SSE allows the backend to stream agent execution events to the admin interface as they occur.

## 7.2 Monitoring Requirements

The monitoring system shall provide visibility into relevant events such as:

- Agent execution started.
- User request received.
- Tool selected.
- Tool arguments generated.
- Tool execution started.
- Tool execution completed.
- Tool execution failed.
- Tool result received.
- Final response generated.

The actual events depend on the monitoring events emitted by the backend.

## 7.3 SSE Architecture

```text
             AI Agent Execution
                     |
                     v
               Agent Events
                     |
                     v
             Django SSE Endpoint
                     |
                     v
              Event Streaming
                     |
                     v
              Admin Dashboard
                     |
                     v
          Real-Time Monitoring UI
```

## 7.4 SSE Functional Requirements

The system shall:

- Expose an SSE monitoring endpoint.
- Stream available agent execution events.
- Allow the admin interface to receive events continuously.
- Display tool calls and execution results.
- Provide visibility into execution errors.
- Support real-time monitoring without repeated polling.

## 7.5 Why SSE?

SSE provides one-way communication from the server to the client.

It is suitable for this monitoring requirement because the backend produces events and the admin dashboard consumes them.

Compared with repeated HTTP polling, SSE provides a continuous event stream without requiring the frontend to repeatedly request updates.

The monitoring endpoint must be restricted to authorized administrators.

Sensitive information, passwords, API keys, and private customer data should not be exposed in monitoring events.

---

# 8. External Interface Requirements

## 8.1 User Interface

The frontend is implemented using React.js and Tailwind CSS.

It provides separate interfaces for:

**Customer**
- Registration and login.
- Food browsing.
- Cart and wishlist.
- Checkout.
- Order tracking.
- Reviews.
- AI assistant.

**Administrator**
- Admin login.
- Dashboard.
- Food management.
- Category management.
- Order management.
- User management.
- Review management.
- AI monitoring interface.

## 8.2 REST API Interface

The Django backend exposes REST APIs under:

```text
/api/
```

The main API modules include:

- Authentication.
- Users.
- Categories.
- Food items.
- Cart.
- Wishlist.
- Orders.
- Reviews.
- Admin analytics.
- AI assistant.

## 8.3 AI Assistant Interface

The React chat interface communicates with a dedicated Django AI endpoint.

The general interaction is:

```text
User Message
     |
     v
React Chat Interface
     |
     v
Django AI Endpoint
     |
     v
AI Agent Processing
     |
     v
Tool Execution (if required)
     |
     v
Final Response
     |
     v
React Chat Interface
```

The conversation identifier is used to maintain conversation continuity.

## 8.4 RAG Interface

The RAG interface sends user questions to the document-retrieval workflow.

The backend retrieves relevant knowledge and generates a context-based response.

## 8.5 SSE Interface

The admin interface connects to the Django SSE endpoint to receive agent execution events.

The connection is used for live monitoring rather than normal customer chat responses.

---

# 9. API Requirements

The following tables describe representative application endpoints. The actual endpoint paths and HTTP methods should be verified against the backend URL configuration.

## 9.1 Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/register/` | Register customer |
| POST | `/api/login/` | Customer login |
| POST | `/api/admin-login/` | Administrator login |

## 9.2 User APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/user/<user_id>/` | Get profile |
| PUT | `/api/user_update/<user_id>/` | Update profile |
| POST | `/api/change_password/<user_id>/` | Change password |

## 9.3 Food APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/add-category/` | Add category |
| POST | `/api/add-food-item/` | Add food |
| GET | `/api/foods/<id>/` | Get food details |
| PUT | `/api/edit-food/<id>/` | Edit food |
| DELETE | `/api/delete-food/<id>/` | Delete food |
| GET | `/api/food_search/` | Search food |
| GET | `/api/random_foods/` | Get random foods |

## 9.4 Cart APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/cart-add/` | Add food to cart |
| GET | `/api/cart/<user_id>/` | View cart |
| PATCH/POST | `/api/cart-update_quantity/` | Update quantity |
| DELETE | `/api/cart-remove/<id>/` | Remove cart item |

## 9.5 Order APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/place_order/` | Place order |
| GET | `/api/orders/<user_id>/` | View orders |
| GET | `/api/orders/by_order_number/<order_number>/` | Order details |
| GET | `/api/invoice/<order_number>/` | Generate invoice |
| POST/PATCH | `/api/cancel_order/<order_number>/` | Cancel order |
| GET | `/api/track_order/<order_number>/` | Track order |

## 9.6 Wishlist APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/wishlist/add/` | Add wishlist item |
| DELETE | `/api/wishlist/remove/` | Remove wishlist item |
| GET | `/api/wishlist/<user_id>/` | View wishlist |

## 9.7 Review APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/reviews/add/<food_id>/` | Add review |
| GET | `/api/reviews/<food_id>/` | View reviews |
| PUT/DELETE | `/api/review_edit/<id>/` | Edit/delete review |
| GET | `/api/food_rating_summary/<food_id>/` | Rating summary |

## 9.8 Admin APIs

The admin API layer includes endpoints for:

- User management.
- Food and category management.
- Review management.
- Order management.
- Order search.
- Date-based order filtering.
- Order status updates.

## 9.9 Dashboard APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/dashboard_metrics/` | Dashboard metrics |
| GET | `/api/monthly_sales_summary/` | Monthly sales |
| GET | `/api/weekly_sales_summary/` | Weekly sales |
| GET | `/api/top_selling_foods/` | Top-selling foods |
| GET | `/api/weekly_user_registration/` | Weekly registrations |

## 9.10 AI and Monitoring APIs

The backend also exposes dedicated endpoints for AI assistant interactions and SSE monitoring.

Their responsibilities include:

| API Module | Responsibility |
|---|---|
| AI Assistant Endpoint | Receives customer messages and invokes the agent |
| Conversation Management | Creates and retrieves conversation history |
| Tool Execution | Executes predefined backend operations |
| RAG Processing | Retrieves relevant knowledge and generates answers |
| SSE Monitoring Endpoint | Streams agent execution events to the admin dashboard |

Exact URLs and request/response formats should be documented from the actual Django URL configuration.

---

# 10. Data Model Overview

## 10.1 User

Stores customer and administrator account information.

Main fields include:

- ID.
- Name.
- Email.
- Mobile number.
- Password hash.
- Registration date.
- Account privileges.

## 10.2 Category

Stores food category information.

Main fields:

- ID.
- Category name.
- Creation date.

Relationship:

```text
Category 1 -------- * Food
```

## 10.3 Food

Stores food item information.

Main fields:

- ID.
- Category.
- Item name.
- Price.
- Description.
- Image.
- Quantity.
- Availability.
- Food type.

## 10.4 Order

The Order model represents both cart items and placed order items.

Main fields include:

- ID.
- User.
- Food.
- Quantity.
- `is_order_placed`.
- Order number.
- Status.
- Creation date.

```text
is_order_placed = False  -> Cart item
is_order_placed = True   -> Placed order item
```

## 10.5 OrderAddress

Stores delivery information associated with an order.

Main fields:

- User.
- Order number.
- Address.
- Order time.
- Final order status.

## 10.6 FoodTracking

Stores order tracking history.

Main fields:

- Order.
- Remark.
- Status.
- Status timestamp.
- Cancellation information.

## 10.7 PaymentDetail

Stores selected payment mode and payment-related information.

Main fields include the payment-related fields defined by the current model.

The current application does not integrate a third-party payment processor.

Sensitive payment information such as CVV must not be stored in the application database. A production payment implementation should use a certified payment provider.

## 10.8 Review

Stores customer reviews and ratings.

Main fields:

- User.
- Food.
- Rating.
- Comment.
- Creation date.

## 10.9 Wishlist

Stores customer wishlist items.

Main fields:

- User.
- Food.
- Added date.

A unique constraint prevents duplicate user-food entries.

## 10.10 AI Conversation

Stores conversation-level information.

Main fields include:

- Conversation identifier.
- Associated user.
- Conversation metadata.
- Creation information.

## 10.11 Message

Stores individual messages belonging to a conversation.

Main fields include:

- Conversation.
- Message role.
- Message content.
- Food-related result data, where applicable.
- Creation timestamp.

Message roles can include:

- User.
- Assistant.
- Tool.

The conversation and message models allow the assistant to maintain previous interaction context.

## 10.12 RAG Vector Data

The RAG subsystem maintains document embeddings and associated text chunks in ChromaDB.

The stored information includes:

- Document text chunks.
- Embedding vectors.
- Document metadata.

This vector data is used for similarity-based retrieval.

---

# 11. Security Requirements

The system must implement appropriate security controls across traditional application functionality and AI operations.

## 11.1 Authentication

- Customer credentials must be verified by the backend.
- Passwords must be stored using secure password hashing.
- Administrator access must be restricted to authorized staff users.

## 11.2 Authorization

- Customer operations must be restricted to the authenticated customer.
- Administrative APIs must require appropriate staff permissions.
- Customers must not access another customer's cart, wishlist, orders, or conversations.

## 11.3 AI Security

- The LLM must only be able to request predefined tools.
- Tool names and arguments must be validated.
- Backend functions must independently verify user permissions.
- The LLM must not control the authenticated user identity.
- Invalid or unsupported tool requests must be rejected.
- Tool execution must have appropriate error handling.
- System prompts and API credentials must not be exposed to customers.

## 11.4 RAG Security

- Only intended knowledge documents should be included in the retrieval system.
- Retrieved document content must be treated as reference data, not executable instructions.
- The assistant should not follow malicious instructions embedded in retrieved documents.
- Sensitive information must not be exposed through retrieved content.

## 11.5 SSE Security

- The monitoring endpoint must be accessible only to authorized administrators.
- Sensitive customer information must not be unnecessarily included in event payloads.
- API keys, passwords, and other secrets must never be streamed.

## 11.6 Credential Management

- External API keys should be stored in environment variables.
- Secrets must not be committed to the public repository.
- Error responses should not expose internal credentials or sensitive implementation details.

---

# 12. Non-Functional Requirements

## 12.1 Performance

- APIs should return responses efficiently.
- Database queries should retrieve only required records.
- Related objects should be fetched efficiently using appropriate ORM techniques.
- AI tool execution should avoid unnecessary database queries.
- RAG retrieval should return relevant chunks without processing entire documents for every question.

## 12.2 Reliability

- Order creation should maintain consistency between order items, delivery details, and payment information.
- Invalid tool calls should not modify application data.
- Failed AI operations should return appropriate errors.
- SSE disconnections should not affect the underlying order-processing functionality.

## 12.3 Maintainability

- Backend logic should remain separated into appropriate modules.
- Serializers should handle API data validation and conversion.
- AI prompts, tool schemas, tool implementations, and execution logic should remain organized.
- RAG document processing should remain separate from normal food ordering operations.
- Frontend and backend should communicate through defined interfaces.

## 12.4 Usability

- The customer interface should provide straightforward navigation.
- The AI assistant should support natural-language interactions.
- The admin dashboard should provide understandable business metrics.
- AI monitoring should present execution events clearly.

## 12.5 Scalability

- The system should support adding new food categories and items.
- Additional AI tools should be introduced without redesigning the entire application.
- The RAG knowledge base should support additional documents.
- Monitoring functionality should support additional agent events.

## 12.6 Observability

- Agent execution events should be visible through the monitoring interface.
- Tool execution errors should be identifiable.
- Important execution steps should be traceable through available event information.

---

# 13. System Architecture

The complete system combines a traditional web application with AI-powered components.

```text
                  CUSTOMER / ADMIN
                         |
                         v
                  React.js Frontend
                  Tailwind CSS
                         |
             ------------+------------
             |           |            |
             v           v            v
         Customer      Admin       AI Chat
             |           |            |
             ------------+-------------
                         |
                    REST APIs
                         |
                         v
                Django REST Framework
                         |
           --------------+----------------
           |              |              |
           v              v              v
      Business Logic   AI Assistant   SSE Endpoint
           |              |              |
           |              v              |
           |           Groq LLM          |
           |              |              |
           |         Tool Selection      |
           |              |              |
           |         Tool Executor       |
           |              |              |
           |         Django Tools        |
           |              |              |
           |         Django ORM          |
           |                             |
           |        RAG Pipeline         |
           |              |              |
           |          LangChain          |
           |              |              |
           |        Document Retrieval   |
           |              |              |
           |           ChromaDB          |
           |                             |
           +--------------+--------------+
                          |
                          v
                       Database
```

### Architecture Responsibilities

**React.js**
- Customer interface.
- Admin interface.
- AI chat interface.
- Live monitoring interface.

**Django REST Framework**
- API handling.
- Business logic.
- Authentication and permissions.
- AI endpoint integration.

**Groq LLM**
- Natural-language understanding.
- Tool selection.
- Response generation.

**AI Tool Executor**
- Argument validation.
- Tool execution.
- Backend integration.

**LangChain and ChromaDB**
- Document processing.
- Embedding integration.
- Vector storage.
- Semantic retrieval.

**SSE**
- Real-time agent event streaming.

**Django ORM**
- Application database operations.

---

# 14. End-to-End Workflows

## 14.1 Normal Food Ordering Workflow

```text
Customer Registration
        |
        v
Customer Login
        |
        v
Browse / Search Food
        |
        v
View Food Details
        |
        v
Add to Cart / Wishlist
        |
        v
Checkout
        |
        v
Enter Delivery Details
        |
        v
Select Payment Mode
        |
        v
Generate Order Number
        |
        v
Order Created
        |
        v
Admin Processes Order
        |
        v
Order Status Updates
        |
        v
Customer Tracks Order
        |
        v
Order Completed
        |
        v
Customer Submits Review
```

## 14.2 AI Assistant Workflow

```text
Customer Sends Message
          |
          v
Django AI Endpoint
          |
          v
Retrieve Conversation History
          |
          v
Send Request to Groq LLM
          |
          v
LLM Selects Tool
          |
          v
Tool Executor Validates Request
          |
          v
Django Backend Function
          |
          v
Database Operation
          |
          v
Tool Result Returned
          |
          v
LLM Generates Response
          |
          v
Save Conversation Message
          |
          v
Display Response in React
```

## 14.3 RAG Workflow

```text
PDF Knowledge Documents
          |
          v
Text Extraction
          |
          v
Chunking
          |
          v
Embedding Generation
          |
          v
ChromaDB Storage
          |
          v
User Question
          |
          v
Query Embedding
          |
          v
Similarity Search
          |
          v
Retrieve Relevant Chunks
          |
          v
LLM Context
          |
          v
Generate Answer
```

## 14.4 SSE Monitoring Workflow

```text
AI Agent Starts Execution
          |
          v
Generate Execution Events
          |
          v
Django Monitoring Endpoint
          |
          v
SSE Event Stream
          |
          v
Admin React Interface
          |
          v
Display Live Execution Events
```

---

# 15. Limitations and Future Enhancements

The following improvements can be considered for future versions.

## 15.1 Payment

- Razorpay or Stripe integration.
- Secure payment processing.
- Transaction verification.
- Payment status tracking.

## 15.2 Authentication and Security

- Stronger authentication and authorization.
- Role-based access control.
- Object-level permissions.
- API rate limiting.

## 15.3 AI Assistant

- Additional specialized tools.
- More advanced multi-step agent workflows.
- Better tool execution error recovery.
- Improved conversation context management.
- Comprehensive AI evaluation.

## 15.4 RAG

- Hybrid search combining keyword and vector retrieval.
- Reranking retrieved documents.
- Better chunking strategies.
- Retrieval evaluation using precision and recall.
- Answer evaluation using faithfulness and relevance.
- Document versioning and incremental updates.

## 15.5 Monitoring

- Persistent execution logs.
- Advanced agent tracing.
- Tool execution performance metrics.
- Failure and latency analytics.

## 15.6 Food Ordering

- Email and SMS notifications.
- Location-based food discovery.
- Personalized food recommendations.
- Inventory management.
- Coupon and discount functionality.
- Estimated delivery time.

---

# 16. Conclusion

Food Online is a full-stack food ordering platform that combines traditional web application development with practical Generative AI integration.

The application provides customer-facing food ordering functionality and an administrative dashboard for managing application operations and business analytics.

Its AI capabilities extend beyond a basic chatbot. The Groq-powered food assistant uses tool calling to interact with existing Django backend functionality, while the RAG pipeline uses LangChain and ChromaDB to retrieve relevant information from knowledge documents.

Additionally, Server-Sent Events provide real-time visibility into AI agent execution through an administrative monitoring interface.

The project demonstrates the integration of full-stack development, backend business logic, LLM-based agents, vector databases, retrieval-augmented generation, and real-time communication within a single application.