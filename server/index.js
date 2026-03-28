const express = require('express');
const WooCommerceRestApi = require("@woocommerce/woocommerce-rest-api").default;
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Initialize WooCommerce API
const WooCommerce = new WooCommerceRestApi({
  url: process.env.WC_URL || "http://example.com",
  consumerKey: process.env.WC_CONSUMER_KEY || "ck_abc",
  consumerSecret: process.env.WC_CONSUMER_SECRET || "cs_xyz",
  version: "wc/v3"
});

// Mock Store State
let mockCustomers = [
  { id: 1, first_name: 'Sarah', last_name: 'Wilson', email: 'sarah@example.com', city: 'London', role: 'customer' },
  { id: 2, first_name: 'John', last_name: 'Miller', email: 'john@miller.com', city: 'New York', role: 'customer' },
  { id: 3, first_name: 'Elena', last_name: 'Rossi', email: 'elena@rossi.it', city: 'Milan', role: 'customer' },
  { id: 4, first_name: 'Arjun', last_name: 'Sharma', email: 'arjun@zenith.com', city: 'Mumbai', role: 'customer' },
  { id: 5, first_name: 'Chloe', last_name: 'Chen', email: 'chloe@tech.sg', city: 'Singapore', role: 'customer' },
];

let mockOrders = [
  { id: 101, total: "145.00", status: "completed", billing: { first_name: "Sarah", last_name: "Wilson" }, items: "Zenith Pro Plan", date_created: new Date().toISOString() },
  { id: 102, total: "89.50", status: "pending", billing: { first_name: "John", last_name: "Miller" }, items: "UI Toolkit", date_created: new Date().toISOString() },
  { id: 103, total: "320.00", status: "processing", billing: { first_name: "Elena", last_name: "Rossi" }, items: "Enterprise Consulting", date_created: new Date().toISOString() },
];

// GET: All Customers
app.get('/api/customers', async (req, res) => {
  try {
    const response = await WooCommerce.get("customers", { per_page: 50 });
    res.json(response.data);
  } catch (error) {
    res.json(mockCustomers);
  }
});

// GET: All Orders
app.get('/api/orders', async (req, res) => {
  try {
    const response = await WooCommerce.get("orders", { per_page: 50 });
    res.json(response.data);
  } catch (error) {
    res.json(mockOrders);
  }
});

// POST: Add Customer
app.post('/api/customers', (req, res) => {
  const { first_name, last_name, email, city } = req.body;
  const newCust = {
    id: mockCustomers.length + 10,
    first_name,
    last_name,
    email,
    city: city || 'Mumbai',
    role: 'customer'
  };
  mockCustomers.unshift(newCust);
  res.status(201).json(newCust);
});

// POST: Add Order
app.post('/api/orders', (req, res) => {
  const { total, items, client_id, status } = req.body;
  const customer = mockCustomers.find(c => c.id == client_id) || mockCustomers[0];
  
  const newOrder = {
    id: mockOrders.length + 500,
    total: total || "0.00",
    status: status || "pending",
    items: items || "General Order",
    billing: {
      first_name: customer.first_name,
      last_name: customer.last_name || ''
    },
    date_created: new Date().toISOString()
  };
  mockOrders.unshift(newOrder);
  res.status(201).json(newOrder);
});

app.listen(port, () => {
  console.log(`Zenith Server: Running on port ${port}`);
});
