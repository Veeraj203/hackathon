import React, { useState } from 'react';
import { Sparkles, Send, Copy, RefreshCcw } from 'lucide-react';
import { motion } from 'framer-motion';

const AIMessageGenerator = ({ order, status }) => {
  const [message, setMessage] = useState('');
  const [generating, setGenerating] = useState(false);

  const generateResponse = () => {
    setGenerating(true);
    // Simulate AI Generation based on status
    setTimeout(() => {
      const templates = {
        pending: `Hi there! We've received your order #${order.id}. We're currently processing it and will let you know as soon as it's ready for shipment. Thanks for choosing Zenith!`,
        completed: `Great news! Your order #${order.id} has been fully processed and is now complete. We hope you love your purchase. If you have any questions, feel free to reach out!`,
        processing: `Order #${order.id} update: We're currently picking and packing your items. Expect a shipping confirmation very soon!`
      };
      setMessage(templates[status] || `Hello, regarding your order #${order.id}...`);
      setGenerating(false);
    }, 1200);
  };

  return (
    <div className="glass-card p-6 mt-4 bg-indigo-500/5 border-indigo-500/20">
      <div className="flex items-center gap-2 text-indigo-400 mb-4">
        <Sparkles size={18} />
        <h5 className="font-bold">Agentic Assistant</h5>
      </div>

      {!message ? (
        <button 
          onClick={generateResponse}
          disabled={generating}
          className="w-full py-4 border-2 border-dashed border-indigo-500/30 rounded-xl text-slate-400 hover:text-indigo-400 hover:border-indigo-500/50 transition-all flex items-center justify-center gap-2"
        >
          {generating ? <RefreshCcw className="animate-spin" size={20} /> : <Sparkles size={20} />}
          {generating ? 'Analyzing Order Data...' : 'Generate Customer Update'}
        </button>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-4"
        >
          <div className="bg-white/5 p-4 rounded-lg text-sm leading-relaxed border border-white/10">
            {message}
          </div>
          <div className="flex gap-2">
            <button className="flex-1 bg-indigo-600 hover:bg-indigo-500 py-2 rounded-lg flex items-center justify-center gap-2 text-sm transition-colors">
              <Send size={16} /> Send to Customer
            </button>
            <button 
              onClick={() => setMessage('')}
              className="px-4 py-2 glass-card hover:bg-white/10 rounded-lg text-sm transition-colors"
            >
              Reset
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default AIMessageGenerator;
