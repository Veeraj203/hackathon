# Zenith CRM - WooCommerce Integrated System

## Overview
Zenith CRM is a modern, high-performance Customer Relationship Management system designed to integrate seamlessly with WooCommerce. It provides a robust interface for managing customers, tracking orders, and automating communication workflows.

## Core Features (Phase 2 - Execution)
### 1. Advanced Customer Management
- **Add New Customers**: Register new clients with unique ID generation.
- **Dynamic Table**: Real-time rendering of customer list with search/filter readiness.
- **Data Persistence**: In-memory storage with modular `addCustomer()` function.

### 2. Streamlined Order Management
- **Order Creation**: Create new orders and assign them to existing customers using `createOrder()`.
- **Intelligent Status Tracking**: Transition orders through `Pending → Shipped → Completed` states dynamically.
- **Metric Analytics**: Live updates of Total Revenue, Customer count, and Pending orders.

### 3. Agentic Workflow (AI Automation)
- **AI-Powered Communication**: Generate status-aware messages for customers using the `generateMessage()` engine.
- **Status Contextualization**: Messaging adapts based on whether the order is being processed, shipped, or delivered.
- **Micro-Interactions**: Visual feedback via toast notifications and smooth scroll transitions for AI-generated content.

## Technical Improvements
- **Modular JavaScript**: Concerns are strictly separated between data handling, UI rendering, and business logic.
- **Clean Code Architecture**: Implementation uses descriptive, self-documenting functions and clear modular patterns.
- **Error Handling**: Basic validation ensures data integrity before system state changes.

## Technical Architecture
- **Frontend**: HTML5, Vanilla CSS3 (Glassmorphism), JavaScript (ES6 Modules).
- **Mock API Layer**: A dedicated `mockData.js` file serves as the single source of truth, mimicking WooCommerce's JSON structure.
- **Design System**: A curated dark-mode theme utilizing the **Outfit** Google Font and a vibrant color palette (`#6366f1` to `#ec4899`).

## How to Run
1. Open `index.html` in any modern web browser.
2. Use the **Sidebar** to navigate between the Dashboard, Customers, and Orders.
3. Click **"Add Customer"** to register a new user.
4. Click **"Create Order"** to assign a new product to a customer.
5. Use the **"Update Status"** button in the Orders view to trigger automated workflows.
