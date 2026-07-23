import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2, Calendar, Mail, Phone, BookOpen, Clock, User } from 'lucide-react';
import { getStudent, deleteStudent } from '../services/api';
import Loader from '../components/Loader';
import ConfirmDialog from '../components/ConfirmDialog';
import { useToast } from '../components/Toast';

const StudentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const toast = useToast();

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const res = await getStudent(id);
        setStudent(res.data.student);
      } catch (err) {
        toast.error(err.response?.data?.message || 'Error fetching student details.');
        navigate('/students');
      } finally {
        setLoading(false);
      }
    };

    fetchStudent();
  }, [id, navigate]);

  const handleDeleteConfirm = async () => {
    setDeleteModalOpen(false);
    try {
      await deleteStudent(id);
      toast.success(`Student "${student.name}" deleted successfully.`);
      navigate('/students');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete student.');
    }
  };

  if (loading) {
    return <Loader size="large" />;
  }

  if (!student) {
    return (
      <div className="max-w-md mx-auto py-16 text-center">
        <p className="text-slate-450 mb-4">Student record not found.</p>
        <Link to="/students" className="text-indigo-400 hover:text-indigo-300 font-semibold">
          Back to Directory
        </Link>
      </div>
    );
  }

  const creationDate = new Date(student.createdAt).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  const updatedDate = new Date(student.updatedAt).toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
      {/* Back button */}
      <Link
        to="/students"
        className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-200 text-sm font-medium mb-6 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Student Directory
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left column: Profile overview card */}
        <div className="glass-card p-6 rounded-3xl flex flex-col items-center text-center">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center font-black text-white text-3xl shadow-xl border border-indigo-400/25 mb-4">
            {student.name.charAt(0).toUpperCase()}
          </div>
          <h2 className="text-xl font-bold text-white leading-tight">{student.name}</h2>
          <span className="px-3 py-1 bg-indigo-600/20 text-indigo-400 text-xs font-semibold rounded-full border border-indigo-500/20 mt-2">
            {student.course}
          </span>
          <div className="w-full border-t border-slate-800/80 my-6"></div>
          
          <div className="w-full space-y-3.5 text-left text-xs">
            <div className="flex items-center gap-3 text-slate-400">
              <Calendar className="w-4.5 h-4.5 text-indigo-400 shrink-0" />
              <span>Enrolled: {creationDate}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-400">
              <Clock className="w-4.5 h-4.5 text-pink-400 shrink-0" />
              <span className="truncate">Updated: {updatedDate}</span>
            </div>
          </div>

          <div className="w-full grid grid-cols-2 gap-3 mt-8">
            <Link
              to={`/students/${student._id}/edit`}
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-750 text-slate-250 hover:text-white rounded-xl border border-slate-700/60 font-semibold text-sm transition-all duration-200 cursor-pointer"
            >
              <Edit className="w-4 h-4" />
              Edit
            </Link>
            <button
              onClick={() => setDeleteModalOpen(true)}
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-rose-950/20 hover:bg-rose-900 border border-rose-500/25 hover:border-rose-500/40 text-rose-450 hover:text-white rounded-xl font-semibold text-sm transition-all duration-200 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
          </div>
        </div>

        {/* Right column: Detailed Information card */}
        <div className="glass-card p-6 md:col-span-2 rounded-3xl flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-white border-b border-slate-850 pb-4 mb-6">
              Registration Specifications
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-indigo-500/10 rounded-2xl text-indigo-400 border border-indigo-500/10">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-slate-500 text-xs block font-medium">Full Name</span>
                  <span className="text-slate-200 text-sm font-semibold mt-0.5 block">{student.name}</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-pink-500/10 rounded-2xl text-pink-400 border border-pink-500/10">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-slate-500 text-xs block font-medium">Email Address</span>
                  <span className="text-slate-200 text-sm font-semibold font-mono mt-0.5 block truncate max-w-[200px]" title={student.email}>
                    {student.email}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-emerald-500/10 rounded-2xl text-emerald-400 border border-emerald-500/10">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-slate-500 text-xs block font-medium">Phone Number</span>
                  <span className="text-slate-200 text-sm font-semibold font-mono mt-0.5 block">{student.phone}</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-amber-500/10 rounded-2xl text-amber-400 border border-amber-500/10">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-slate-500 text-xs block font-medium">Course Major</span>
                  <span className="text-slate-200 text-sm font-semibold mt-0.5 block">{student.course}</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-violet-500/10 rounded-2xl text-violet-400 border border-violet-500/10">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-slate-500 text-xs block font-medium">Age Demographics</span>
                  <span className="text-slate-200 text-sm font-semibold mt-0.5 block">{student.age} years old</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-slate-950/40 border border-slate-850 p-4 rounded-2xl mt-8">
            <p className="text-slate-400 text-xs leading-relaxed">
              This record is legally registered in the databases. Updates to student records require verified administrative access. All alterations are logged with matching timestamps.
            </p>
          </div>
        </div>
      </div>

      {/* Delete Dialog */}
      <ConfirmDialog
        isOpen={deleteModalOpen}
        title="Delete Student Record"
        message={`Are you sure you want to delete the record for "${student.name}"? This action is permanent and cannot be undone.`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteModalOpen(false)}
      />
    </div>
  );
};

export default StudentDetails;
