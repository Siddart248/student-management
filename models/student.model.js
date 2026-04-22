const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  age: {
    type: Number,
    required: [true, 'Age is required'],
    min: [0, 'Age must be a positive number']
  },
  course: {
    type: String,
    required: [true, 'Course is required'],
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Transform the returned JSON to map _id to id and remove __v
studentSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString();
    delete returnedObject._id;
    delete returnedObject.__v;
  }
});

const Student = mongoose.model('Student', studentSchema);

module.exports = Student;