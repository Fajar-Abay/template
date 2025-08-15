# 🚀 Express TypeScript MVC Template

A production-ready Express.js template with TypeScript, Prisma ORM, JWT authentication, and CORS support — structured in an MVC (Model-View-Controller) pattern.

## 📦 Features

- **TypeScript** for type safety
- **Express.js** for HTTP server
- **MVC Architecture** for clean code separation
- **Prisma ORM** for database access
- **JWT Authentication** for secure user sessions
- **CORS** enabled by default
- **Environment Variables** using dotenv
- **Error Handling Middleware**
- Ready-to-use `auth` module (register & login)

## 📂 Project Structure

```
.
├── prisma/
│   ├── schema.prisma
├── src/
│   ├── config/          # Environment & database config
│   ├── controllers/     # Request handlers
│   ├── middlewares/     # Custom middlewares
│   ├── models/          # (Optional) For non-Prisma models
│   ├── routes/          # Route definitions
│   ├── services/        # Business logic
│   ├── utils/           # Helper functions
│   ├── app.ts           # Express app configuration
│   └── server.ts        # Server entry point
├── .env                 # Environment variables
├── .gitignore           # Ignored files for Git
├── package.json
├── tsconfig.json
└── README.md
```

## 🛠 Installation

1. **Clone the repository**
```bash
git clone <repo_url>
cd express-ts-mvc
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
Create a `.env` file in the root directory:
```env
PORT=3000
JWT_SECRET=your_secret_key
DATABASE_URL=postgresql://user:password@localhost:5432/dbname
```

4. **Setup Prisma**
```bash
npx prisma generate
npx prisma migrate dev --name init
```

5. **Run in development mode**
```bash
npm run dev
```

6. **Build and run in production**
```bash
npm run build
npm start
```

## 📌 Scripts

| Command                | Description                       |
|------------------------|-----------------------------------|
| `npm run dev`          | Run in development mode           |
| `npm run build`        | Compile TypeScript to JavaScript  |
| `npm start`            | Run compiled production build     |
| `npm run prisma:generate` | Generate Prisma client        |
| `npm run prisma:migrate`  | Run database migrations       |

## 🔒 Authentication

- **Register**: `POST /api/auth/register`
- **Login**: `POST /api/auth/login`

**Example Request (Register):**
```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

**Example Response (Login):**
```json
{
  "token": "your.jwt.token"
}
```

## 📄 License

MIT License.
