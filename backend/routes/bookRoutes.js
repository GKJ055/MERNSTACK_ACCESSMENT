import express from 'express';
import Book from '../models/Book.js';

const router = express.Router();

// @route   POST /api/books
// @desc    Add a new book
// @access  Public
router.post('/', async (req, res) => {
  try {
    const { title, author, genre, price, stock, publishedYear } = req.body;

    // Validation
    if (!title || !author || !genre || price === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, author, genre, and price'
      });
    }

    // Create new book
    const book = new Book({
      title,
      author,
      genre,
      price,
      stock: stock || 0,
      publishedYear
    });

    const savedBook = await book.save();

    res.status(201).json({
      success: true,
      message: 'Book added successfully',
      data: savedBook
    });
  } catch (error) {
    console.error('Error adding book:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding book',
      error: error.message
    });
  }
});

// @route   GET /api/books
// @desc    Get all books
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { genre, author, minPrice, maxPrice, inStock } = req.query;

    // Build query object
    let query = {};

    if (genre) {
      query.genre = new RegExp(genre, 'i'); // Case-insensitive search
    }

    if (author) {
      query.author = new RegExp(author, 'i');
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    if (inStock === 'true') {
      query.stock = { $gt: 0 };
    }

    // Fetch books with optional filters
    const books = await Book.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: books.length,
      data: books
    });
  } catch (error) {
    console.error('Error fetching books:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching books',
      error: error.message
    });
  }
});

// @route   GET /api/books/:id
// @desc    Get a single book by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }

    res.status(200).json({
      success: true,
      data: book
    });
  } catch (error) {
    console.error('Error fetching book:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching book',
      error: error.message
    });
  }
});

// @route   PUT /api/books/:id
// @desc    Update a book's details
// @access  Public
router.put('/:id', async (req, res) => {
  try {
    const { title, author, genre, price, stock, publishedYear } = req.body;

    // Find book by ID
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }

    // Update fields if provided
    if (title !== undefined) book.title = title;
    if (author !== undefined) book.author = author;
    if (genre !== undefined) book.genre = genre;
    if (price !== undefined) book.price = price;
    if (stock !== undefined) book.stock = stock;
    if (publishedYear !== undefined) book.publishedYear = publishedYear;

    const updatedBook = await book.save();

    res.status(200).json({
      success: true,
      message: 'Book updated successfully',
      data: updatedBook
    });
  } catch (error) {
    console.error('Error updating book:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating book',
      error: error.message
    });
  }
});

// @route   DELETE /api/books/:id
// @desc    Delete a book
// @access  Public
router.delete('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }

    await Book.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Book deleted successfully',
      data: { id: req.params.id }
    });
  } catch (error) {
    console.error('Error deleting book:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting book',
      error: error.message
    });
  }
});

// @route   GET /api/books/stats/summary
// @desc    Get inventory statistics
// @access  Public
router.get('/stats/summary', async (req, res) => {
  try {
    const totalBooks = await Book.countDocuments();
    const totalValue = await Book.aggregate([
      { $group: { _id: null, total: { $sum: { $multiply: ['$price', '$stock'] } } } }
    ]);
    const genres = await Book.distinct('genre');
    const lowStock = await Book.countDocuments({ stock: { $lte: 5, $gt: 0 } });
    const outOfStock = await Book.countDocuments({ stock: 0 });

    res.status(200).json({
      success: true,
      data: {
        totalBooks,
        totalInventoryValue: totalValue[0]?.total || 0,
        totalGenres: genres.length,
        lowStockBooks: lowStock,
        outOfStockBooks: outOfStock
      }
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching statistics',
      error: error.message
    });
  }
});

export default router;
