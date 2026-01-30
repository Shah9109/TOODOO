const express = require('express');
const router = express.Router();
const {
  getTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
  getTodoStats,
} = require('../controllers/todoController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.route('/').get(getTodos).post(createTodo);
router.get('/stats', getTodoStats);
router
  .route('/:id')
  .get(getTodoById)
  .put(updateTodo)
  .delete(deleteTodo);

module.exports = router;
