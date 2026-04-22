import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, LogOut } from 'lucide-react';
import { logout, getCurrentUser } from '../../services/authService';
import Button from '../ui/Button';

const Navbar = () => {
  const user = getCurrentUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-primary-600 hover:text-primary-700 transition">
          < GraduationCap className="h-8 w-8" />
          <span className="text-xl font-bold tracking-tight text-slate-900">EduManage</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Link to="/dashboard" className="text-sm font-medium text-slate-600 hover:text-slate-900">
            Dashboard
          </Link>
          
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-slate-600 font-medium">Hi, {user.name}</span>
              <button 
                onClick={handleLogout}
                className="text-slate-500 hover:text-red-600 transition-colors p-1"
                title="Logout"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-slate-900">
                Login
              </Link>
              <Link to="/signup">
                <Button variant="primary" size="sm">Sign Up</Button>
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
