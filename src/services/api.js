import axios from 'axios';
import { supabase } from '../lib/supabase';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// GET: All Customers
export const getCustomers = async () => {
  try {
    const { data: dbCustomers, error } = await supabase
      .from('crm_customers')
      .select('*');

    if (error || !dbCustomers || dbCustomers.length === 0) {
      const response = await api.get('/customers');
      return response.data;
    }
    return dbCustomers;
  } catch (err) {
    const response = await api.get('/customers');
    return response.data;
  }
};

// GET: All Orders
export const getOrders = async () => {
  try {
    const { data: dbOrders, error } = await supabase
      .from('crm_orders')
      .select('*');

    if (error || !dbOrders || dbOrders.length === 0) {
      const response = await api.get('/orders');
      return response.data;
    }
    return dbOrders;
  } catch (err) {
    const response = await api.get('/orders');
    return response.data;
  }
};

export const updateOrderStatus = async (orderId, status) => {
  const response = await api.put(`/orders/${orderId}`, { status });
  return response.data;
};

// CREATE: Real Database Insertion
export const createCustomer = async (customerData) => {
  try {
    // 1. Try Supabase first
    const { data, error } = await supabase
      .from('crm_customers')
      .insert([customerData])
      .select();

    if (error) throw error;
    return data[0];
  } catch (err) {
    // 2. Fallback to server proxy if Supabase fails
    console.warn("Supabase insert failed, fallback to server.");
    const response = await api.post('/customers', customerData);
    return response.data;
  }
};
