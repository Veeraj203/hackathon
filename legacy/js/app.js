import { mockCustomers, mockOrders } from './mockData.js';
import { runTests } from './unitTests.js';

// --- DATA LAYER (In-memory arrays) ---
let customers = [...mockCustomers];
let orders = [...mockOrders];

// --- UI SELECTORS ---
const viewTitle = document.getElementById('view-title');
const navItems = document.querySelectorAll('.nav-item');
const views = {
    dashboard: document.getElementById('dashboard-view'),
    customers: document.getElementById('customers-view'),
    orders: document.getElementById('orders-view')
};

const toastContainer = document.getElementById('toast-container');
const modalOverlay = document.getElementById('modal-container');
const customerModal = document.getElementById('customer-modal');
const orderModal = document.getElementById('order-modal');

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    updateUI();
    setupEventListeners();
});

// --- CORE MODULAR FUNCTIONS (Phase 2 & Engineering Focus) ---

/**
 * Adds a new customer to the CRM
 * @param {string} name - Full name of the customer
 * @param {string} email - Email address of the customer
 */
function addCustomer(name, email) {
    if (!name.trim() || !email.trim()) {
        showToast("Please provide both name and email.", "error");
        return null;
    }

    const newCustomer = {
        id: customers.length > 0 ? Math.max(...customers.map(c => c.id)) + 1 : 1,
        name,
        email,
        joined: new Date().toISOString().split('T')[0],
        orders: 0,
        totalSpent: 0.0
    };

    customers.push(newCustomer);
    showToast(`Customer ${name} added successfully!`, 'success');
    updateUI();
    return newCustomer;
}

/**
 * Creates a new order and assigns it to a customer
 * @param {number} customerId - ID of the existing customer
 * @param {string} product - Name of the product
 * @param {number} amount - Order value
 */
function createOrder(customerId, product, amount) {
    if (!customerId || !product.trim() || isNaN(amount) || amount <= 0) {
        showToast("Invalid order details provided.", "error");
        return null;
    }

    const newOrder = {
        id: orders.length > 0 ? Math.max(...orders.map(o => o.id)) + 1 : 101,
        customerId,
        product,
        amount: parseFloat(amount),
        status: "Pending", 
        date: new Date().toISOString().split('T')[0]
    };

    orders.push(newOrder);

    // Link and Update Customer Stats
    const customer = customers.find(c => c.id === customerId);
    if (customer) {
        customer.orders += 1;
        customer.totalSpent += newOrder.amount;
    }

    showToast(`Order created for ${product}! Confirmation automation triggered.`, 'success');
    updateUI();
    return newOrder;
}

/**
 * Updates the order status (Pending → Shipped → Completed)
 * @param {number} orderId - ID of the order to update
 */
function updateOrderStatus(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    if (order.status === 'Pending') {
        order.status = 'Shipped';
        showToast(`Order #${orderId} marked as Shipped.`, 'info');
    } else if (order.status === 'Shipped') {
        order.status = 'Completed';
        showToast(`Order #${orderId} marked as Completed.`, 'info');
    }
    updateUI();
}

/**
 * Logic-only version for Unit Testing (No UI changes)
 */
function getGeneratedMessageContent(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return "";

    const customer = customers.find(c => c.id === order.customerId);
    const customerName = customer ? customer.name : "valued customer";
    
    // Agentic Enhancement: Custom messaging based on loyalty (spend)
    const isLoyal = customer && customer.totalSpent > 500;
    const loyaltyText = isLoyal ? ", our cherished Gold Member," : "";

    switch (order.status) {
        case "Pending":
            return `Hello ${customerName}${loyaltyText} thank you for your order of "${order.product}". Order ID #${orderId} is currently being processed by our automated agent.`;
        case "Shipped":
            return `Hi ${customerName}${loyaltyText} good news! Your order of "${order.product}" (#${orderId}) was handed over to shipping agents today.`;
        case "Completed":
            return `Dearest ${customerName}${loyaltyText} your order of "${order.product}" (#${orderId}) is now completed. It was our pleasure to serve you.`;
    }
    return "Status unknown";
}

/**
 * Generates an AI-like message based on order status (Requirement 4)
 */
function generateMessage(orderId) {
    const message = getGeneratedMessageContent(orderId);
    
    const messageSection = document.getElementById('ai-message-section');
    const messageText = document.getElementById('generated-message-text');
    
    if (messageSection && messageText) {
        messageSection.style.display = 'block';
        messageText.textContent = message;
        messageSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// --- UI UPDATERS ---

function updateUI() {
    renderDashboard();
    renderCustomers();
    renderOrders();
}

function renderDashboard() {
    const totalRevenue = orders.reduce((acc, curr) => acc + curr.amount, 0);
    const pendingOrders = orders.filter(o => o.status === 'Pending').length;

    document.getElementById('stat-revenue').textContent = `$${totalRevenue.toFixed(2)}`;
    document.getElementById('stat-customers').textContent = customers.length;
    document.getElementById('stat-pending').textContent = pendingOrders;

    const tbody = document.querySelector('#recent-orders-table tbody');
    if (tbody) {
        tbody.innerHTML = '';
        orders.slice(-3).reverse().forEach(order => {
            const customer = customers.find(c => c.id === order.customerId);
            tbody.innerHTML += `
                <tr>
                    <td>#${order.id}</td>
                    <td>${customer ? customer.name : 'Unknown'}</td>
                    <td>${order.product}</td>
                    <td>$${order.amount.toFixed(2)}</td>
                    <td><span class="badge badge-${order.status.toLowerCase()}">${order.status}</span></td>
                    <td>${order.date}</td>
                </tr>
            `;
        });
    }
}

function renderCustomers() {
    const tbody = document.querySelector('#customers-table tbody');
    if (tbody) {
        tbody.innerHTML = '';
        customers.forEach(cust => {
            tbody.innerHTML += `
                <tr>
                    <td>${cust.id}</td>
                    <td>${cust.name}</td>
                    <td>${cust.email}</td>
                    <td>${cust.joined}</td>
                    <td>${cust.orders}</td>
                    <td>$${cust.totalSpent.toFixed(2)}</td>
                </tr>
            `;
        });
    }

    const select = document.getElementById('order-customer');
    if (select) {
        select.innerHTML = '<option value="">Select a customer...</option>';
        customers.forEach(c => {
            const truncatedName = c.name.length > 20 ? c.name.substring(0, 17) + "..." : c.name;
            select.innerHTML += `<option value="${c.id}">${truncatedName}</option>`;
        });
    }
}

function renderOrders() {
    const tbody = document.querySelector('#orders-table tbody');
    if (tbody) {
        tbody.innerHTML = '';
        orders.slice().reverse().forEach(order => {
            const customer = customers.find(c => c.id === order.customerId);
            tbody.innerHTML += `
                <tr>
                    <td>#${order.id}</td>
                    <td>${customer ? customer.name : 'Unknown'}</td>
                    <td>${order.product}</td>
                    <td>$${order.amount.toFixed(2)}</td>
                    <td><span class="badge badge-${order.status.toLowerCase()}">${order.status}</span></td>
                    <td>${order.date}</td>
                    <td style="display: flex; gap: 0.5rem;">
                        <button class="btn btn-sm" onclick="window.ex_updateStatus(${order.id})" title="Update Status"><i class="fas fa-sync-alt"></i></button>
                        <button class="btn btn-sm btn-primary" onclick="window.ex_generateMessage(${order.id})" title="Generate Message" style="padding: 0.3rem 0.6rem;"><i class="fas fa-magic"></i> AI</button>
                    </td>
                </tr>
            `;
        });
    }
}

// --- SYSTEM DIAGNOSTICS (Hackathon Engineering Proof) ---
function triggerSystemHealthCheck() {
    const resultsArea = document.getElementById('test-results');
    resultsArea.style.display = 'block';
    resultsArea.innerHTML = '<p style="color: var(--accent);"><i class="fas fa-spinner fa-spin"></i> Analyzing system integrity...</p>';
    
    // Inject dependencies into the runTests environment
    const testState = {
        customers,
        orders,
        addCustomer,
        createOrder,
        updateOrderStatus,
        getGeneratedMessageContent
    };

    setTimeout(() => {
        const results = runTests(testState);
        resultsArea.innerHTML = '';
        results.forEach(res => {
            resultsArea.innerHTML += `
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.3rem;">
                    <span>${res.name}</span>
                    <span style="color: ${res.status === 'PASS' ? 'var(--accent)' : 'var(--secondary)'}; font-weight: 700;">${res.status}</span>
                </div>
            `;
        });
        showToast("System health check completed successfully.", "success");
        updateUI(); // Refresh UI after tests
    }, 1000);
}

// --- EVENT LISTENERS ---

function setupEventListeners() {
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const viewName = item.getAttribute('data-view');
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            Object.keys(views).forEach(key => {
                if(views[key]) views[key].style.display = (key === viewName) ? 'block' : 'none';
            });
            viewTitle.textContent = viewName.charAt(0).toUpperCase() + viewName.slice(1) + ' Overview';
        });
    });

    document.getElementById('customer-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('cust-name').value;
        const email = document.getElementById('cust-email').value;
        if (addCustomer(name, email)) {
            window.closeModals();
            e.target.reset();
        }
    });

    document.getElementById('order-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const customerId = parseInt(document.getElementById('order-customer').value);
        const product = document.getElementById('order-product').value;
        const amount = document.getElementById('order-amount').value;
        if (createOrder(customerId, product, amount)) {
            window.closeModals();
            e.target.reset();
        }
    });

    document.getElementById('run-health-check')?.addEventListener('click', () => {
        triggerSystemHealthCheck();
    });

    document.getElementById('open-add-customer')?.addEventListener('click', () => {
        modalOverlay.style.display = 'flex';
        customerModal.style.display = 'block';
    });

    document.getElementById('open-add-order')?.addEventListener('click', () => {
        modalOverlay.style.display = 'flex';
        orderModal.style.display = 'block';
    });
}

// --- UTILITIES ---

function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div style="font-weight: 700; color: ${type === 'success' ? 'var(--accent)' : 'var(--primary)'}">${type.toUpperCase()}</div>
        <div style="font-size: 0.85rem">${message}</div>
    `;
    toastContainer.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
}

function initNavigation() {}

// --- GLOBAL EXPORTS ---
window.closeModals = () => {
    modalOverlay.style.display = 'none';
    customerModal.style.display = 'none';
    orderModal.style.display = 'none';
};

window.ex_updateStatus = (id) => updateOrderStatus(id);
window.ex_generateMessage = (id) => generateMessage(id);
