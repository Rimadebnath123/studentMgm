module.exports = {
  apps: [
    {
      name: 'student-mgmt-api',
      script: './server/server.js',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '500M',
      env: {
        NODE_ENV: 'production',
        PORT: 5000,
        // MongoDB Atlas connection string:
        MONGO_URI: 'mongodb+srv://rimacse5_db_user:StudentPass123@cluster0.hyyep3m.mongodb.net/student_mgmt?retryWrites=true&w=majority&appName=Cluster0'
      }
    }
  ]
};
