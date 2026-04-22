const Student = require('../models/student.model');

// CREATE
exports.createStudent = async (data) => {
  const student = await Student.create(data);
  return student;
};

// GET ALL (with pagination + search)
exports.getAllStudents = async (query) => {
  const dbQuery = {};

  if (query.name) {
    dbQuery.name = { $regex: query.name, $options: 'i' };
  }

  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || 5;
  const skip = (page - 1) * limit;

  const total = await Student.countDocuments(dbQuery);
  const data = await Student.find(dbQuery)
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });

  return {
    total,
    page,
    limit,
    data
  };
};

// GET BY ID
exports.getStudentById = async (id) => {
  return await Student.findById(id);
};

// UPDATE
exports.updateStudent = async (id, data) => {
  // new: true returns the updated document, runValidators ensures schema validations run
  const student = await Student.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true
  });
  return student;
};

// DELETE
exports.deleteStudent = async (id) => {
  const student = await Student.findByIdAndDelete(id);
  return !!student;
};