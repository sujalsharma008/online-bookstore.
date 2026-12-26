const express = require('express');
const {
  addBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
} = require('../controllers/bookController');
const authenticateToken = require('../middlewares/authenticateToken');
const authorizeRole = require('../middlewares/authorizeRole');

const router = express.Router();

router.get('/', authenticateToken, getAllBooks);
router.get('/:id', authenticateToken, getBookById);

router.post('/', authenticateToken, authorizeRole('admin'), addBook);
router.put('/:id', authenticateToken, authorizeRole('admin'), updateBook);
router.delete('/:id', authenticateToken, authorizeRole('admin'), deleteBook);

module.exports = router;
