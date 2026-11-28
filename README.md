# Campus Lost and Found Portal

A responsive, database-driven web application that helps students report lost and found belongings, search for items, submit claims, and track item recovery.

## Features

- Student registration and login
- Secure authentication using JWT
- Report lost and found items
- Browse all reported items
- Search items by name, description, and location
- Filter by category and item type
- Sort item listings
- Submit claims for found items
- Approve or reject claims
- Student dashboard
- Admin dashboard and statistics
- MongoDB database integration

## Technologies Used

**Frontend**
- HTML
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

**Authentication and Security**
- JSON Web Token (JWT)
- bcryptjs
- dotenv

## Project Structure

```text
CampusLostFound/
├── config/
├── middleware/
├── models/
├── routes/
├── public/
│   ├── css/
│   ├── js/
│   └── images/
├── .env
├── .gitignore
├── package.json
├── seed.js
└── server.js
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/kowshik08646/CampusLostFound.git
cd CampusLostFound
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the example values with your own credentials.

### 4. Seed sample data

```bash
node seed.js
```

### 5. Start the server

```bash
node server.js
```

### 6. Open the application

Visit:

http://localhost:5000

## Sample Login

Demo administrator account:

- Email: demo@campus.com
- Password: Demo123456

Change the demo password before using this account in a public or production environment.

## API Routes

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/items` | Get all items |
| POST | `/api/items` | Report an item |
| GET | `/api/items/:id` | Get item details |
| POST | `/api/auth/register` | Register |
| POST | `/api/auth/login` | Login |
| POST | `/api/claims` | Submit a claim |
| GET | `/api/claims/my` | View submitted claims |
| GET | `/api/claims/received` | View received claims |
| GET | `/api/admin/stats` | View admin statistics |

## Database

The application uses MongoDB to store user accounts, item reports, and claims.

## Author

Campus Lost and Found Portal — Academic Full-Stack Web Development Project.