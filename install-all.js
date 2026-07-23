const { execSync } = require('child_process');
const os = require('os');
const path = require('path');

// Determine correct npm executable name based on OS platform
const npmCmd = os.platform() === 'win32' ? 'npm.cmd' : 'npm';

try {
  console.log('----------------------------------------------------');
  console.log('Installing Client Frontend Dependencies...');
  console.log('----------------------------------------------------');
  execSync(`${npmCmd} install`, {
    cwd: path.join(__dirname, 'client'),
    stdio: 'inherit'
  });

  console.log('----------------------------------------------------');
  console.log('Installing Server Backend Dependencies...');
  console.log('----------------------------------------------------');
  execSync(`${npmCmd} install`, {
    cwd: path.join(__dirname, 'server'),
    stdio: 'inherit'
  });

  console.log('----------------------------------------------------');
  console.log('EduPulse MERN App Dependencies Installed Successfully!');
  console.log('----------------------------------------------------');
} catch (error) {
  console.error('Error during dependency installation:', error.message);
  process.exit(1);
}
