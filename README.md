# Assignment 2 — CRUD Operations with Express

A standalone Express + Node.js backend that performs full CRUD operations on **Books** (stored as `items` in the API) using MongoDB and Mongoose.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [MongoDB](https://www.mongodb.com/try/download/community) running locally, or a [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) connection string

## Setup

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd <project-folder>
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   Copy the example env file and edit it with your MongoDB URI:

   ```bash
   copy .env.example .env
   ```

   On macOS/Linux:

   ```bash
   cp .env.example .env
   ```

   Example `.env`:

   ```
   PORT=5001
   MONGODB_URI=mongodb://127.0.0.1:27017/books-crud
   ```

   For MongoDB Atlas, use your cluster connection string instead.

4. **Start the server**

   ```bash
   npm start
   ```

   For development with auto-restart:

   ```bash
   npm run dev
   ```

   The API runs at `http://localhost:5001`. If you see `Cannot GET /`, another app is using that port — change `PORT` in `.env` and restart.

## API Routes

| Method | Route           | Description        | Status codes   |
|--------|-----------------|--------------------|----------------|
| GET    | `/items`        | Fetch all records  | 200, 500       |
| GET    | `/items/:id`    | Fetch one by ID    | 200, 404, 500  |
| POST   | `/items`        | Create a record    | 201, 500       |
| PUT    | `/items/:id`    | Update a record    | 200, 404, 500  |
| DELETE | `/items/:id`    | Delete a record    | 200, 404, 500  |

## Testing with Postman / Thunder Client

**Base URL:** `http://localhost:5001`

### 1. POST — Create a book

- **URL:** `POST http://localhost:5001/items`
- **Body (JSON):**

  ```json
  {
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "genre": "Fiction",
    "price": 12.99,
    "inStock": true
  }
  ```

- **Expected:** `201 Created` with the new book object (includes `_id`).

### 2. GET — Fetch all books

- **URL:** `GET http://localhost:5001/items`
- **Expected:** `200 OK` with an array of books.

### 3. GET — Fetch one book by ID

- **URL:** `GET http://localhost:5001/items/<paste-id-from-post-response>`
- **Expected:** `200 OK` with a single book, or `404` if the ID does not exist.

### 4. PUT — Update a book

- **URL:** `PUT http://localhost:5001/items/<id>`
- **Body (JSON):**

  ```json
  {
    "price": 9.99,
    "inStock": false
  }
  ```

- **Expected:** `200 OK` with the updated book.

### 5. DELETE — Delete a book

- **URL:** `DELETE http://localhost:5001/items/<id>`
- **Expected:** `200 OK` with a success message and the deleted book.

Take screenshots of each successful response for your assignment submission.

## Project structure

```
├── models/
│   └── Item.js       # Mongoose schema (Books)
├── routes/
│   └── items.js      # CRUD route handlers
├── server.js         # App entry point & MongoDB connection
├── .env.example      # Environment variable template
├── package.json
└── README.md
```

## License

ISC
