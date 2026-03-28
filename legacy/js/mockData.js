// Mock Data Layer simulating WooCommerce API
export const mockCustomers = [
  { id: 1, name: "John Doe", email: "john@example.com", joined: "2024-03-01", orders: 3, totalSpent: 450.0 },
  { id: 2, name: "Jane Smith", email: "jane@example.com", joined: "2024-03-05", orders: 1, totalSpent: 120.5 },
  { id: 3, name: "Alice Johnson", email: "alice@example.com", joined: "2024-03-10", orders: 0, totalSpent: 0.0 },
  { id: 4, name: "Michael Brown", email: "michael@example.com", joined: "2024-03-12", orders: 5, totalSpent: 890.2 },
];

export const mockOrders = [
  { id: 101, customerId: 1, product: "Wireless Earbuds", amount: 150.0, status: "Completed", date: "2024-03-15" },
  { id: 102, customerId: 2, product: "Mechanical Keyboard", amount: 120.5, status: "Shipped", date: "2024-03-18" },
  { id: 103, customerId: 1, product: "Smart Watch", amount: 300.0, status: "Pending", date: "2024-03-25" },
  { id: 104, customerId: 4, product: "USB-C Hub", amount: 45.0, status: "Completed", date: "2024-03-20" },
];

export const mockSettings = {
  companyName: "Zenith CRM",
  currency: "USD",
  logo: "https://example.com/logo.png"
};
