<img width="1896" height="865" alt="RegisteredUser" src="https://github.com/user-attachments/assets/03699c8e-5c44-442c-914a-56ed7f6ca4c7" /><img width="1920" height="1957" alt="ChangePasswordPage" src="https://github.com/user-attachments/assets/71e334be-49ad-4043-8d67-b5e43d656b3c" /><img width="1920" height="1652" alt="UserLoginPage" src="https://github.com/user-attachments/assets/f62b011e-c341-407e-a9ed-69d726f8564b" /><img width="1920" height="2556" alt="FoodDetailPage" src="https://github.com/user-attachments/assets/99cf5604-609e-4c5b-b4cc-f94b1034596f" /># 🍔 Food Online – AI-Powered Food Ordering Platform

A full-stack food ordering application enhanced with **Generative AI, tool-calling agents, and Retrieval-Augmented Generation (RAG)**.

**Food Online** is built using React.js, Django REST Framework, and Python. It combines a complete food ordering platform with an AI-powered food assistant that understands natural-language queries, searches food items, and interacts with application features through backend tools.

The project also includes a RAG pipeline for retrieving information from knowledge documents and an SSE-based monitoring system that allows administrators to observe AI agent execution events in real time.

Rather than building an isolated chatbot, the goal was to integrate AI capabilities into an actual application, allowing the assistant to interact with existing business logic and application data.

---

## 🚀 Project Highlights

| Feature | Description |
|---|---|
| Full-Stack Application | React.js frontend with Django REST Framework backend |
| AI Food Assistant | Groq-powered LLM with tool-calling capabilities |
| Agentic Workflow | Executes backend tools based on user intent |
| RAG Pipeline | Retrieves relevant information from PDF knowledge documents |
| Vector Database | ChromaDB for storing and searching embeddings |
| LangChain | Used in the RAG pipeline for document processing and retrieval |
| Real-Time Monitoring | Server-Sent Events (SSE) for live agent execution monitoring |
| Authentication | User and admin authentication with protected application features |
| Admin Analytics | Sales summaries, order statistics, and food performance insights |

---

## 📸 Project Preview

### 1. Customer Application


**Home Page and Food Menu**
<img width="1920" height="3546" alt="HomePage" src="https://github.com/user-attachments/assets/dd3fc34d-1ae4-4266-902b-c0cef60c03d9" />
<img width="1920" height="2758" alt="MenuSearchPage" src="https://github.com/user-attachments/assets/efcc327b-5764-4f4e-a03e-e9877dfafca8" />

** AI Assistant Feature and Admin Ai-Assistant Monitoring**
<img width="1920" height="1366" alt="ai-assistant" src="https://github.com/user-attachments/assets/88bf5d63-369d-4d17-927a-bd55ec5ecfa0" />
<img width="1920" height="1366" alt="Ai-assistantPage" src="https://github.com/user-attachments/assets/06d92ae6-ed26-4a59-8721-a77ec029170b" />
<img width="1920" height="1028" alt="admin-agent-logs" src="https://github.com/user-attachments/assets/d7194153-4abd-4def-99f9-068ddc24d39d" />
<img width="1920" height="1247" alt="admin-agent-logs-conv" src="https://github.com/user-attachments/assets/59dda9d4-e504-4492-8708-99c4ffed4a70" />

**Food Details**
<img width="1920" height="2556" alt="FoodDetailPage" src="https://github.com/user-attachments/assets/4bc9f441-7be5-4a8d-b9e3-c9918588b5ad" />

**Cart, Wishlist and Checkout **

<img width="1920" height="1662" alt="CartPage" src="https://github.com/user-attachments/assets/1d93f78b-494b-440e-909f-fa61c290f442" />
<img width="1920" height="2482" alt="WishlistPage" src="https://github.com/user-attachments/assets/8b7d3b0c-e564-4f2c-bdd6-b7bc74176466" />



**Order Functionality**
<img width="1920" height="1988" alt="OrderDetailPage" src="https://github.com/user-attachments/assets/94a48b5c-47c6-4219-8fc4-fa8b9ee3b1bb" />
<img width="1920" height="2155" alt="InvoicePage" src="https://github.com/user-attachments/assets/ff451352-7b5f-4575-94e2-54108cb0a223" />

<img width="1920" height="1597" alt="OrderTrackingPage" src="https://github.com/user-attachments/assets/a2f274d0-96ea-469a-9ebb-66c3a783b010" />


### 2. Authentication
<img width="1920" height="1777" alt="UserRegisterationPage" src="https://github.com/user-attachments/assets/bb15db33-d117-4f9e-b883-4de329748cb4" />
<img width="1920" height="1652" alt="UserLoginPage" src="https://github.com/user-attachments/assets/48dca45c-6072-4ddc-b783-9511cf2e43c3" />
<img width="1920" height="1827" alt="UserProfilePage" src="https://github.com/user-attachments/assets/edf63783-491f-45af-93a5-8a24512e3f7c" />
<img width="1920" height="1957" alt="ChangePasswordPage" src="https://github.com/user-attachments/assets/551243a4-dd9b-423a-a833-aff34d9981dd" />


### 3. Admin Dashboard

<img width="1920" height="1446" alt="AdminLoginPage" src="https://github.com/user-attachments/assets/636c3c35-b70a-4abc-9fe3-ac325f6daf8c" />
<img width="1920" height="3177" alt="AdminDashboardPage" src="https://github.com/user-attachments/assets/e372700f-7056-4601-b117-d1c9aab1be2e" />
<img width="1896" height="855" alt="AddCategoryPage" src="https://github.com/user-attachments/assets/1941e097-3a83-4b06-ae4b-f473b27582b7" />
<img width="1920" height="1420" alt="AddFoodItemPage" src="https://github.com/user-attachments/assets/c4bb81bb-9f24-413a-992d-c594776566b7" />
<img width="1896" height="865" alt="RegisteredUser" src="https://github.com/user-attachments/assets/0741b53b-8000-41ab-948a-07c65355115e" />

## 🤖 AI Food Assistant

The AI Food Assistant allows customers to interact with the food ordering application using natural language instead of manually navigating through different pages.

It uses a Groq-hosted Large Language Model (LLM) with a tool-calling architecture to understand user requests and decide which backend functionality needs to be executed.

### Example interaction

**User:**

"Find spicy vegetarian food under ₹300."

**Assistant workflow:**

1. Understands the user's natural-language request.
2. Identifies the need to search for food.
3. Generates a structured tool call with relevant filters.
4. The backend validates the tool arguments.
5. The tool executor invokes the corresponding Django function.
6. Django ORM retrieves matching food items from the database.
7. The result is returned to the LLM.
8. The LLM generates a user-friendly response.

The assistant can also interact with application features such as:

- Food search and filtering.
- Cheapest and most expensive food searches.
- Food details and reviews.
- Cart operations.
- Wishlist operations.
- Order-related operations.

The available operations depend on the authenticated user's permissions and the tools exposed to the agent.

### AI Agent Architecture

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
              Tool Selection
                     |
                     v
              Tool Executor
                     |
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

## 🧠 AI Assistant — Technical Implementation

### 1. Tool-Calling Agent

I implemented an AI agent that connects natural-language requests with existing Django backend functionality.

The agent is divided into the following components:

| Component | Responsibility |
|---|---|
| `agents.py` | Controls the agent workflow, conversation history and tool-calling loop. |
| `prompts.py` | Defines the assistant's role, instructions and behavioural constraints. |
| `tool_schemas.py` | Describes available tools and their accepted arguments to the LLM. |
| `tools.py` | Contains Python functions that perform application operations. |
| `tool_executor.py` | Validates tool requests and routes them to the appropriate functions. |


**Important design decision:** The LLM does not directly access the database or execute arbitrary ORM queries. It requests predefined tools, while the backend validates arguments, checks permissions, and executes the actual business logic.

This provides better control over application operations and separates AI decision-making from backend execution.

### Conversation Memory

The application maintains conversations using conversation and message records.

- Each conversation has a unique identifier.
- User and assistant messages are stored in the database.
- Previous conversation messages can be used as context for subsequent requests.
- Conversation history helps maintain continuity across interactions.

---

## 📚 Retrieval-Augmented Generation (RAG)

The project also implements a RAG pipeline to answer questions using information from knowledge documents.

An LLM may generate incorrect or unsupported answers when it does not have access to the application's specific information. RAG helps address this by retrieving relevant document content and providing it to the LLM as context.

For example, the assistant can use knowledge documents containing information about:

- Order cancellation policies.
- Refund procedures.
- Delivery guidelines.
- Customer support information.

### RAG Pipeline

```text
             Knowledge Documents
                     |
                     v
                PDF Loading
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

### Technologies Used

| Component | Technology | Purpose |
|---|---|---|
| Document Loading | PyPDF | Extracts text from PDF documents |
| Orchestration | LangChain | Supports document processing and retrieval workflows |
| Chunking | Text splitting | Divides large documents into smaller meaningful chunks |
| Embeddings | Embedding model | Converts text into numerical vectors |
| Vector Database | ChromaDB | Stores document embeddings and associated text |
| Retrieval | Similarity Search | Finds relevant chunks for a user query |
| Generation | LLM | Generates answers using retrieved context |

### Why RAG?

- Provides answers grounded in application knowledge documents.
- Reduces dependence on the LLM's internal knowledge.
- Makes it easier to update the knowledge base without retraining the model.
- Helps provide more relevant answers for domain-specific questions.

---


## 📡 Real-Time AI Agent Monitoring Using SSE

The project includes an admin monitoring mechanism using **Server-Sent Events (SSE)**.

During AI agent execution, multiple operations may happen internally, such as:

- Agent receiving a user request.
- LLM selecting a tool.
- Tool arguments being generated.
- Backend tool execution.
- Tool results being returned.
- Final response generation.

Instead of waiting only for the final response, SSE allows the backend to stream execution events to the admin interface as they occur.

### SSE Workflow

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

---

## 🔗 LangChain-Based Agent Tool Calling
In addition to my initial custom tool-calling implementation, I integrated LangChain to structure the agent workflow and manage interactions between the Groq-hosted LLM and existing Django backend functions.

For this implementation, I used ChatGroq from langchain_groq to connect with the Groq LLM.

#### How I implemented it:
- Tool creation: I created build_food_tools(user) to define the available tools using LangChain's @tool decorator. It exposes food search, cart, wishlist and order operations.

- Authenticated user context: The tools are constructed for an authenticated customer. The user is captured from the trusted backend context rather than exposed as an LLM-generated tool argument.

- Tool binding: I used llm.bind_tools(tools) to make the available tools accessible to the Groq model.

- LLM decision-making: The model receives the system instructions and conversation history. Based on the customer's request, it can either generate a direct response or return structured tool calls.

- Tool execution: I use the tool name and arguments returned by the model to identify and invoke the corresponding LangChain tool. The tool internally calls my existing Python backend functions.

- Tool result handling: The execution result is returned to the conversation using ToolMessage, along with the corresponding tool_call_id. This allows the model to associate each result with its original tool call.

- Final response: The LLM processes the tool results and generates a natural-language response for the customer.

I also implemented a maximum tool-execution limit of five rounds to prevent repeated tool-calling loops.

#### Why I used LangChain:

My initial implementation handled tool definitions, LLM interactions, conversation messages and the execution loop manually.
With LangChain, I could use standardized tool definitions, message classes, tool binding and invocation methods to structure these interactions.
This also makes it easier to extend the agent with additional tools and maintain its workflow.


## 🛒 Core Food Ordering Features

Apart from AI functionality, the application provides a complete food ordering workflow.

### Customer Features

- User registration and login.
- Profile management and password changes.
- Browse food items by category.
- Search and filter foods by price and food type.
- View food details and availability.
- Add, update, and remove cart items.
- Manage wishlist.
- Place orders and select payment mode.
- View order history and order details.
- Cancel eligible orders.
- Track orders using a unique order number.
- Generate invoices.
- Submit, edit, and delete reviews and ratings.

### Admin Features

- Admin authentication.
- Category management.
- Food item management.
- User management.
- Review management.
- Order management.
- Search and date-based order filtering.
- Order status updates.
- Dashboard metrics.
- Weekly and monthly sales summaries.
- Top-selling food analysis.
- Weekly user-registration statistics.
- AI agent execution monitoring.

---

## 🔄 Order Lifecycle

```text
Customer Places Order
         |
         v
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

Orders can also be cancelled when applicable.

Customers can track their order using the generated order number.

---

## 💳 Payment Handling

The application supports:

- Cash on Delivery.
- Online Payment mode.

**Note:** The current project does not integrate a third-party payment gateway such as Razorpay or Stripe. Selecting an online payment mode does not imply that an external payment transaction is processed.

---

## 🏗️ Overall System Architecture

The application consists of a frontend, backend API layer, database, and AI processing components.

```text
                  React.js Frontend
                         |
             -------------------------
             |           |           |
          Customer      Admin     AI Chat UI
             |           |           |
             ------------|------------
                         |
                    REST APIs
                         |
                         v
                 Django REST Framework
                         |
          --------------------------------
          |              |               |
       Business       AI Assistant    Admin SSE
        Logic            Layer        Monitoring
          |              |               |
          |           Groq LLM            |
          |              |               |
          |          Tool Executor        |
          |              |               |
          |          Django Tools        |
          |                              |
          |          RAG Pipeline        |
          |              |               |
          |          LangChain           |
          |              |               |
          |           ChromaDB           |
          |                              |
          --------------|----------------
                         |
                      Django ORM
                         |
                         v
                      Database
```

---

## 🛠️ Technology Stack

### Backend

- Python
- Django
- Django REST Framework
- Django ORM
- REST APIs

### Frontend

- React.js
- Tailwind CSS
- Axios

### Generative AI

- Groq API
- Large Language Models (LLMs)
- Tool Calling / Function Calling
- AI Agent Architecture
- Prompt Engineering
- Conversation History

### RAG and LLM Framework

- LangChain
- ChromaDB
- PyPDF
- Embeddings
- Semantic Similarity Search

### Real-Time Communication

- Server-Sent Events (SSE)

### Database and Authentication

- Django ORM
- Relational Database
- Django password hashing and authentication utilities

---

## 🔐 Authentication and Security

The application uses backend authentication and permission checks to protect customer and administrative operations.

Key considerations include:

- Passwords are stored using Django's password hashing utilities.
- Customer-specific operations use the authenticated user context.
- Admin operations require appropriate staff privileges.
- Backend permissions control access to protected endpoints.
- AI tool execution is validated on the backend.
- User-specific operations are associated with the authenticated user rather than trusting a user ID supplied by the LLM.
- Tool arguments are validated before executing backend operations.

---

## 🗃️ Core Database Models

The main entities are organized around users, food items, orders, and AI conversations.

```text
User
 |
 |-- Order
 |-- Review
 |-- Wishlist
 |-- Cart

Category
 |
 |-- Food
      |
      |-- Review
      |-- Wishlist
      |-- Order

Order
 |
 |-- OrderAddress
 |-- FoodTracking
 |-- PaymentDetail

AI Conversation
 |
 |-- Message
 |-- Conversation
 |-- AgentLog
```

The AI conversation and message models maintain the conversation history, while food ordering models manage the application's core business data.

---

## 📁 Project Structure

Simplified project structure:

```text
project/
|
|-- backend/
|   |
|   |-- foodordering/
|   |   |-- models.py
|   |   |-- serializers.py
|   |   |-- views.py
|   |   |-- urls.py
|   |   |-- ...
|   |
|   |-- ai_assistant/
|   |   |-- agents.py
|   |   |-- prompts.py
|   |   |-- tool_schemas.py
|   |   |-- tools.py
|   |   |-- tool_executor.py
|   |   |-- rag/
|   |   |   |-- ...
|   |   |-- ...
|   |
|   |-- manage.py
|   |-- requirements.txt
|
|-- frontend/
|   |
|   |-- src/
|   |   |-- components/
|   |   |-- pages/
|   |   |-- services/
|   |   |-- ...
|   |
|   |-- package.json
|
|-- README.md
|-- SRS.md
```

*Note: Adjust the folder names to match your actual repository structure.*

---

## ⚙️ Installation and Setup

### Prerequisites

- Python
- Node.js and npm
- Git
- Groq API key for AI assistant functionality

### 1. Clone the Repository

```bash
git clone 'https://github.com/Kajal-Yadav31/'
cd FoodOrderingSystem
```

### 2. Backend Setup

Create a virtual environment:

```bash
python -m venv apienv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure the required environment variables in your local environment.


Run migrations:

```bash
python manage.py migrate
```

Start the Django server:

```bash
python manage.py runserver
```

Backend URL:

```text
http://127.0.0.1:8000/
```

### 3. Frontend Setup

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```
---

## 📚 Documentation

For detailed requirements, database design, functional requirements, API specifications, and system design, refer to:

**[Software Requirements Specification (SRS)](./SRS.md)**

---

## 🔮 Future Enhancements

- Third-party payment gateway integration.
- Email and SMS order notifications.
- Location-based food discovery.
- Personalized food recommendations.
- Advanced RAG evaluation and retrieval optimization.
- Improved agent observability and execution tracing.
- More comprehensive automated testing.
- Inventory management and stock forecasting.

---

## 👩‍💻 Author

**Kajal Yadav**

Full-Stack / Backend Developer

Python | Django | Django REST Framework | React.js | Generative AI | RAG | LangChain

