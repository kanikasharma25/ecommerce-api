# E-Commerce API

A well-structured Node.js + Express REST API for an e-commerce application, built following best practices for maintainability, scalability, and security.

## 🏗️ Project Structure

```
ecommerce-api/
├── src/
│   ├── config/          # Environment & database configuration
│   ├── constants/       # Enums and application-wide constants
│   ├── controllers/     # Request handlers (thin layer)
│   ├── middlewares/     # Auth, validation, error handling
│   ├── models/          # Mongoose schemas & models
│   ├── routes/          # API route definitions
│   ├── services/        # Business logic layer
│   ├── utils/           # Logger, email helpers, shared utilities
│   ├── validations/     # Joi validation schemas
│   ├── tests/           # Unit & integration tests
│   ├── app.js           # Express app setup
│   └── server.js        # Server entry point
├── .env                 # Environment variables (DO NOT COMMIT)
├── .env.template        # Template for required env vars
├── .gitignore
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 18.x
- **MongoDB** (local or Atlas)
- **npm** >= 9.x

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd ecommerce-api

# Install dependencies
npm install

# Copy environment template and fill in values
cp .env.template .env
```

### Configuration

Edit the `.env` file with your actual values:

| Variable | Description |
|---|---|
| `NODE_ENV` | Environment (`development`, `production`) |
| `PORT` | Server port (default: `3000`) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key for JWT signing |
| `JWT_EXPIRES_IN` | Token expiry (e.g., `1h`) |
| `EMAIL_USER` | Gmail address for SMTP |
| `EMAIL_PASSWORD` | Gmail app password |
| `EMAIL_FROM` | Sender email address |
| `STRIPE_SECRET_KEY` | Stripe API secret key |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret |
| `CORS_ORIGIN` | Allowed CORS origin |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window (ms) |
| `RATE_LIMIT_MAX` | Max requests per window |

### Running the Application

```bash
# Development (with hot-reload)
npm run dev

# Production
npm start
```

### Running Tests

```bash
npm test
```

## 📡 API Endpoints

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Server health status |

### Users (`/api/v1/users`)

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/register` | ❌ | Register a new user |
| `POST` | `/login` | ❌ | Login & get JWT token |
| `GET` | `/profile` | ✅ | Get current user profile |
| `PUT` | `/profile` | ✅ | Update user profile |
| `POST` | `/reset-password` | ✅ | Reset password |
| `GET` | `/` | 🔐 Admin | List all users |
| `DELETE` | `/:id` | 🔐 Admin | Delete a user |

### Products (`/api/v1/products`)

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/` | ❌ | List all products |
| `GET` | `/:id` | ❌ | Get product details |
| `POST` | `/` | 🔐 Admin | Create a product |
| `PUT` | `/:id` | 🔐 Admin | Update a product |
| `DELETE` | `/:id` | 🔐 Admin | Delete a product |

### Payments (`/api/v1/payments`)

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/customer` | ✅ | Create Stripe customer |
| `POST` | `/pay` | ✅ | Process a payment |
| `POST` | `/subscribe` | ✅ | Create a subscription |

### Webhooks (`/api/v1/webhooks`)

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/stripe` | Stripe Sig | Stripe webhook handler |

## 🔒 Security Features

- **Helmet** — sets HTTP security headers
- **CORS** — configurable allowed origins
- **Rate Limiting** — prevents API abuse (100 req / 15 min default)
- **JWT Authentication** — Bearer token auth
- **Role-Based Authorization** — Admin / User / Guest roles
- **Input Validation** — Joi schemas on all endpoints
- **Request Size Limiting** — 10kb max payload
- **Password Hashing** — bcrypt with salt rounds

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (Mongoose ODM)
- **Authentication:** JWT + bcrypt
- **Validation:** Joi
- **Payments:** Stripe
- **Email:** Nodemailer
- **Logging:** Winston
- **Security:** Helmet, CORS, express-rate-limit

## 📝 License

ISC



##################################################
##################################################
##################################################
##################################################
##################################################
multithreading, file system- fs module, worker thread