const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function testAPI() {
  try {
    console.log('🧪 Testing Car Rental API...\n');

    // Test 1: Basic API health check
    console.log('1. Testing API health...');
    const healthResponse = await axios.get(API_URL.replace('/api', ''));
    console.log('✅ API is running:', healthResponse.data.message);

    // Test 2: Get cars (should work without auth)
    console.log('\n2. Testing get cars endpoint...');
    const carsResponse = await axios.get(`${API_URL}/cars`);
    console.log('✅ Cars endpoint working. Found', carsResponse.data.length, 'cars');

    // Test 3: Register a test user
    console.log('\n3. Testing user registration...');
    const registerData = {
      username: 'testuser' + Date.now(),
      password: 'testpass123',
      role: 'customer',
      customerInfo: {
        name: 'Test User',
        customerId: 'TEST' + Date.now(),
        mobileNumber: '1234567890'
      }
    };
    
    const registerResponse = await axios.post(`${API_URL}/auth/register`, registerData);
    console.log('✅ User registered successfully:', registerData.username);

    // Test 4: Login with test user
    console.log('\n4. Testing user login...');
    const loginResponse = await axios.post(`${API_URL}/auth/login`, {
      username: registerData.username,
      password: registerData.password
    });
    console.log('✅ User logged in successfully');

    const token = loginResponse.data.token;

    // Test 5: Get user's rentals
    console.log('\n5. Testing get user rentals...');
    const rentalsResponse = await axios.get(`${API_URL}/rentals/my-rentals`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ User rentals endpoint working. Found', rentalsResponse.data.length, 'rentals');

    console.log('\n🎉 All API tests passed! The backend is working correctly.');
    console.log('\n📝 Next steps:');
    console.log('   1. Start MongoDB: mongod');
    console.log('   2. Run: ./start.sh');
    console.log('   3. Open: http://localhost:3000');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
    }
    console.log('\n💡 Make sure MongoDB is running and the backend server is started.');
  }
}

testAPI();