const Todo = require('../models/todo.model');

module.exports = {
  create: (data) => new Todo(data).save(),
  findAll: () => Todo.find().sort({ createdAt: -1 }),
  findById: (id) => Todo.findById(id),
  updateById: (id, data) => Todo.findByIdAndUpdate(id, data, { new: true }),
  removeById: (id) => Todo.findByIdAndDelete(id),
  toggleStatus: async (id) => {
    const todo = await Todo.findById(id);
    if (!todo) {
      return null;
    }
    todo.done = !todo.done;
    await todo.save();
    return todo;
  },
};
