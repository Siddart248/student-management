import React from 'react';
import { Link } from 'react-router-dom';
import { Users, LayoutDashboard, ShieldCheck } from 'lucide-react';
import Button from '../components/ui/Button';

const Landing = () => {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8 py-20 bg-gradient-to-b from-primary-50 to-white">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
          Modern <span className="text-primary-600">Student Management</span>
        </h1>
        <p className="max-w-2xl text-lg sm:text-xl text-slate-600 mb-10">
          A powerful, intuitive, and clean boilerplate for managing student records. Currently utilizing mock data for front-end demonstration, built tightly for future API scaling.
        </p>
        <Link to="/dashboard">
          <Button size="lg" className="rounded-full shadow-lg hover:shadow-xl transition-all">
            Get Started <span className="ml-2">→</span>
          </Button>
        </Link>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="p-6 bg-slate-50 rounded-2xl text-center">
              <div className="mx-auto w-12 h-12 bg-primary-100 text-primary-600 flex items-center justify-center rounded-xl mb-4">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">CRUD Operations</h3>
              <p className="text-slate-600">Simulate Create, Read, Update, and Delete functions flawlessly with visual loading states.</p>
            </div>
            
            <div className="p-6 bg-slate-50 rounded-2xl text-center">
              <div className="mx-auto w-12 h-12 bg-primary-100 text-primary-600 flex items-center justify-center rounded-xl mb-4">
                <LayoutDashboard className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Clean Architecture</h3>
              <p className="text-slate-600">Built using React functional components, hooks, and clean file separation.</p>
            </div>

            <div className="p-6 bg-slate-50 rounded-2xl text-center">
              <div className="mx-auto w-12 h-12 bg-primary-100 text-primary-600 flex items-center justify-center rounded-xl mb-4">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">API Ready</h3>
              <p className="text-slate-600">The service layer isolates network logic, meaning swapping to a real backend later requires zero UI changes.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
