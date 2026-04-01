// Simple test script to verify backend is working
const http = require('http');

console.log('Testing backend connection...\n');

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/health',
  method: 'GET'
};

const req = http.request(options, (res) => {
  console.log(`Status: ${res.statusCode}`);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('Response:', data);
    if (res.statusCode === 200) {
      console.log('\n✅ Backend is running correctly!');
    } else {
      console.log('\n❌ Backend returned an error');
    }
  });
});

req.on('error', (error) => {
  console.error('\n❌ Error connecting to backend:', error.message);
  console.log('\nMake sure the backend server is running:');
  console.log('  cd backend');
  console.log('  npm start');
});

req.end();

