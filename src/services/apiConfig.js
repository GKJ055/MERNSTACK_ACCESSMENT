// API Configuration for Backend Integration
// Update this file if your backend URL or structure is different

export const API_CONFIG = {
  BASE_URL: 'http://localhost:5000',
  ENDPOINTS: {
    BOOKS: '/api/books',
  },
  TIMEOUT: 10000, // 10 seconds
};

// Expected Book Object Structure
export const BOOK_SCHEMA = {
  _id: 'string (MongoDB ObjectId) or id',
  title: 'string (required)',
  author: 'string (required)',
  isbn: 'string (required)',
  publishedYear: 'number (optional)',
  genre: 'string (optional)',
  description: 'string (optional)',
  createdAt: 'Date (auto-generated)',
  updatedAt: 'Date (auto-generated)',
};

// Example Book Object
export const EXAMPLE_BOOK = {
  _id: '507f1f77bcf86cd799439011',
  title: 'The Great Gatsby',
  author: 'F. Scott Fitzgerald',
  isbn: '978-0743273565',
  publishedYear: 1925,
  genre: 'Classic Fiction',
  description: 'A novel set in the Jazz Age that tells the story of Jay Gatsby.',
  createdAt: '2024-01-01T00:00:00.000Z',
  updatedAt: '2024-01-01T00:00:00.000Z',
};

// API Response Formats
export const API_RESPONSES = {
  // GET /api/books - Returns array of books
  GET_ALL: [EXAMPLE_BOOK],
  
  // GET /api/books/:id - Returns single book
  GET_ONE: EXAMPLE_BOOK,
  
  // POST /api/books - Returns created book
  CREATE: EXAMPLE_BOOK,
  
  // PUT /api/books/:id - Returns updated book
  UPDATE: EXAMPLE_BOOK,
  
  // DELETE /api/books/:id - Returns success message
  DELETE: { message: 'Book deleted successfully' },
};
