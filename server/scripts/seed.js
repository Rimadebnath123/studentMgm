const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const Student = require('../models/student');

// Load environment variables from parent folder
dotenv.config({ path: path.join(__dirname, '../.env') });

const mockStudents = [
  {
    name: 'Aron Cole',
    email: 'aron.cole@example.com',
    phone: '9876543210',
    course: 'Computer Science',
    age: 21
  },
  {
    name: 'Sophia Miller',
    email: 'sophia.m@example.com',
    phone: '9876543211',
    course: 'Data Science',
    age: 22
  },
  {
    name: 'Liam Neeson',
    email: 'liam.n@example.com',
    phone: '9876543212',
    course: 'Information Technology',
    age: 23
  },
  {
    name: 'Olivia Smith',
    email: 'olivia.s@example.com',
    phone: '9876543213',
    course: 'Computer Science',
    age: 20
  },
  {
    name: 'Noah Jones',
    email: 'noah.j@example.com',
    phone: '9876543214',
    course: 'Mechanical Engineering',
    age: 22
  },
  {
    name: 'Emma Brown',
    email: 'emma.b@example.com',
    phone: '9876543215',
    course: 'Electrical Engineering',
    age: 21
  },
  {
    name: 'Jackson Garcia',
    email: 'jackson.g@example.com',
    phone: '9876543216',
    course: 'Data Science',
    age: 24
  },
  {
    name: 'Ava Martinez',
    email: 'ava.m@example.com',
    phone: '9876543217',
    course: 'Computer Science',
    age: 19
  },
  {
    name: 'Lucas Robinson',
    email: 'lucas.r@example.com',
    phone: '9876543218',
    course: 'Information Technology',
    age: 22
  },
  {
    name: 'Isabella Clark',
    email: 'isabella.c@example.com',
    phone: '9876543219',
    course: 'Business Administration',
    age: 20
  },
  {
    name: 'Ethan Rodriguez',
    email: 'ethan.r@example.com',
    phone: '9876543220',
    course: 'Computer Science',
    age: 23
  },
  {
    name: 'Mia Lewis',
    email: 'mia.l@example.com',
    phone: '9876543221',
    course: 'Mathematics',
    age: 21
  }
];

const seedDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/student_mgmt';
    console.log(`Connecting to database for seeding: ${mongoUri}`);
    await mongoose.connect(mongoUri);

    console.log('Clearing existing students...');
    await Student.deleteMany({});

    console.log('Seeding mock students...');
    await Student.insertMany(mockStudents);

    console.log('Database seeded successfully!');
    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error(`Error seeding database: ${error.message}`);
    process.exit(1);
  }
};

seedDB();
