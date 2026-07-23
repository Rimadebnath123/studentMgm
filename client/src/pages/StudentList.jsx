import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowUpDown, ChevronLeft, ChevronRight, Eye, Edit2, Trash2, Plus, Grid, List, RefreshCw } from 'lucide-react';
import { getStudents, deleteStudent } from '../services/api';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import ConfirmDialog from '../components/ConfirmDialog';
import { useToast } from '../components/Toast';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalStudents, setTotalStudents] = useState(0);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  
  // Delete Modal state
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, studentId: null, studentName: '' });

  const toast = useToast();
  const limit = 6;

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const res = await getStudents({
        page,
        limit,
        search,
        sortBy,
        sortOrder
      });
      setStudents(res.data.students || []);
      setTotalPages(res.data.totalPages || 1);
      setTotalStudents(res.data.totalStudents || 0);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to fetch students.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [page, search, sortBy, sortOrder]);

  // Handle Search submission
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearch(searchInput);
    setPage(1);
  };

  const handleClearSearch = () => {
    setSearchInput('');
    setSearch('');
    setPage(1);
  };

  // Toggle sort order
  const handleSortToggle = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
    setPage(1);
  };

  // Delete handlers
  const openDeleteModal = (id, name) => {
    setDeleteModal({ isOpen: true, studentId: id, studentName: name });
  };

  const closeDeleteModal = () => {
    setDeleteModal({ isOpen: false, studentId: null, studentName: '' });
  };

  const handleDeleteConfirm = async () => {
    const { studentId, studentName } = deleteModal;
    closeDeleteModal();
    try {
      await deleteStudent(studentId);
      toast.success(`Student "${studentName}" deleted successfully.`);
      // If we are on the last page and delete the only item, go to previous page
      if (students.length === 1 && page > 1) {
        setPage(page - 1);
      } else {
        fetchStudents();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete student.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">Student Directory</h1>
          <p className="text-slate-450 text-sm mt-1">Manage, filter, and modify student registration data.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => { fetchStudents(); toast.success('Directory refreshed'); }}
            className="p-2 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-slate-200 rounded-xl transition-all duration-200 cursor-pointer"
            title="Refresh Directory"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
          <div className="flex bg-slate-900 border border-slate-800 rounded-xl p-1 gap-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200 cursor-pointer'}`}
              title="Grid View"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg transition-all ${viewMode === 'list' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200 cursor-pointer'}`}
              title="List View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
          <Link
            to="/add-student"
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-555 text-white font-medium rounded-xl shadow-lg shadow-indigo-950/20 transition-all duration-200"
          >
            <Plus className="w-4 h-4" />
            Add Student
          </Link>
        </div>
      </div>

      {/* Controls Bar: Search & Sorting Dropdowns */}
      <div className="glass-card p-4 rounded-2xl mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Search */}
        <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search by name, email, or course..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none transition-all duration-200"
          />
          <Search className="absolute left-3.5 top-3 w-4.5 h-4.5 text-slate-500" />
          {searchInput && (
            <button
              type="button"
              onClick={handleClearSearch}
              className="absolute right-3.5 top-3 text-xs text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer"
            >
              Clear
            </button>
          )}
        </form>

        {/* Sorting Dropdowns */}
        <div className="flex items-center gap-3">
          <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider hidden sm:inline">Sort By</span>
          <select
            value={sortBy}
            onChange={(e) => { setSortBy(e.target.value); setPage(1); }}
            className="bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none cursor-pointer"
          >
            <option value="createdAt">Date Enrolled</option>
            <option value="name">Name</option>
            <option value="email">Email</option>
            <option value="course">Course</option>
            <option value="age">Age</option>
          </select>
          <button
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
            className="p-2 bg-slate-950 border border-slate-800 hover:bg-slate-900 rounded-xl text-slate-400 hover:text-slate-200 transition-colors flex items-center gap-1 cursor-pointer text-sm"
          >
            <ArrowUpDown className="w-4 h-4" />
            <span className="hidden sm:inline">{sortOrder === 'asc' ? 'Ascending' : 'Descending'}</span>
          </button>
        </div>
      </div>

      {/* Main List Area */}
      {loading ? (
        <Loader size="medium" />
      ) : students.length === 0 ? (
        <EmptyState type={search ? 'search' : 'empty'} onClearSearch={handleClearSearch} />
      ) : viewMode === 'grid' ? (
        /* GRID VIEW */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {students.map((student) => (
            <div key={student._id} className="glass-card p-6 rounded-2xl flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-650 flex items-center justify-center font-bold text-white text-lg shadow-md group-hover:scale-105 transition-transform duration-300">
                    {student.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="px-2.5 py-1 bg-slate-850 border border-slate-800 text-slate-300 text-xs font-semibold rounded-lg">
                    {student.course}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-100 group-hover:text-indigo-400 transition-colors truncate">
                  {student.name}
                </h3>
                <p className="text-slate-400 text-xs mt-1 truncate">{student.email}</p>
                <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-slate-850/60 text-xs">
                  <div>
                    <span className="text-slate-500 block">Phone</span>
                    <span className="text-slate-300 font-medium truncate block">{student.phone}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Age</span>
                    <span className="text-slate-300 font-medium block">{student.age} years old</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 mt-6 pt-4 border-t border-slate-850/60">
                <Link
                  to={`/students/${student._id}`}
                  className="p-2 bg-slate-850 hover:bg-slate-800 text-slate-300 hover:text-indigo-400 rounded-xl transition-all border border-slate-700/50 hover:border-indigo-500/20 cursor-pointer"
                  title="View Profile"
                >
                  <Eye className="w-4 h-4" />
                </Link>
                <Link
                  to={`/students/${student._id}/edit`}
                  className="p-2 bg-slate-850 hover:bg-slate-850/35 text-slate-300 hover:text-amber-400 rounded-xl transition-all border border-slate-700/50 hover:border-amber-500/20 cursor-pointer"
                  title="Edit Details"
                >
                  <Edit2 className="w-4 h-4" />
                </Link>
                <button
                  onClick={() => openDeleteModal(student._id, student.name)}
                  className="p-2 bg-slate-850 hover:bg-rose-950/20 text-slate-300 hover:text-rose-450 rounded-xl transition-all border border-slate-700/50 hover:border-rose-500/20 cursor-pointer"
                  title="Delete Student"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* LIST (TABLE) VIEW */
        <div className="glass-card rounded-2xl overflow-hidden mb-8 border border-slate-850">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900/50 border-b border-slate-850 text-slate-400 text-xs font-semibold uppercase tracking-wider">
                  <th className="py-4 px-6 select-none cursor-pointer hover:text-slate-200" onClick={() => handleSortToggle('name')}>
                    <div className="flex items-center gap-1.5">
                      Name
                      {sortBy === 'name' && <ArrowUpDown className="w-3 h-3 text-indigo-400" />}
                    </div>
                  </th>
                  <th className="py-4 px-6 select-none cursor-pointer hover:text-slate-200" onClick={() => handleSortToggle('email')}>
                    <div className="flex items-center gap-1.5">
                      Email
                      {sortBy === 'email' && <ArrowUpDown className="w-3 h-3 text-indigo-400" />}
                    </div>
                  </th>
                  <th className="py-4 px-6 select-none cursor-pointer hover:text-slate-200" onClick={() => handleSortToggle('course')}>
                    <div className="flex items-center gap-1.5">
                      Course
                      {sortBy === 'course' && <ArrowUpDown className="w-3 h-3 text-indigo-400" />}
                    </div>
                  </th>
                  <th className="py-4 px-6 select-none cursor-pointer hover:text-slate-200 text-center" onClick={() => handleSortToggle('age')}>
                    <div className="flex items-center justify-center gap-1.5">
                      Age
                      {sortBy === 'age' && <ArrowUpDown className="w-3 h-3 text-indigo-400" />}
                    </div>
                  </th>
                  <th className="py-4 px-6">Phone</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-850/60 text-slate-350 text-sm">
                {students.map((student) => (
                  <tr key={student._id} className="hover:bg-slate-900/20 transition-all group">
                    <td className="py-3.5 px-6 font-semibold text-slate-100 group-hover:text-indigo-400 transition-colors">
                      {student.name}
                    </td>
                    <td className="py-3.5 px-6 font-mono text-xs">{student.email}</td>
                    <td className="py-3.5 px-6">{student.course}</td>
                    <td className="py-3.5 px-6 text-center">{student.age}</td>
                    <td className="py-3.5 px-6 text-slate-400 font-mono text-xs">{student.phone}</td>
                    <td className="py-3.5 px-6 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          to={`/students/${student._id}`}
                          className="p-1.5 bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-indigo-400 rounded-lg border border-slate-800 hover:border-indigo-500/20 cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <Link
                          to={`/students/${student._id}/edit`}
                          className="p-1.5 bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-amber-400 rounded-lg border border-slate-800 hover:border-amber-500/20 cursor-pointer"
                        >
                          <Edit2 className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => openDeleteModal(student._id, student.name)}
                          className="p-1.5 bg-slate-950 hover:bg-rose-950/20 text-slate-400 hover:text-rose-450 rounded-lg border border-slate-800 hover:border-rose-500/20 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
          <span className="text-xs text-slate-500">
            Showing page <span className="font-semibold text-slate-300">{page}</span> of <span className="font-semibold text-slate-300">{totalPages}</span> ({totalStudents} total records)
          </span>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
              className="p-2 bg-slate-900 border border-slate-800 disabled:opacity-40 text-slate-450 hover:text-slate-200 disabled:hover:text-slate-450 rounded-xl transition-all cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            
            {Array.from({ length: totalPages }).map((_, idx) => {
              const pageNum = idx + 1;
              return (
                <button
                  key={pageNum}
                  onClick={() => setPage(pageNum)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                    page === pageNum
                      ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-950/30'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-250 hover:border-slate-700'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              onClick={() => setPage(Math.min(totalPages, page + 1))}
              disabled={page === totalPages}
              className="p-2 bg-slate-900 border border-slate-800 disabled:opacity-40 text-slate-450 hover:text-slate-200 disabled:hover:text-slate-450 rounded-xl transition-all cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmDialog
        isOpen={deleteModal.isOpen}
        title="Delete Student Record"
        message={`Are you sure you want to delete the record for "${deleteModal.studentName}"? This action is permanent and cannot be undone.`}
        onConfirm={handleDeleteConfirm}
        onCancel={closeDeleteModal}
      />
    </div>
  );
};

export default StudentList;
