import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Typography,
  Box,
  Chip,
  CircularProgress,
  Alert,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  MenuBook as BookIcon,
} from '@mui/icons-material';

const BookList = ({ books, loading, error, onEdit, onDelete }) => {
  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '300px',
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mb: 3 }}>
        {error}
      </Alert>
    );
  }

  if (!books || books.length === 0) {
    return (
      <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
        <BookIcon sx={{ fontSize: 60, color: 'text.secondary', mb: 2 }} />
        <Typography variant="h6" color="text.secondary">
          No books found. Add your first book to get started!
        </Typography>
      </Paper>
    );
  }

  return (
    <Paper elevation={3} sx={{ mb: 3 }}>
      <Box sx={{ p: 2, borderBottom: '1px solid #e0e0e0' }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
          <BookIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
          Book Collection ({books.length})
        </Typography>
      </Box>

      <TableContainer>
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow sx={{ bgcolor: 'primary.light' }}>
              <TableCell sx={{ fontWeight: 'bold', color: 'white' }}>
                Title
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: 'white' }}>
                Author
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: 'white' }}>
                Genre
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: 'white' }}>
                Price (₹)
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: 'white' }}>
                Stock
              </TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: 'white' }}>
                Year
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: 'bold', color: 'white' }}
              >
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {books.map((book) => (
              <TableRow
                key={book._id || book.id}
                sx={{
                  '&:hover': { bgcolor: 'action.hover' },
                  '&:last-child td, &:last-child th': { border: 0 },
                }}
              >
                <TableCell>
                  <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                    {book.title}
                  </Typography>
                </TableCell>
                <TableCell>{book.author}</TableCell>
                <TableCell>
                  {book.genre ? (
                    <Chip
                      label={book.genre}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                  ) : (
                    'N/A'
                  )}
                </TableCell>
                <TableCell>
                  <Typography variant="body1" sx={{ fontWeight: 'bold', color: 'success.main' }}>
                    ₹{book.price?.toFixed(2) || '0.00'}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={`${book.stock || 0} units`}
                    size="small"
                    color={book.stock > 5 ? 'success' : book.stock > 0 ? 'warning' : 'error'}
                  />
                </TableCell>
                <TableCell>{book.publishedYear || 'N/A'}</TableCell>
                <TableCell align="center">
                  <IconButton
                    color="primary"
                    onClick={() => onEdit(book)}
                    title="Edit book"
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton
                    color="error"
                    onClick={() => onDelete(book)}
                    title="Delete book"
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default BookList;
