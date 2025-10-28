import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Book from './models/Book.js';

// Load environment variables
dotenv.config();

// Sample books data
const sampleBooks = [
  {
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    genre: 'Fiction',
    price: 299,
    stock: 15,
    publishedYear: 1925
  },
  {
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    genre: 'Fiction',
    price: 350,
    stock: 20,
    publishedYear: 1960
  },
  {
    title: '1984',
    author: 'George Orwell',
    genre: 'Science Fiction',
    price: 275,
    stock: 12,
    publishedYear: 1949
  },
  {
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    genre: 'Romance',
    price: 320,
    stock: 8,
    publishedYear: 1813
  },
  {
    title: 'The Catcher in the Rye',
    author: 'J.D. Salinger',
    genre: 'Fiction',
    price: 295,
    stock: 0,
    publishedYear: 1951
  },
  {
    title: 'Harry Potter and the Sorcerer\'s Stone',
    author: 'J.K. Rowling',
    genre: 'Fantasy',
    price: 450,
    stock: 25,
    publishedYear: 1997
  },
  {
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    genre: 'Fantasy',
    price: 399,
    stock: 18,
    publishedYear: 1937
  },
  {
    title: 'The Da Vinci Code',
    author: 'Dan Brown',
    genre: 'Thriller',
    price: 425,
    stock: 3,
    publishedYear: 2003
  },
  {
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    genre: 'Non-Fiction',
    price: 550,
    stock: 10,
    publishedYear: 2011
  },
  {
    title: 'Atomic Habits',
    author: 'James Clear',
    genre: 'Self-Help',
    price: 499,
    stock: 22,
    publishedYear: 2018
  }
];

// Connect to MongoDB and seed data
const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      dbName: 'book_inventory',
    });
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Book.deleteMany({});
    console.log('🗑️  Cleared existing books');

    // Insert sample data
    const result = await Book.insertMany(sampleBooks);
    console.log(`✅ Successfully inserted ${result.length} books`);

    // Display inserted books
    console.log('\n📚 Sample Books Added:');
    result.forEach((book, index) => {
      console.log(`${index + 1}. ${book.title} by ${book.author} - ₹${book.price} (Stock: ${book.stock})`);
    });

    console.log('\n✅ Database seeding completed!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seeder
seedDatabase();
