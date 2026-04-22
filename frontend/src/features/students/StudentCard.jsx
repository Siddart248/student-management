import React from 'react';
import { Link } from 'react-router-dom';
import { Edit2, Trash2, User, BookOpen } from 'lucide-react';
import Button from '../../components/ui/Button';

const StudentCard = ({ student, onDelete, isDeleting }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-10 w-10 overflow-hidden bg-primary-100 text-primary-600 rounded-full font-bold text-lg border border-primary-200">
            {student.imageUrl ? (
              <img src={student.imageUrl} alt={student.name} className="h-full w-full object-cover" />
            ) : (
              <div className="h-full w-full flex items-center justify-center">
                {student.name.charAt(0)}
              </div>
            )}
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 truncate">{student.name}</h3>
            <p className="text-sm text-slate-500">Student ID: {student.id}</p>
          </div>
        </div>
        
        <div className="space-y-2 mb-6">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <User className="h-4 w-4" />
            <span>{student.age} years old</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <BookOpen className="h-4 w-4" />
            <span>Course: {student.course}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
          <Link to={`/edit/${student.id}`} className="flex-1">
            <Button variant="secondary" size="sm" className="w-full flex justify-center gap-1">
              <Edit2 className="h-4 w-4" /> Edit
            </Button>
          </Link>
          <Button 
            variant="danger" 
            size="sm" 
            className="flex-1 flex justify-center gap-1"
            onClick={() => onDelete(student.id)}
            disabled={isDeleting}
          >
            <Trash2 className="h-4 w-4" /> {isDeleting ? 'Deleting...' : 'Delete'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default StudentCard;
