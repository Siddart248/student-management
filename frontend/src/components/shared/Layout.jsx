import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-grow w-full">
        {children}
      </main>
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-sm text-slate-500 mt-auto">
        &copy; {new Date().getFullYear()} EduManage Student Information System. Built with React & Vite.
      </footer>
    </div>
  );
};

export default Layout;
