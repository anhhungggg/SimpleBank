# SimpleBank

A transaction simulation apps with a Spring Boot REST API backend and an Angular SPA frontend.

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Spring Boot 4.1.0, Java 17, Hibernate 7, H2 (in-memory) |
| Frontend | Angular 17, NgRx, Chart.js (ng2-charts) |

---

## Running Locally

### Prerequisites

- Java 17
- Maven
- Node.js 18+ and npm (only needed for frontend dev server; the Maven build downloads Node automatically)

### Backend

```bash
# From terminal with project root as working directory
mvn spring-boot:run
```

The API starts at **http://localhost:8888**.

### Frontend (dev server)

On a different terminal:

```bash
cd frontend
npm install       # first time only
npm start         # starts ng serve on port 4200, proxies /api → localhost:8888
```

Navigate to **http://localhost:4200/user-demo/{userId}**.  
A `userId` is printed to the backend console on startup, or can be copied from the H2 console (see below).

---

## H2 Console

Available while the backend is running:

| Field | Value |
|---|---|
| URL | http://localhost:8888/h2-console |
| JDBC URL | `jdbc:h2:mem:simplebankdb` |
| Username | `sa` |
| Password | *(leave empty)* |

> The database is recreated on every startup. _Demo data (2 users, 5 accounts and transactions) is seeded automatically by `DataInitializer`._

---

## REST API

All error responses follow `{ "error": "...", "status": 4xx }`.

### Users

| Method | Path | Description |
|---|---|---|
| `POST` | `/api/users` | Create a user |
| `GET` | `/api/users/{userId}` | Get user by ID |
| `GET` | `/api/users/{userId}/accounts` | List all accounts for a user |

**Create user — request body**
```json
{ "name": "Alice" }
```

### Accounts

| Method | Path | Description |
|---|---|---|
| `POST` | `/api/accounts` | Open a new account |
| `GET` | `/api/accounts/{accountId}` | Get account details |
| `GET` | `/api/accounts/{accountId}/balance` | Get current balance |
| `POST` | `/api/accounts/{accountId}/deposit` | Deposit funds |
| `POST` | `/api/accounts/{accountId}/withdraw` | Withdraw funds |
| `GET` | `/api/accounts/{accountId}/transactions` | Paginated transaction history |

**Open account — request body**
```json
{ "userId": "<uuid>", "currency": "EUR" }
```
Supported currencies: `EUR`, `USD`, `SEK`, `GBP`, `VND`

**Deposit / Withdraw — request body**
```json
{ "amount": 500.00, "currency": "EUR", "description": "Initial deposit" }
```

**Transactions query params**
```
?page=0&size=20
```

### Currency Exchange

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/exchange/rates` | List all fixed exchange rates |
| `POST` | `/api/exchange` | Transfer between two accounts with currency conversion |

**Exchange — request body**
```json
{
  "sourceAccountId": "<uuid>",
  "targetAccountId": "<uuid>",
  "amount": 100.00
}
```

### Transactions

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/transactions/{id}` | Get a single transaction |
| `GET` | `/api/transactions/{id}/export` | Download transaction as PDF (`application/pdf`) |

---

## Frontend Routes

| Route | Description |
|---|---|
| `/user-demo/:userId` | Account cards for a user |
| `/accounts/:accountId` | Balance history chart + paginated transaction list |
| `/transactions/:transactionId` | Transaction detail + PDF export |
