const validateStudent = (req, res, next) => {
  const { name, email, phone, course, age } = req.body;
  const errors = {};

  // Name Validation
  if (!name || name.trim() === '') {
    errors.name = 'Name is required';
  } else if (name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters long';
  } else if (name.trim().length > 50) {
    errors.name = 'Name cannot exceed 50 characters';
  }

  // Email Validation
  const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
  if (!email || email.trim() === '') {
    errors.email = 'Email is required';
  } else if (!emailRegex.test(email.trim())) {
    errors.email = 'Please provide a valid email address';
  }

  // Phone Validation
  const phoneRegex = /^[+]?[0-9]{8,15}$/;
  if (!phone || phone.trim() === '') {
    errors.phone = 'Phone number is required';
  } else if (!phoneRegex.test(phone.trim())) {
    errors.phone = 'Please provide a valid phone number (8 to 15 digits, optionally starting with +)';
  }

  // Course Validation
  if (!course || course.trim() === '') {
    errors.course = 'Course is required';
  } else if (course.trim().length < 2) {
    errors.course = 'Course name must be at least 2 characters long';
  }

  // Age Validation
  if (age === undefined || age === null || age === '') {
    errors.age = 'Age is required';
  } else {
    const ageNum = Number(age);
    if (isNaN(ageNum)) {
      errors.age = 'Age must be a number';
    } else if (ageNum < 5) {
      errors.age = 'Age must be at least 5';
    } else if (ageNum > 120) {
      errors.age = 'Age cannot exceed 120';
    }
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation Error',
      errors
    });
  }

  next();
};

module.exports = { validateStudent };
