# Book Inventory Management System - Backend API

A RESTful API built with Node.js, Express, and MongoDB for managing a book inventory system.

## 📋 Features

- ✅ Complete CRUD operations for books
- ✅ MongoDB Atlas integration
- ✅ Input validation and error handling
- ✅ CORS enabled for frontend integration
- ✅ Advanced filtering and search
- ✅ Inventory statistics endpoint
- ✅ RESTful API design

## 🛠️ Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB Atlas** - Cloud database
- **Mongoose** - MongoDB ODM
- **dotenv** - Environment variable management
- **cors** - Cross-origin resource sharing

## 📊 Database Schema

### Book Model
```javascript
{
  title: String (required),
  author: String (required),
  genre: String (required),
  price: Number (required),
  stock: Number (default: 0),
  publishedYear: Number,
  createdAt: Date (default: Date.now),
  updatedAt: Date (auto-generated)
}
```

## 🚀 Installation

### 1. Navigate to backend directory
```bash
cd backend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account or log in
3. Create a new cluster (if you don't have one)
4. Click "Connect" → "Connect your application"
5. Copy the connection string

### 4. Configure environment variables

Create a `.env` file in the backend directory:

```env
MONGODB_URI=mongodb+srv://your_username:your_password@cluster0.mongodb.net/book_inventory?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

**Replace:**
- `your_username` with your MongoDB Atlas username
- `your_password` with your MongoDB Atlas password
- `cluster0.mongodb.net` with your cluster URL

### 5. Start the server

Development mode (with auto-restart):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will start on `http://localhost:5000`

## 📡 API Endpoints

### Base URL: `http://localhost:5000/api/books`

### 1. Get All Books
```
GET /api/books
```

**Query Parameters (optional):**
- `genre` - Filter by genre (case-insensitive)
- `author` - Filter by author (case-insensitive)
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `inStock` - Show only in-stock books (true/false)

**Example:**
```
GET /api/books?genre=fiction&inStock=true
```

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "65abc123...",
      "title": "The Great Gatsby",
      "author": "F. Scott Fitzgerald",
      "genre": "Fiction",
      "price": 299,
      "stock": 15,
      "publishedYear": 1925,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### 2. Get Single Book
```
GET /api/books/:id
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "65abc123...",
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "genre": "Fiction",
    "price": 299,
    "stock": 15,
    "publishedYear": 1925
  }
}
```

### 3. Add New Book
```
POST /api/books
```

**Request Body:**
```json
{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "genre": "Fiction",
  "price": 299,
  "stock": 15,
  "publishedYear": 1925
}
```

**Response:**
```json
{
  "success": true,
  "message": "Book added successfully",
  "data": {
    "_id": "65abc123...",
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "genre": "Fiction",
    "price": 299,
    "stock": 15,
    "publishedYear": 1925,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### 4. Update Book
```
PUT /api/books/:id
```

**Request Body:** (send only fields to update)
```json
{
  "stock": 20,
  "price": 349
}
```

**Response:**
```json
{
  "success": true,
  "message": "Book updated successfully",
  "data": {
    "_id": "65abc123...",
    "title": "The Great Gatsby",
    "stock": 20,
    "price": 349
  }
}
```

### 5. Delete Book
```
DELETE /api/books/:id
```

**Response:**
```json
{
  "success": true,
  "message": "Book deleted successfully",
  "data": {
    "id": "65abc123..."
  }
}
```

### 6. Get Inventory Statistics
```
GET /api/books/stats/summary
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalBooks": 150,
    "totalInventoryValue": 45000,
    "totalGenres": 12,
    "lowStockBooks": 5,
    "outOfStockBooks": 3
  }
}
```

## 🧪 Testing the API

### Using cURL:

**Get all books:**
```bash
curl http://localhost:5000/api/books
```

**Add a book:**
```bash
curl -X POST http://localhost:5000/api/books \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Test Book\",\"author\":\"Test Author\",\"genre\":\"Fiction\",\"price\":299,\"stock\":10}"
```

### Using Postman:
1. Import the endpoints
2. Set base URL to `http://localhost:5000`
3. Test each endpoint

### Using Thunder Client (VS Code):
1. Install Thunder Client extension
2. Create new requests for each endpoint
3. Test the API

## 📂 Project Structure

```
backend/
├── config/
│   └── database.js          # MongoDB connection
├── models/
│   └── Book.js             # Book schema/model
├── routes/
│   └── bookRoutes.js       # API routes
├── .env                    # Environment variables (create this)
├── .env.example            # Example environment file
├── .gitignore              # Git ignore rules
├── package.json            # Dependencies
├── server.js               # Main server file
└── README.md               # This file
```

## 🔒 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://...` |
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment mode | `development` |

## ✅ Features Implemented

- ✅ POST /api/books - Add new book
- ✅ GET /api/books - Get all books
- ✅ GET /api/books/:id - Get single book
- ✅ PUT /api/books/:id - Update book
- ✅ DELETE /api/books/:id - Delete book
- ✅ Query filtering (genre, author, price range)
- ✅ Stock filtering
- ✅ Statistics endpoint
- ✅ Error handling
- ✅ Input validation
- ✅ CORS configuration
- ✅ Request logging

## 🐛 Troubleshooting

### Cannot connect to MongoDB
- Check your internet connection
- Verify MongoDB Atlas credentials in `.env`
- Ensure your IP is whitelisted in MongoDB Atlas
- Check if connection string is correct

### Port already in use
- Change PORT in `.env` file
- Or kill the process using port 5000

### Dependencies not installing
- Delete `node_modules` folder
- Delete `package-lock.json`
- Run `npm install` again

## 📝 Notes

- Database name: `book_inventory`
- All prices should be in numbers (e.g., 299 for ₹299)
- Stock defaults to 0 if not provided
- Timestamps are automatically managed by MongoDB

## 👨‍💻 Author

**GEO K J (224055)**

## 📄 License

MIT
