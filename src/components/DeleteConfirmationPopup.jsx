import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
} from '@mui/material';
import {
  Warning as WarningIcon,
} from '@mui/icons-material';

const DeleteConfirmationPopup = ({ open, book, onClose, onConfirm, loading }) => {
  const handleConfirm = () => {
    if (book) {
      onConfirm(book._id || book.id);
    }
  };

  // Don't render if no book is selected
  if (!book) {
    return null;
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        elevation: 5,
      }}
    >
      <DialogTitle
        sx={{
          bgcolor: 'error.main',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <WarningIcon sx={{ mr: 1 }} />
        Confirm Delete
      </DialogTitle>

      <DialogContent dividers sx={{ py: 3 }}>
        <Box sx={{ textAlign: 'center' }}>
          <WarningIcon
            sx={{ fontSize: 60, color: 'error.main', mb: 2 }}
          />
          <Typography variant="h6" gutterBottom>
            Are you sure you want to delete this book?
          </Typography>
          {book && (
            <Box
              sx={{
                mt: 2,
                p: 2,
                bgcolor: 'grey.100',
                borderRadius: 1,
              }}
            >
              <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                {book.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                by {book.author}
              </Typography>
              <Typography variant="caption" color="text.secondary" display="block">
                Genre: {book.genre} | Price: ₹{book.price} | Stock: {book.stock}
              </Typography>
            </Box>
          )}
          <Typography
            variant="body2"
            color="error"
            sx={{ mt: 2, fontStyle: 'italic' }}
          >
            This action cannot be undone.
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button
          onClick={onClose}
          color="inherit"
          variant="outlined"
          disabled={loading}
        >
          Cancel
        </Button>
        <Button
          onClick={handleConfirm}
          color="error"
          variant="contained"
          disabled={loading}
          autoFocus
        >
          {loading ? 'Deleting...' : 'Delete'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteConfirmationPopup;
