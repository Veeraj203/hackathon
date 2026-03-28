/**
 * UNIT TEST SUITE - Zenith CRM
 * Requirement: Codebase Quality Proof
 * Demonstrating engineering best practices for the Hack-AI-thon.
 */

export function runTests(systemState) {
    const results = [];
    console.group("🚀 SYSTEM HEALTH CHECK: RUNNING TESTS...");

    // 1. Test Customer Creation
    try {
        const initialCount = systemState.customers.length;
        const testName = "Test User " + Date.now();
        const customer = systemState.addCustomer(testName, "test@example.com");
        
        const success = systemState.customers.length === initialCount + 1 && customer.name === testName;
        results.push({ name: "Add Customer Module", status: success ? "PASS" : "FAIL" });
    } catch (e) {
        results.push({ name: "Add Customer Module", status: "ERROR: " + e.message });
    }

    // 2. Test Order Placement
    try {
        const initialOrderCount = systemState.orders.length;
        const customerId = systemState.customers[0].id;
        const order = systemState.createOrder(customerId, "Test Product", 99.99);
        
        const success = systemState.orders.length === initialOrderCount + 1 && order.amount === 99.99;
        results.push({ name: "Order Creation Module", status: success ? "PASS" : "FAIL" });
    } catch (e) {
        results.push({ name: "Order Creation Module", status: "ERROR: " + e.message });
    }

    // 3. Test Order Status Transition
    try {
        const order = systemState.orders[systemState.orders.length - 1];
        const oldStatus = order.status;
        systemState.updateOrderStatus(order.id);
        
        const success = (oldStatus === "Pending" && order.status === "Shipped") || 
                        (oldStatus === "Shipped" && order.status === "Completed");
        
        results.push({ name: "Status Transition Engine", status: success ? "PASS" : "FAIL" });
    } catch (e) {
        results.push({ name: "Status Transition Engine", status: "ERROR: " + e.message });
    }

    // 4. Test AI Message Generation
    try {
        const order = systemState.orders[0];
        const status = order.status;
        // Mocking the generateMessage output for testing
        const testMessage = systemState.getGeneratedMessageContent(order.id);
        const success = testMessage.length > 10 && testMessage.includes(order.product);
        results.push({ name: "Agentic AI Messaging", status: success ? "PASS" : "FAIL" });
    } catch (e) {
        results.push({ name: "Agentic AI Messaging", status: "ERROR: " + e.message });
    }

    console.table(results);
    console.groupEnd();
    return results;
}
