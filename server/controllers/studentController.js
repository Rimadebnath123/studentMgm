const Student = require('../models/student');

// @desc    Get all students (with search, sort, and pagination)
// @route   GET /api/students
// @access  Public
const getStudents = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 6;
    const skip = (page - 1) * limit;
    
    const search = req.query.search || '';
    const sortBy = req.query.sortBy || 'createdAt';
    const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1;

    // Search query object (searches by Name, Email, or Course)
    const searchQuery = search
      ? {
          $or: [
            { name: { $regex: search, $options: 'i' } },
            { email: { $regex: search, $options: 'i' } },
            { course: { $regex: search, $options: 'i' } }
          ]
        }
      : {};

    // Dynamic sort object
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder;

    // Fetch students and total count
    const totalStudents = await Student.countDocuments(searchQuery);
    const students = await Student.find(searchQuery)
      .sort(sortOptions)
      .skip(skip)
      .limit(limit);

    const totalPages = Math.ceil(totalStudents / limit);

    res.status(200).json({
      success: true,
      students,
      currentPage: page,
      totalPages,
      totalStudents,
      limit
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single student
// @route   GET /api/students/:id
// @access  Public
const getStudentById = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      res.status(404);
      throw new Error('Student not found');
    }
    res.status(200).json({
      success: true,
      student
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new student
// @route   POST /api/students
// @access  Public
const createStudent = async (req, res, next) => {
  try {
    const { name, email, phone, course, age } = req.body;

    // Double-check email uniqueness (schema handles it, but checking here makes it faster)
    const studentExists = await Student.findOne({ email });
    if (studentExists) {
      res.status(400);
      throw new Error('Student with this email already exists');
    }

    const student = await Student.create({
      name,
      email,
      phone,
      course,
      age
    });

    res.status(201).json({
      success: true,
      message: 'Student registered successfully',
      student
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update student details
// @route   PUT /api/students/:id
// @access  Public
const updateStudent = async (req, res, next) => {
  try {
    const { name, email, phone, course, age } = req.body;

    const student = await Student.findById(req.params.id);
    if (!student) {
      res.status(404);
      throw new Error('Student not found');
    }

    // Check if new email is taken by another student
    if (email && email !== student.email) {
      const emailExists = await Student.findOne({ email });
      if (emailExists) {
        res.status(400);
        throw new Error('Email address is already in use by another student');
      }
    }

    // Update fields
    student.name = name || student.name;
    student.email = email || student.email;
    student.phone = phone || student.phone;
    student.course = course || student.course;
    student.age = age !== undefined ? age : student.age;

    const updatedStudent = await student.save();

    res.status(200).json({
      success: true,
      message: 'Student updated successfully',
      student: updatedStudent
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete student
// @route   DELETE /api/students/:id
// @access  Public
const deleteStudent = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      res.status(404);
      throw new Error('Student not found');
    }

    await Student.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Student deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
};
