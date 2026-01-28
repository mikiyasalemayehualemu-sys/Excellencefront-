// Native fetch in Node 18+

const BASE_URL = 'http://localhost:5000/api';

const run = async () => {
    // 1. Login
    console.log('Logging in...');
    const loginRes = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'admin@mawa.com', password: 'adminpassword' })
    });

    const loginData = await loginRes.json();
    console.log('Login Status:', loginRes.status);
    if (!loginRes.ok) {
        console.error('Login Failed:', loginData);
        return;
    }

    const token = loginData.token;
    console.log('Got Token');

    // 2. Create Order
    console.log('Creating Order...');
    const orderRes = await fetch(`${BASE_URL}/orders`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
            item: 'Direct API Test Roast',
            quantity: 5,
            name: 'API Tester',
            email: 'admin@mawa.com',
            phone: '555-0199',
            notes: 'Testing debug script'
        })
    });

    const orderData = await orderRes.text(); // Get raw text
    console.log('Order Status:', orderRes.status);
    console.log('Order Response:', orderData);

    // 3. List Orders
    console.log('Listing Orders...');
    const listRes = await fetch(`${BASE_URL}/admin/orders`, { // Wait, it's /api/orders for admin GET?
        // In orders.js: router.get('/', verifyAdmin, ...) mounted at /api/orders
        // So it is GET /api/orders
    });

    const listResCorrect = await fetch(`${BASE_URL}/orders`, {
        method: 'GET',
        headers: { 'Authorization': `Bearer ${token}` }
    });
    console.log('List Status:', listResCorrect.status);
    console.log('List Response:', await listResCorrect.text());
};

run();
