# PocketTrack – Full Stack Expense Tracker

A responsive personal expense tracker built with React, Vite, Node.js, Express, MongoDB and Firebase Authentication.

## Features

- Firebase email/password sign-up and login
- Protected dashboard routes
- Firebase ID-token verification in the Express API
- Add income and expense transactions
- View recent transactions
- Delete transactions
- Summary cards for balance, income and expenses
- Each user's transactions are isolated by their Firebase UID
- Responsive layout for desktop, tablet and mobile
- MongoDB persistence using Mongoose

## Project structure

```text
expense-tracker/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/images/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
└── README.md
```

## Requirements

- Node.js 18 or later
- npm
- A Firebase project
- A MongoDB database (local MongoDB or MongoDB Atlas)

## 1. Configure Firebase Authentication

1. Open the [Firebase Console](https://console.firebase.google.com/).
2. Create a Firebase project.
3. Open **Authentication → Get started → Sign-in method**.
4. Enable **Email/Password**.
5. Open **Project settings → General → Your apps** and register a Web app.
6. Copy the Firebase web configuration values.

Create `client/.env` by copying `client/.env.example` and fill in the values:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_API_URL=http://localhost:5000/api
```

The Firebase web configuration is intended for client initialization. Protect your application with Firebase Authentication, appropriate Firebase security rules for any Firebase services you use, and API-side token verification.

## 2. Configure Firebase Admin SDK (backend)

1. In Firebase Console, open **Project settings → Service accounts**.
2. Select **Generate new private key** and download the JSON file.
3. Keep this private key secret. Never commit it or put it in the React client.
4. Create `server/.env` by copying `server/.env.example`.
5. Set `FIREBASE_SERVICE_ACCOUNT` to the complete service-account JSON on one line. Keep the JSON quotes and escape newlines in `private_key` as `\\n`.

Example format:

```env
FIREBASE_SERVICE_ACCOUNT={"type":"service_account","project_id":"...","private_key":"-----BEGIN PRIVATE KEY-----\\n...\\n-----END PRIVATE KEY-----\\n","client_email":"...","token_uri":"https://oauth2.googleapis.com/token"}
```

Use the complete downloaded service-account JSON, not the shortened example above.

## 3. Configure MongoDB

Create a database in MongoDB Atlas or run MongoDB locally. In `server/.env`, add your own connection string:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database-name>?retryWrites=true&w=majority
PORT=5000
CLIENT_URL=http://localhost:5173
```

Replace the placeholders with your real values. In Atlas, allow your development IP in Network Access. Do not commit `.env` files or expose database credentials.

## 4. Install dependencies

Open two terminals.

Terminal 1:

```bash
cd expense-tracker/server
npm install
```

Terminal 2:

```bash
cd expense-tracker/client
npm install
```

## 5. Run the project

Start the backend:

```bash
cd expense-tracker/server
npm run dev
```

Start the frontend in another terminal:

```bash
cd expense-tracker/client
npm run dev
```

Open the Vite URL shown in the terminal, normally `http://localhost:5173`.

## API endpoints

All transaction endpoints require this header:

```http
Authorization: Bearer <Firebase_ID_Token>
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | API health check |
| POST | `/api/auth/sync` | Sync verified Firebase profile to MongoDB |
| GET | `/api/transactions` | Get signed-in user's transactions |
| POST | `/api/transactions` | Add a transaction |
| DELETE | `/api/transactions/:id` | Delete one of the signed-in user's transactions |

Example transaction body:

```json
{
  "title": "Lunch",
  "amount": 250,
  "type": "expense",
  "category": "Food",
  "date": "2026-11-18"
}
```

## Important implementation notes

- Firebase handles password storage and sign-in. Passwords are never stored in MongoDB.
- The Express middleware verifies the Firebase ID token before allowing access to transaction routes.
- The backend uses the verified Firebase UID from the token, not a user ID supplied by the browser, to scope database queries.
- `auth/sync` is provided to save a basic user profile in MongoDB if you want that record. The current UI does not need to call it for transaction functionality.
- The project uses INR formatting in the dashboard. Change `currency: "INR"` in `SummaryCards.jsx` and `TransactionItem.jsx` if needed.
- Never commit `.env` or Firebase service-account credentials to GitHub.

## Troubleshooting

- **Firebase config error:** Confirm every `VITE_FIREBASE_*` value exists in `client/.env`, then restart Vite.
- **Firebase login not enabled:** Enable Email/Password in Firebase Authentication.
- **401 from API:** Confirm the frontend is signed in, `VITE_API_URL` is correct, and the backend service-account JSON belongs to the same Firebase project.
- **MongoDB connection error:** Check the connection string, database user/password, IP allowlist, and network connection.
- **CORS error:** Set `CLIENT_URL` to the exact frontend origin and restart the backend.
- **Environment changes not applied:** Stop and restart the relevant development server after editing `.env`.

## Build

```bash
cd client
npm run build
```

The production frontend build is generated in `client/dist`.
