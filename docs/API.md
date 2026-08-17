# FinFam API Documentation

## Base URL
- Next.js Integrated API: `/api/`
- Express Standalone Backend: `http://localhost:5000/api/`

---

## 1. Authentication
### Register User & Family Member
- **POST** `/auth/register`
- **Body:**
  ```json
  {
    "name": "Rajesh Sharma",
    "email": "rajesh.sharma@finfam.ai",
    "password": "Password123!",
    "role": "ADMIN"
  }
  ```
- **Response:** `201 Created` with JWT access token.

### Login with Credentials & PIN
- **POST** `/auth/login`
- **Body:**
  ```json
  {
    "email": "rajesh.sharma@finfam.ai",
    "password": "Password123!"
  }
  ```

---

## 2. Family Vault Management
### Get Family Details & Members
- **GET** `/family`

### Create / Update Family Vault
- **POST** `/family/create`
- **Body:**
  ```json
  {
    "name": "The Sharma Family",
    "totalBudget": 160000,
    "currency": "INR"
  }
  ```

### Invite Family Member via QR / Email
- **POST** `/family/invite`
- **Body:**
  ```json
  {
    "email": "ananya.sharma@finfam.ai",
    "role": "CHILD"
  }
  ```

---

## 3. Expense Ledger
### List Family Expenses
- **GET** `/expenses`
- **Query Params:** `category`, `memberId`, `search`

### Log New Expense
- **POST** `/expenses`
- **Body:**
  ```json
  {
    "title": "Nature's Basket Organic Groceries",
    "amount": 4850,
    "category": "FOOD",
    "userId": "usr_priya",
    "paymentMethod": "UPI",
    "isSplit": true,
    "notes": "Weekly pantry & vegetables"
  }
  ```

---

## 4. AI Financial Assistant
### Consult FinBot AI
- **POST** `/ai/chat`
- **Body:**
  ```json
  {
    "prompt": "Can we save ₹20,000 in 3 months?",
    "apiKey": "optional_openai_key"
  }
  ```
- **Response:**
  Structured response with coaching roadmap, savings forecast widgets, and actions.
