import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, GraduationCap, Calendar, PlusCircle, ArrowRight, UserPlus, BookOpen } from 'lucide-react';
import { getStudents } from '../services/api';
import Loader from '../components/Loader';
import { useToast } from '../components/Toast';

const Home = () => {
  const [stats, setStats] = useState({
    total: 0,
    avgAge: 0,
    courseCount: 0,
    recentStudents: [],
    courseDistribution: {}
  });
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch a large number of students to compute stats
        const res = await getStudents({ limit: 100, sortBy: 'createdAt', sortOrder: 'desc' });
        const studentsList = res.data.students || [];

        // Calculate statistics
        const total = res.data.totalStudents || studentsList.length;
        const avgAge = total > 0 
          ? (studentsList.reduce((sum, s) => sum + s.age, 0) / studentsList.length).toFixed(1) 
          : 0;

        // Course distribution mapping
        const dist = {};
        studentsList.forEach(s => {
          dist[s.course] = (dist[s.course] || 0) + 1;
        });

        const courseCount = Object.keys(dist).length;

        // Take top 3 for recent registrations
        const recentStudents = studentsList.slice(0, 4);

        setStats({
          total,
          avgAge,
          courseCount,
          recentStudents,
          courseDistribution: dist
        });
      } catch (err) {
        toast.error(err.response?.data?.message || 'Error loading dashboard statistics.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <Loader size="large" fullPage={false} />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-900 to-indigo-950 border border-indigo-500/20 p-8 md:p-12 mb-8 shadow-xl">
        <div className="relative z-10 max-w-2xl">
          <span className="px-3 py-1 bg-indigo-500/20 text-indigo-400 text-xs font-semibold rounded-full border border-indigo-500/30 uppercase tracking-wider">
            Academic Operations
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mt-4 tracking-tight leading-tight">
            EduPulse Management Dashboard
          </h1>
          <p className="text-slate-300 text-base md:text-lg mt-4 leading-relaxed">
            Monitor admissions, analyze demographics, track course distributions, and manage records in real-time.
          </p>
          <div className="flex flex-wrap gap-4 mt-6">
            <Link
              to="/students"
              className="flex items-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-550 text-white font-medium rounded-xl shadow-lg shadow-indigo-950/50 hover:shadow-indigo-950/70 transition-all duration-200"
            >
              <Users className="w-5 h-5" />
              Manage Students
            </Link>
            <Link
              to="/add-student"
              className="flex items-center gap-2 px-5 py-3 bg-slate-900/60 hover:bg-slate-900 border border-slate-700/50 text-indigo-400 font-medium rounded-xl hover:text-indigo-300 transition-all duration-200"
            >
              <UserPlus className="w-5 h-5" />
              New Registration
            </Link>
          </div>
        </div>
        {/* Glow decorative overlays */}
        <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-radial-gradient from-indigo-500/10 to-transparent blur-2xl pointer-events-none"></div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="glass-card p-6 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-slate-400 text-sm font-medium">Total Enrollments</span>
            <h3 className="text-3xl font-extrabold text-white mt-1">{stats.total}</h3>
            <p className="text-emerald-400 text-xs mt-2 flex items-center gap-1 font-medium">
              <span>Active Students</span>
            </p>
          </div>
          <div className="p-4 bg-indigo-600/10 rounded-2xl border border-indigo-500/10 text-indigo-400">
            <Users className="w-8 h-8" />
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-slate-400 text-sm font-medium">Total Courses</span>
            <h3 className="text-3xl font-extrabold text-white mt-1">{stats.courseCount}</h3>
            <p className="text-slate-400 text-xs mt-2 flex items-center gap-1">
              <span>Distinct Departments</span>
            </p>
          </div>
          <div className="p-4 bg-pink-600/10 rounded-2xl border border-pink-500/10 text-pink-400">
            <BookOpen className="w-8 h-8" />
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-slate-400 text-sm font-medium">Average Student Age</span>
            <h3 className="text-3xl font-extrabold text-white mt-1">{stats.avgAge} <span className="text-lg font-normal text-slate-400">yrs</span></h3>
            <p className="text-indigo-400 text-xs mt-2 flex items-center gap-1 font-medium">
              <span>Target Demographic</span>
            </p>
          </div>
          <div className="p-4 bg-emerald-600/10 rounded-2xl border border-emerald-500/10 text-emerald-400">
            <Calendar className="w-8 h-8" />
          </div>
        </div>
      </div>

      {/* Main Grid: Course Distribution & Recent Registrations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Course distribution list */}
        <div className="glass-card p-6 rounded-2xl">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-indigo-400" />
            Enrollment by Course
          </h2>
          {Object.keys(stats.courseDistribution).length === 0 ? (
            <div className="text-center py-12 text-slate-400">No data available</div>
          ) : (
            <div className="space-y-5">
              {Object.entries(stats.courseDistribution).map(([course, count]) => {
                const percentage = ((count / stats.total) * 100).toFixed(0);
                return (
                  <div key={course} className="group">
                    <div className="flex items-center justify-between text-sm mb-1.5">
                      <span className="font-medium text-slate-200 group-hover:text-indigo-400 transition-colors">{course}</span>
                      <span className="text-slate-400 font-semibold">{count} ({percentage}%)</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                      <div
                        className="bg-indigo-500 h-full rounded-full group-hover:bg-indigo-400 transition-all duration-300"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Recent registration list */}
        <div className="glass-card p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-pink-400" />
                Recent Enrollments
              </h2>
              <Link to="/students" className="text-sm font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 group">
                View All
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            {stats.recentStudents.length === 0 ? (
              <div className="text-center py-12 text-slate-400">No registered students</div>
            ) : (
              <div className="divide-y divide-slate-800/60">
                {stats.recentStudents.map((student) => (
                  <div key={student._id} className="py-3.5 flex items-center justify-between group">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center font-bold text-white text-sm shadow-md">
                        {student.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-200 group-hover:text-indigo-400 transition-colors">
                          {student.name}
                        </h4>
                        <p className="text-xs text-slate-400 mt-0.5">{student.course}</p>
                      </div>
                    </div>
                    <Link
                      to={`/students/${student._id}`}
                      className="p-2 bg-slate-800 hover:bg-indigo-600/30 text-slate-400 hover:text-indigo-400 rounded-xl transition-all duration-200 border border-slate-700/50 hover:border-indigo-500/20"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
