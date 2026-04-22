import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Search } from 'lucide-react';
import { getStudents, deleteStudent } from '../services/studentService';
import StudentCard from '../features/students/StudentCard';
import Button from '../components/ui/Button';
import { io } from 'socket.io-client';

const Dashboard = () => {
  // Concept: useState - Holding local states for UI to react to
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deletingIds, setDeletingIds] = useState(new Set());
  const [searchQuery, setSearchQuery] = useState('');

  // Concept: useEffect - Lifecycle hook simulating component mount data fetching
  useEffect(() => {
    // Connect to WebSocket server
    const socket = io(import.meta.env.VITE_API_BASE_URL.replace('/api', ''), {
      transports: ['websocket']
    });

    const fetchStudents = async () => {
      try {
        setIsLoading(true);
        const data = await getStudents();
        setStudents(data);
      } catch (err) {
        setError('Failed to fetch students. Please ensure backend is running.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStudents();

    // Socket Event Listeners
    socket.on('student:created', (newStudent) => {
      setStudents(prev => [newStudent, ...prev]);
    });

    socket.on('student:updated', (updatedStudent) => {
      setStudents(prev => prev.map(s => s.id === updatedStudent.id ? updatedStudent : s));
    });

    socket.on('student:deleted', (deletedId) => {
      setStudents(prev => prev.filter(s => s.id !== deletedId));
    });

    return () => {
      socket.disconnect();
    };
  }, []); // Empty dependency array ensures this only fires once on load

  const handleDelete = async (id) => {
    // Save original state for backup
    const originalStudents = [...students];
    
    try {
      // Optimistic UI update: remove immediately
      setStudents(prev => prev.filter(s => s.id !== id));
      setDeletingIds(prev => new Set(prev).add(id));
      
      // Fire-and-forget delete call (wait for actual result to handle failure)
      await deleteStudent(id);
    } catch (err) {
      // Rollback on failure
      setStudents(originalStudents);
      alert("Failed to delete student: " + err.message);
    } finally {
      // Clean up loader
      setDeletingIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }
  };

  // Simple, mostly visual search implementation
  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        <p className="mt-4 text-slate-500 font-medium">Loading students...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
        <div className="text-red-500 mb-2">
          <svg className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p className="text-slate-800 font-medium">{error}</p>
        <Button className="mt-4" onClick={() => window.location.reload()}>Retry</Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Student Directory</h1>
          <p className="text-sm text-slate-500 mt-1">Manage your student records</p>
        </div>
        
        <div className="w-full sm:w-auto flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search students..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-64 pl-9 pr-4 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <Link to="/add" className="w-full sm:w-auto">
            <Button className="w-full flex justify-center items-center gap-2">
              <PlusCircle className="h-4 w-4" /> Add New
            </Button>
          </Link>
        </div>
      </div>

      {students.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
          <div className="mx-auto h-24 w-24 bg-slate-50 rounded-full flex items-center justify-center mb-4">
            <Users className="h-10 w-10 text-slate-400" />
          </div>
          <h3 className="text-lg font-medium text-slate-900">No students found</h3>
          <p className="mt-1 text-slate-500 text-sm mb-6">Get started by creating a new student record.</p>
          <Link to="/add">
            <Button>Add Student</Button>
          </Link>
        </div>
      ) : filteredStudents.length === 0 ? (
         <div className="text-center py-12">
           <p className="text-slate-500">No students match your search query.</p>
         </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStudents.map(student => (
            <StudentCard 
              key={student.id} 
              student={student} 
              onDelete={handleDelete}
              isDeleting={deletingIds.has(student.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
