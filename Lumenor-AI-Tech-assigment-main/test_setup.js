const fs = require('fs');
const path = require('path');

const baseDir = 'c:\\Users\\govad\\Ecommercewebsite';
process.chdir(baseDir);

console.log('Testing from:', process.cwd());
console.log('Files exist:');
console.log('- server.js:', fs.existsSync('server.js'));
console.log('- package.json:', fs.existsSync('package.json'));
console.log('- schema.sql:', fs.existsSync('schema.sql'));

// Try to create a simple directory
try {
  if (!fs.existsSync('test_org')) {
    fs.mkdirSync('test_org');
    console.log('✓ Created test_org directory');
  }
} catch (e) {
  console.log('✗ Error creating directory:', e.message);
}
