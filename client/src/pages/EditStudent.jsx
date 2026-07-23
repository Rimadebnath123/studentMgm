import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Save, AlertCircle, RefreshCw } from 'lucide-react';
import { getStudent, updateStudent } from '../services/api';
import Loader from '../components/Loader';
import { useToast } from '../components/Toast';

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    age: ''
  });

  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const res = await getStudent(id);
        const { name, email, phone, course, age } = res.data.student;
        setFormData({
          name,
          email,
          phone,
          course,
          age: age.toString()
        });
      } catch (err) {
        toast.error(err.response?.data?.message || 'Error fetching student details.');
        navigate('/students');
      } finally {
        setLoading(false);
      }
    };

    fetchStudent();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    
    // Clear validation error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  // Frontend Validation
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    } else if (formData.name.trim().length > 50) {
      newErrors.name = 'Name cannot exceed 50 characters';
    }

    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    const phoneRegex = /^[+]?[0-9]{8,15}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid phone number (8-15 digits)';
    }

    if (!formData.course.trim()) {
      newErrors.course = 'Course is required';
    } else if (formData.course.trim().length < 2) {
      newErrors.course = 'Course must be at least 2 characters';
    }

    if (!formData.age) {
      newErrors.age = 'Age is required';
    } else {
      const ageNum = Number(formData.age);
      if (isNaN(ageNum)) {
        newErrors.age = 'Age must be a number';
      } else if (ageNum < 5 || ageNum > 120) {
        newErrors.age = 'Age must be between 5 and 120';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      await updateStudent(id, {
        ...formData,
        age: Number(formData.age)
      });
      toast.success('Student record updated successfully!');
      navigate(`/students/${id}`);
    } catch (err) {
      const responseData = err.response?.data;
      if (responseData && responseData.errors) {
        setErrors(responseData.errors);
      }
      toast.error(responseData?.message || 'Error occurred while saving modifications.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <Loader size="large" />;
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 animate-fade-in">
      <Link
        to={`/students/${id}`}
        className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-200 text-sm font-medium mb-6 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Cancel and Return
      </Link>

      <div className="glass-card p-6 md:p-8 rounded-3xl">
        <div className="flex items-center gap-3 border-b border-slate-850 pb-5 mb-6">
          <div className="p-3 bg-amber-500/10 rounded-2xl text-amber-400 border border-amber-500/10">
            <RefreshCw className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Modify Student Profile</h2>
            <p className="text-slate-455 text-xs mt-0.5">Edit registration specifications.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-slate-350 text-xs font-semibold uppercase tracking-wider mb-2">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. John Doe"
              className={`w-full bg-slate-950 border ${errors.name ? 'border-rose-500/50 focus:border-rose-500' : 'border-slate-800 focus:border-indigo-500'} rounded-xl px-4 py-2.5 text-sm text-slate-105 focus:outline-none transition-all duration-200`}
            />
            {errors.name && (
              <span className="text-rose-400 text-xs mt-1.5 flex items-center gap-1.5 font-medium">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
              </span>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-slate-350 text-xs font-semibold uppercase tracking-wider mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. john.doe@example.com"
              className={`w-full bg-slate-950 border ${errors.email ? 'border-rose-500/50 focus:border-rose-500' : 'border-slate-800 focus:border-indigo-500'} rounded-xl px-4 py-2.5 text-sm text-slate-105 focus:outline-none transition-all duration-200`}
            />
            {errors.email && (
              <span className="text-rose-400 text-xs mt-1.5 flex items-center gap-1.5 font-medium">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-slate-350 text-xs font-semibold uppercase tracking-wider mb-2">
                Phone Number
              </label>
              <input
                type="text"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g. 9876543210"
                className={`w-full bg-slate-950 border ${errors.phone ? 'border-rose-500/50 focus:border-rose-500' : 'border-slate-800 focus:border-indigo-500'} rounded-xl px-4 py-2.5 text-sm text-slate-105 focus:outline-none transition-all duration-200`}
              />
              {errors.phone && (
                <span className="text-rose-400 text-xs mt-1.5 flex items-center gap-1.5 font-medium">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
                </span>
              )}
            </div>

            {/* Age */}
            <div>
              <label htmlFor="age" className="block text-slate-355 text-xs font-semibold uppercase tracking-wider mb-2">
                Age
              </label>
              <input
                type="number"
                id="age"
                name="age"
                value={formData.age}
                onChange={handleChange}
                placeholder="e.g. 21"
                className={`w-full bg-slate-950 border ${errors.age ? 'border-rose-500/50 focus:border-rose-500' : 'border-slate-800 focus:border-indigo-500'} rounded-xl px-4 py-2.5 text-sm text-slate-105 focus:outline-none transition-all duration-200`}
              />
              {errors.age && (
                <span className="text-rose-400 text-xs mt-1.5 flex items-center gap-1.5 font-medium">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.age}
                </span>
              )}
            </div>
          </div>

          {/* Course */}
          <div>
            <label htmlFor="course" className="block text-slate-355 text-xs font-semibold uppercase tracking-wider mb-2">
              Course Major
            </label>
            <input
              type="text"
              id="course"
              name="course"
              value={formData.course}
              onChange={handleChange}
              placeholder="e.g. Computer Science"
              className={`w-full bg-slate-950 border ${errors.course ? 'border-rose-500/50 focus:border-rose-500' : 'border-slate-800 focus:border-indigo-500'} rounded-xl px-4 py-2.5 text-sm text-slate-105 focus:outline-none transition-all duration-200`}
            />
            {errors.course && (
              <span className="text-rose-400 text-xs mt-1.5 flex items-center gap-1.5 font-medium">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.course}
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-6 border-t border-slate-855">
            <Link
              to={`/students/${id}`}
              className="px-5 py-2.5 text-sm font-semibold text-slate-300 hover:text-white bg-slate-900 border border-slate-800 rounded-xl transition-all duration-200 cursor-pointer"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={submitting}
              className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-550 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-950/20 hover:shadow-indigo-950/40 rounded-xl transition-all duration-200 cursor-pointer"
            >
              <Save className="w-4.5 h-4.5" />
              {submitting ? 'Saving modifications...' : 'Save Updates'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditStudent;
