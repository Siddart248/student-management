// Simulated backend delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock Data
let mockStudents = [
  { id: '1', name: 'John Doe', age: 20, course: 'Computer Science' },
  { id: '2', name: 'Jane Smith', age: 22, course: 'Mathematics' },
  { id: '3', name: 'Alice Johnson', age: 19, course: 'Physics' },
];

export const getStudents = async () => {
  await delay(800); // Simulate network delay
  return [...mockStudents];
};

export const getStudentById = async (id) => {
  await delay(600);
  const student = mockStudents.find(s => s.id === id);
  if (!student) throw new Error('Student not found');
  return student;
};

export const createStudent = async (studentData) => {
  await delay(1000);
  const newStudent = {
    id: Date.now().toString(),
    ...studentData
  };
  mockStudents.push(newStudent);
  return newStudent;
};

export const updateStudent = async (id, studentData) => {
  await delay(1000);
  const index = mockStudents.findIndex(s => s.id === id);
  if (index === -1) throw new Error('Student not found');
  
  mockStudents[index] = { ...mockStudents[index], ...studentData };
  return mockStudents[index];
};

export const deleteStudent = async (id) => {
  await delay(800);
  const initialLength = mockStudents.length;
  mockStudents = mockStudents.filter(s => s.id !== id);
  
  if (mockStudents.length === initialLength) {
    throw new Error('Student not found');
  }
  return true;
};
