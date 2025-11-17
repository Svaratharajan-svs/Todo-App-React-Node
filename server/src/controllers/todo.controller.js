const service = require('../services/todo.service');
const { createTodo, updateTodo } = require('../validators/todo.validator');
exports.create = async (req, res, next) => {
  const { error, value } = createTodo.validate(req.body);
  console.log("value",value,error);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const todo = await service.create(value);
    res.status(201).json({ data: todo });
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  const { error, value } = updateTodo.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const updated = await service.updateById(req.params.id, value);
    if (!updated) return res.status(404).json({ error: 'Todo not found' });
    res.json({ data: updated });
  } catch (err) {
    next(err);
  }
};

exports.list = async (req, res, next) => {
  try {
    const todos = await service.findAll();
    res.json({ data: todos });
  } catch (err) {
    next(err);
  }
};

exports.get = async (req, res, next) => {
  try {
    const todo = await service.findById(req.params.id);
    if (!todo) return res.status(404).json({ error: 'Not found' });
    res.json({ data: todo });
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const deleted = await service.removeById(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Not found' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};


exports.toggleStatus = async (req, res, next) => {
try {
    const { id } = req.params;
    const updated = await service.toggleStatus(id);
    if (!updated) return res.status(404).json({ error: 'Todo not found' });
    res.json({ data: updated });
  } catch (err) {
    next(err);
  }
};