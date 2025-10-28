import axios from 'axios';

// Update this URL to match your backend API
const API_URL = 'http://localhost:5000/api/books';

// Get all books
export const getAllBooks = async () => {
  try {
    const response = await axios.get(API_URL);
    // Backend returns { success, count, data }
    return response.data.data || response.data;
  } catch (error) {
    console.error('Error fetching books:', error);
    throw error;
  }
};

// Get a single book by ID
export const getBookById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data.data || response.data;
  } catch (error) {
    console.error('Error fetching book:', error);
    throw error;
  }
};

// Add a new book
export const addBook = async (bookData) => {
  try {
    const response = await axios.post(API_URL, bookData);
    return response.data.data || response.data;
  } catch (error) {
    console.error('Error adding book:', error);
    throw error;
  }
};

// Update a book
export const updateBook = async (id, bookData) => {
  try {
    const response = await axios.put(`${API_URL}/${id}`, bookData);
    return response.data.data || response.data;
  } catch (error) {
    console.error('Error updating book:', error);
    throw error;
  }
};

// Delete a book
export const deleteBook = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting book:', error);
    throw error;
  }
};
