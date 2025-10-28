import { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Snackbar,
  Alert,
  AppBar,
  Toolbar,
} from '@mui/material';
import { MenuBook as BookIcon } from '@mui/icons-material';
import AddBookForm from './components/AddBookForm';
import BookList from './components/BookList';
import EditBookModal from './components/EditBookModal';
import DeleteConfirmationPopup from './components/DeleteConfirmationPopup';
import {
  getAllBooks,
  addBook,
  updateBook,
  deleteBook,
} from './services/bookService';
import './App.css';

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedBook, setSelectedBook] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeletePopupOpen, setIsDeletePopupOpen] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success',
  });

  // Fetch all books on component mount
  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getAllBooks();
      setBooks(data);
    } catch (err) {
      setError('Failed to fetch books. Make sure your backend is running.');
      showSnackbar('Failed to fetch books', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAddBook = async (bookData) => {
    try {
      const newBook = await addBook(bookData);
      setBooks((prev) => [...prev, newBook]);
      showSnackbar('Book added successfully!', 'success');
    } catch (err) {
      showSnackbar('Failed to add book', 'error');
      throw err;
    }
  };

  const handleEditClick = (book) => {
    setSelectedBook(book);
    setIsEditModalOpen(true);
  };

  const handleUpdateBook = async (id, bookData) => {
    try {
      const updatedBook = await updateBook(id, bookData);
      setBooks((prev) =>
        prev.map((book) => (book._id === id || book.id === id ? updatedBook : book))
      );
      showSnackbar('Book updated successfully!', 'success');
      setIsEditModalOpen(false);
    } catch (err) {
      showSnackbar('Failed to update book', 'error');
      throw err;
    }
  };

  const handleDeleteClick = (book) => {
    setSelectedBook(book);
    setIsDeletePopupOpen(true);
  };

  const handleDeleteConfirm = async (id) => {
    setDeleteLoading(true);
    try {
      await deleteBook(id);
      setBooks((prev) => prev.filter((book) => book._id !== id && book.id !== id));
      showSnackbar('Book deleted successfully!', 'success');
      setIsDeletePopupOpen(false);
    } catch (err) {
      showSnackbar('Failed to delete book', 'error');
    } finally {
      setDeleteLoading(false);
    }
  };

  const showSnackbar = (message, severity) => {
    setSnackbar({
      open: true,
      message,
      severity,
    });
  };

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5' }}>
      {/* App Bar */}
      <AppBar position="static" elevation={2}>
        <Toolbar>
          <BookIcon sx={{ mr: 2, fontSize: 32 }} />
          <Typography variant="h5" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            Book Management System
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Typography
          variant="h4"
          gutterBottom
          sx={{ mb: 3, fontWeight: 'bold', textAlign: 'center' }}
        >
          Manage Your Book Collection
        </Typography>

        {/* Add Book Form */}
        <AddBookForm onBookAdded={handleAddBook} />

        {/* Book List */}
        <BookList
          books={books}
          loading={loading}
          error={error}
          onEdit={handleEditClick}
          onDelete={handleDeleteClick}
        />

        {/* Edit Book Modal */}
        <EditBookModal
          open={isEditModalOpen}
          book={selectedBook}
          onClose={() => setIsEditModalOpen(false)}
          onUpdate={handleUpdateBook}
        />

        {/* Delete Confirmation Popup */}
        <DeleteConfirmationPopup
          open={isDeletePopupOpen}
          book={selectedBook}
          onClose={() => setIsDeletePopupOpen(false)}
          onConfirm={handleDeleteConfirm}
          loading={deleteLoading}
        />

        {/* Snackbar for notifications */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert
            onClose={handleCloseSnackbar}
            severity={snackbar.severity}
            variant="filled"
            elevation={6}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
}

export default App;
