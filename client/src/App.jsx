import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import StudentList from './pages/StudentList';
import StudentDetails from './pages/StudentDetails';
import AddStudent from './pages/AddStudent';
import EditStudent from './pages/EditStudent';
import NotFound from './pages/NotFound';
import { ToastProvider } from './components/Toast';

function App() {
  return (
    <ToastProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/students" element={<StudentList />} />
              <Route path="/add-student" element={<AddStudent />} />
              <Route path="/students/:id" element={<StudentDetails />} />
              <Route path="/students/:id/edit" element={<EditStudent />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <footer className="py-6 text-center text-xs text-slate-500 border-t border-slate-900/60 mt-12 bg-slate-950/40">
            &copy; {new Date().getFullYear()} EduPulse Inc. All rights reserved. MERN Student Management System.
          </footer>
        </div>
      </Router>
    </ToastProvider>
  );
}

export default App;
