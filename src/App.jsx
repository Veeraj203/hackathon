import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, Users, ShoppingCart, BarChart3, Settings, 
  Plus, Search, Calendar, Layers, ArrowUpRight, User, Shield, 
  Bell, Globe, Database, RefreshCw, Clock, X, CheckCircle2, 
  ArrowRight, Video, Mail, CheckSquare, AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getCustomers, getOrders, createCustomer } from './services/api';
import axios from 'axios';

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showCustModal, setShowCustModal] = useState(false);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [customers, setCustomers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  // Form States
  const [newCustomer, setNewCustomer] = useState({ first_name: '', last_name: '', email: '', city: 'Mumbai' });
  const [newOrder, setNewOrder] = useState({ client_id: '', items: 'Enterprise Subscription', total: '999', status: 'pending' });

  const fetchData = async () => {
    try {
      const custData = await getCustomers();
      const orderData = await getOrders();
      setCustomers(custData || []);
      setOrders(orderData || []);
    } catch (err) { console.error("Sync Failure:", err); }
  };

  useEffect(() => { fetchData(); }, [activeTab]);

  const handleRegisterCustomer = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createCustomer(newCustomer);
      setIsSuccess(true);
      setNewCustomer({ first_name: '', last_name: '', email: '', city: 'Mumbai' });
      await fetchData();
      setTimeout(() => { setShowCustModal(false); setIsSuccess(false); }, 1800);
    } catch (err) { alert("Registration error."); }
    finally { setLoading(false); }
  };

  const handleRegisterOrder = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/orders', newOrder);
      setIsSuccess(true);
      setNewOrder({ client_id: '', items: 'Enterprise Subscription', total: '999', status: 'pending' });
      await fetchData();
      setTimeout(() => { setShowOrderModal(false); setIsSuccess(false); }, 1800);
    } catch (err) { alert("Order error."); }
    finally { setLoading(false); }
  };

  const getFullName = (item) => {
    if (item.name) return item.name;
    if (item.billing?.first_name) return `${item.billing.first_name} ${item.billing.last_name}`;
    return `${item.first_name || ''} ${item.last_name || ''}`.trim() || 'Record';
  };

  const getStatusClass = (status) => {
    const s = status?.toLowerCase();
    if (s === 'completed') return 'status-completed';
    if (s === 'pending') return 'status-pending';
    return 'status-processing';
  };

  return (
    <div className="dashboard-layout">
      <aside className="floating-sidebar">
        <div className="sidebar-logo">Zenith</div>
        <nav className="sidebar-nav">
          {[ 
            { id: 'dashboard', icon: LayoutDashboard, label: 'Control' }, 
            { id: 'customers', icon: Users, label: 'Customers' }, 
            { id: 'orders', icon: ShoppingCart, label: 'Orders' }, 
            { id: 'analytics', icon: BarChart3, label: 'Analytics' }, 
            { id: 'settings', icon: Settings, label: 'Settings' } 
          ].map((item) => (
            <button key={item.id} onClick={() => setActiveTab(item.id)} className={`nav-link ${activeTab === item.id ? 'active' : ''}`}><item.icon size={22} /><span className="link-text">{item.label}</span></button>
          ))}
        </nav>
      </aside>

      <main className="main-workspace">
        <header className="top-header">
          <div className="welcome-msg"><h1>Welcome Kilowatt Team</h1><p>Active Integration Workspace</p></div>
          <div style={{ display: 'flex', gap: '15px' }}>
            <div className="search-container"><Search size={18} color="var(--text-secondary)" /><input type="text" className="search-input" placeholder="Search entries..." /></div>
            <button className="action-btn btn-order" onClick={() => setShowOrderModal(true)}><ShoppingCart size={18} /> New Order</button>
            <button className="action-btn" onClick={() => setShowCustModal(true)}><Plus size={18} /> New Customer</button>
            <div className="avatar-circle" style={{ width: 44, height: 44, borderRadius: 14 }}></div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <section className="dashboard-grid">
                <div className="stat-card" style={{ padding: 20 }}><p className="stat-label">System Revenue</p><h2 className="stat-value">$143,624</h2></div>
                <div className="stat-card" style={{ padding: 20 }}><p className="stat-label">New Clients</p><h2 className="stat-value">54</h2><p style={{ color:'var(--accent-green)', fontSize:'0.75rem'}}>+15.7%</p></div>
                <div className="stat-card" style={{ padding: 20 }}><p className="stat-label">Invoices Overdue</p><h2 className="stat-value">6</h2><p style={{ color:'#EF4444', fontSize:'0.75rem'}}>+2.4%</p></div>
                <div className="stat-card" style={{ padding: 20 }}><p className="stat-label">Active Users</p><h2 className="stat-value">{customers.length}</h2></div>
              </section>

              <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr', gap: 25 }}>
                <div style={{ display:'flex', flexDirection:'column', gap:25 }}>
                  <div className="panel-card" style={{ padding: 25 }}>
                    <div className="panel-header"><h2>Recent Transactions</h2><button className="btn-secondary" onClick={() => setActiveTab('orders')}>All Sales</button></div>
                    <table className="data-table">
                      <thead><tr><th>ID</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead>
                      <tbody>{orders.slice(0, 3).map((o, i) => (<tr key={i}><td>#{o.id}</td><td><div className="avatar-stack"><div className="avatar-circle" style={{width:24, height:24}} /> {getFullName(o)}</div></td><td style={{ fontWeight: 700 }}>${o.total}</td><td><span className={`status-badge ${getStatusClass(o.status)}`}>{o.status}</span></td></tr>))}</tbody>
                    </table>
                  </div>

                  <div className="panel-card" style={{ padding: 25 }}>
                    <div className="panel-header"><h2>Recent Emails</h2><button className="btn-secondary">View inbox</button></div>
                    <div style={{ display:'flex', flexDirection:'column', gap:15 }}>
                      {[
                        { from: 'Hannah Morgan', subject: 'Meeting confirmed', time: '1:24 PM' },
                        { from: 'Megan Elias', subject: 'Update on marketing campaign', time: '12:50 PM' },
                        { from: 'Brandon Atkins', subject: 'Design 2.0 is about to launch!', time: 'Yesterday' }
                      ].map((email, i) => (
                        <div key={i} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'12px', background:'rgba(255,255,255,0.02)', borderRadius:12, border:'1px solid var(--glass-border)' }}>
                          <div style={{ display:'flex', gap:15, alignItems:'center' }}><div className="avatar-circle" style={{width:32, height:32}}/><div style={{fontSize:'0.85rem'}}><strong>{email.from}</strong><p style={{color:'var(--text-secondary)', fontSize:'0.75rem'}}>{email.subject}</p></div></div>
                          <span style={{ fontSize:'0.7rem', color:'var(--text-secondary)' }}>{email.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="right-panel" style={{ display:'flex', flexDirection:'column', gap:25 }}>
                  <div className="status-widget" style={{ padding: 25, margin: 0 }}>
                    <h4 style={{ marginBottom: 5 }}>Formation status</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>In progress</p>
                    <div className="progress-bar-container" style={{ margin: '15px 0' }}><div className="progress-fill" style={{ width: '65%' }} /></div>
                    <p style={{ fontSize:'0.75rem', color:'var(--text-secondary)', marginBottom:15 }}>Estimated processing 4-5 business days</p>
                    <button className="action-btn" style={{ width: '100%', background: '#111', border: '1px solid var(--glass-border)' }}>View status</button>
                  </div>

                  <div className="panel-card" style={{ padding: 25, margin:0 }}>
                    <h4 style={{ marginBottom: 20 }}>Your to-Do list</h4>
                    <div style={{ display:'flex', flexDirection:'column', gap:15 }}>
                      {[
                        { task: 'Run payroll', time: 'Mon Oct 4, 3:00 PM', icon: Clock },
                        { task: 'Review time-off request', time: 'Mon Oct 4, 3:30 PM', icon: User },
                        { task: 'Sign board resolution', time: 'Tue Oct 5, 2:00 PM', icon: Layers }
                      ].map((todo, i) => (
                        <div key={i} style={{ display:'flex', gap:15, alignItems:'center' }}>
                          <div style={{ width:36, height:36, borderRadius:10, background:'rgba(255,255,255,0.03)', display:'flex', alignItems:'center', justifyContent: 'center' }}><todo.icon size={16} color="var(--accent-purple)"/></div>
                          <div><p style={{fontSize:'0.85rem', fontWeight:600}}>{todo.task}</p><p style={{fontSize:'0.7rem', color:'var(--text-secondary)'}}>{todo.time}</p></div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="meet-widget" style={{ padding: 25 }}>
                    <div className="meet-header"><span className="meet-tag">Board Meeting</span></div>
                    <h4 style={{ fontSize: '1rem', margin: '10px 0 5px' }}>Feb 22 at 9:00 PM</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>Synchronize with the board collectors.</p>
                    <button className="btn-meet" onClick={() => window.open('https://meet.google.com/new', '_blank')}>
                      <Video size={18} /> Join Meeting
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'customers' && (
            <motion.div key="cust" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="panel-card">
              <div className="panel-header"><h2>Customer Directory</h2> <button className="btn-secondary" onClick={fetchData}><RefreshCw size={14} style={{ marginRight: 8 }} /> Sync Now</button></div>
              <table className="data-table">
                <thead><tr><th>Name</th><th>Email Address</th><th>Tier</th><th>City</th></tr></thead>
                <tbody>{customers.map((c, i) => (<tr key={i}><td><div className="avatar-stack"><div className="avatar-circle" /> {getFullName(c)}</div></td><td>{c.email}</td><td><span className="status-badge status-completed">Active</span></td><td>{c.city || 'Mumbai'}</td></tr>))}</tbody>
              </table>
            </motion.div>
          )}

          {activeTab === 'orders' && (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="panel-card">
              <div className="panel-header"><h2>Live Sales Queue</h2> <button className="btn-secondary" onClick={fetchData}><RefreshCw size={14} /> Refresh</button></div>
              <table className="data-table">
                <thead><tr><th>ID</th><th>Client</th><th>Items</th><th>Price</th></tr></thead>
                <tbody>{orders.map((o, i) => (<tr key={i}><td>#00{o.id}</td><td><div className="avatar-stack"><div className="avatar-circle" /> {getFullName(o)}</div></td><td>{o.items || 'API Sync'}</td><td style={{ fontWeight: 700, color: 'var(--accent-green)' }}>${o.total}</td></tr>))}</tbody>
              </table>
            </motion.div>
          )}

          {activeTab === 'analytics' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="panel-card">
              <div className="panel-header"><h2>Revenue Analytics</h2><div style={{ display:'flex', gap:10}}><Calendar size={18}/><span style={{fontSize:'0.85rem', color:'var(--text-secondary)'}}>Last 6 Months</span></div></div>
              <div style={{ height: 350, display: 'flex', alignItems: 'flex-end', gap: 20, padding: '40px 0' }}>
                {[30, 45, 25, 80, 55, 95, 40, 70, 85, 60, 100, 75].map((h, i) => (
                  <div key={i} style={{ flex: 1, position: 'relative', height: `${h}%` }}>
                    <motion.div initial={{ height: 0 }} animate={{ height: '100%' }} transition={{ delay: i * 0.05 }} style={{ width: '100%', height: '100%', background: 'linear-gradient(to top, var(--accent-purple), transparent)', borderRadius: '12px 12px 4px 4px', borderTop: '3px solid var(--accent-purple)', boxShadow: '0 0 15px rgba(139, 92, 246, 0.2)' }} />
                    <span style={{ position: 'absolute', bottom: -30, left: '50%', transform: 'translateX(-50%)', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>M{i+1}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="panel-card">
              <h2 style={{ marginBottom: 40 }}>System Configuration</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
                {[
                  { icon: Globe, label: 'Global Store Sync', desc: 'Real-time WooCommerce bridge', toggle: true },
                  { icon: Database, label: 'Supabase Engine', desc: 'Active primary storage', toggle: true },
                  { icon: Shield, label: 'Data Security', desc: 'End-to-end encryption', toggle: true },
                  { icon: Bell, label: 'Agentic Alerts', desc: 'A.I. notification layer', toggle: false },
                  { icon: Clock, label: 'Auto-Refresh', desc: '5min sync cycle', toggle: true },
                  { icon: Layers, label: 'Modules', desc: 'Inventory & Analytics', toggle: true }
                ].map((s, i) => (
                  <div key={i} className="stat-card" style={{ background: 'rgba(255,255,255,0.02)', position: 'relative', overflow: 'hidden', padding:20 }}>
                    <div style={{ width: 44, height: 44, background: '#000', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20, border: '1px solid var(--glass-border)' }}><s.icon size={22} color="var(--accent-purple)" /></div>
                    <h4 style={{ marginBottom: 5 }}>{s.label}</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 25 }}>{s.desc}</p>
                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                       <div style={{ width: 44, height: 22, background: s.toggle ? 'var(--accent-purple)' : '#222', borderRadius: 11, position: 'relative', cursor: 'pointer' }}>
                          <div style={{ width: 16, height: 16, background: 'white', borderRadius: '50%', position: 'absolute', top: 3, right: s.toggle ? 3 : 25, transition: '0.3s' }} />
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Global Modals */}
      <AnimatePresence>
        {showCustModal && (
          <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="modal-content" initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 30 }}>
              <button className="modal-close" onClick={() => { setShowCustModal(false); setIsSuccess(false); }}><X size={24} /></button>
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form key="f-cust" onSubmit={handleRegisterCustomer} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <h2 style={{ marginBottom: '2rem', fontSize: '1.8rem', textAlign: 'center' }}>New Client Entry</h2>
                    <div className="form-group"><label className="form-label">First Name</label><input type="text" className="form-input" placeholder="Mukesh" value={newCustomer.first_name} onChange={(e) => setNewCustomer({...newCustomer, first_name: e.target.value})} required /></div>
                    <div className="form-group"><label className="form-label">Email Address</label><input type="email" className="form-input" placeholder="mukesh@example.com" value={newCustomer.email} onChange={(e) => setNewCustomer({...newCustomer, email: e.target.value})} required /></div>
                    <div className="modal-actions"><button type="submit" className="action-btn-full" disabled={loading}>{loading ? 'Syncing...' : 'Register Customer'}</button></div>
                  </motion.form>
                ) : ( <SuccessView message="Registration Complete" /> )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
        {showOrderModal && (
          <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="modal-content" initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 30 }}>
              <button className="modal-close" onClick={() => { setShowOrderModal(false); setIsSuccess(false); }}><X size={24} /></button>
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form key="f-order" onSubmit={handleRegisterOrder} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <h2 style={{ marginBottom: '2rem', fontSize: '1.8rem', textAlign: 'center' }}>Finalize Transaction</h2>
                    <div className="form-group"><label className="form-label">Linked Client Account</label><select className="form-input" value={newOrder.client_id} onChange={(e) => setNewOrder({...newOrder, client_id: e.target.value})} required><option value="">Verify customer...</option>{customers.map(c => <option key={c.id} value={c.id}>{getFullName(c)}</option>)}</select></div>
                    <div className="form-group"><label className="form-label">Investment Amount ($)</label><input type="number" className="form-input" placeholder="999" value={newOrder.total} onChange={(e) => setNewOrder({...newOrder, total: e.target.value})} required /></div>
                    <div className="modal-actions"><button type="submit" className="action-btn-full" disabled={loading}>{loading ? 'Verifying...' : 'Authorize Bond'}</button></div>
                  </motion.form>
                ) : ( <SuccessView message="Transaction Authorized" /> )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const SuccessView = ({ message }) => (
  <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ textAlign: 'center', padding: '40px 0' }}>
    <div style={{ width: 80, height: 80, background: 'rgba(16, 185, 129, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 25px', border: '2px solid var(--accent-green)' }}><CheckCircle2 size={40} color="var(--accent-green)" /></div>
    <h2 style={{ marginBottom: 10 }}>{message}</h2>
    <p style={{ color: 'var(--text-secondary)' }}>System ledger synchronized.</p>
  </motion.div>
);

export default App;
