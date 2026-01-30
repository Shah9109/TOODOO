const Todo = require('../models/Todo');

// @desc    Get todos
// @route   GET /api/todos
// @access  Private
const getTodos = async (req, res) => {
  const pageSize = 10;
  const page = Number(req.query.pageNumber) || 1;

  const keyword = req.query.keyword
    ? {
        title: {
          $regex: req.query.keyword,
          $options: 'i',
        },
      }
    : {};

  const count = await Todo.countDocuments({ ...keyword, user: req.user._id });
  const todos = await Todo.find({ ...keyword, user: req.user._id })
    .limit(pageSize)
    .skip(pageSize * (page - 1))
    .sort({ createdAt: -1 });

  res.json({ todos, page, pages: Math.ceil(count / pageSize) });
};

// @desc    Get todo by ID
// @route   GET /api/todos/:id
// @access  Private
const getTodoById = async (req, res) => {
  const todo = await Todo.findById(req.params.id);

  if (todo && todo.user.toString() === req.user._id.toString()) {
    res.json(todo);
  } else {
    res.status(404);
    throw new Error('Todo not found');
  }
};

// @desc    Create a todo
// @route   POST /api/todos
// @access  Private
const createTodo = async (req, res) => {
  const { title, description, priority, dueDate, tags } = req.body;

  if (!title) {
    res.status(400);
    throw new Error('Please add a title');
  }

  const todo = new Todo({
    user: req.user._id,
    title,
    description,
    priority,
    dueDate,
    tags,
  });

  const createdTodo = await todo.save();
  res.status(201).json(createdTodo);
};

// @desc    Update a todo
// @route   PUT /api/todos/:id
// @access  Private
const updateTodo = async (req, res) => {
  const { title, description, status, priority, dueDate, tags } = req.body;

  const todo = await Todo.findById(req.params.id);

  if (todo && todo.user.toString() === req.user._id.toString()) {
    todo.title = title || todo.title;
    todo.description = description || todo.description;
    todo.status = status || todo.status;
    todo.priority = priority || todo.priority;
    todo.dueDate = dueDate || todo.dueDate;
    todo.tags = tags || todo.tags;

    const updatedTodo = await todo.save();
    res.json(updatedTodo);
  } else {
    res.status(404);
    throw new Error('Todo not found');
  }
};

// @desc    Delete a todo
// @route   DELETE /api/todos/:id
// @access  Private
const deleteTodo = async (req, res) => {
  const todo = await Todo.findById(req.params.id);

  if (todo && todo.user.toString() === req.user._id.toString()) {
    await todo.deleteOne();
    res.json({ message: 'Todo removed' });
  } else {
    res.status(404);
    throw new Error('Todo not found');
  }
};

// @desc    Get todo stats
// @route   GET /api/todos/stats
// @access  Private
const getTodoStats = async (req, res) => {
  const totalTodos = await Todo.countDocuments({ user: req.user._id });
  const completedTodos = await Todo.countDocuments({
    user: req.user._id,
    status: 'completed',
  });
  const pendingTodos = totalTodos - completedTodos;

  // Recent activity (last 5 todos)
  const recentActivity = await Todo.find({ user: req.user._id })
    .sort({ updatedAt: -1 })
    .limit(5);

  res.json({
    totalTodos,
    completedTodos,
    pendingTodos,
    recentActivity,
  });
};

module.exports = {
  getTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
  getTodoStats,
};
