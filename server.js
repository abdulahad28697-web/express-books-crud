require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const itemsRouter = require('./routes/items');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    app: 'express-books-crud',
    message: 'Books API — CRUD with Express & MongoDB',
    endpoints: {
      'GET /items': 'Fetch all books',
      'GET /items/:id': 'Fetch one book by ID',
      'POST /items': 'Create a new book',
      'PUT /items/:id': 'Update a book',
      'DELETE /items/:id': 'Delete a book',
    },
  });
});

app.use('/items', itemsRouter);

mongoose
  .connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  });
