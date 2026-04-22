import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { createStudent, getStudentById, updateStudent } from '../services/studentService';
import StudentForm from '../features/students/StudentForm';

const FormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);
  
  const [initialData, setInitialData] = useState(null);
  const [isLoading, setIsLoading] = useState(isEditing);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // Load existing data if edit mode
  useEffect(() => {
    if (isEditing) {
      const fetchStudent = async () => {
        try {
          const studentInfo = await getStudentById(id);
          setInitialData(studentInfo);
        } catch (err) {
          setError('Could not load student information.');
        } finally {
          setIsLoading(false);
        }
      };
      
      fetchStudent();
    }
  }, [id, isEditing]);

  const handleSubmit = async (formData) => {
    setIsSubmitting(true);
    setError(null);
    
    try {
      if (isEditing) {
        await updateStudent(id, formData);
      } else {
        await createStudent(formData);
      }
      // Navigate back to dashboard on success
      navigate('/dashboard');
    } catch (err) {
      setError(`Failed to ${isEditing ? 'update' : 'create'} student.`);
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <p className="mt-4 text-slate-500 text-sm">Loading student data...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      <Link to="/dashboard" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Dashboard
      </Link>
      
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">
          {isEditing ? 'Edit Student' : 'Add New Student'}
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          {isEditing ? 'Update the information below.' : 'Fill in the details to create a new student record.'}
        </p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 text-red-700 text-sm rounded-md border border-red-200">
          {error}
        </div>
      )}

      <StudentForm 
        initialData={initialData} 
        onSubmit={handleSubmit} 
        isSubmitting={isSubmitting} 
      />
    </div>
  );
};

export default FormPage;
