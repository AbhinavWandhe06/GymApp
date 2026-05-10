import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

const SupabaseTest: React.FC = () => {
  const [status, setStatus] = useState<'checking' | 'connected' | 'error'>('checking');
  const [message, setMessage] = useState('Checking connection...');

  useEffect(() => {
    const test = async () => {
      try {
        const { error } = await supabase.from('_dummy_test_').select('*').limit(1);
        // If we get a "relation does not exist" error, the connection IS working — we just don't have that table
        // If we get an auth/network error, connection is broken
        if (error && (error.code === '42P01' || error.code === 'PGRST116' || error.message.includes('does not exist'))) {
          setStatus('connected');
          setMessage('✅ Supabase is connected! (Table not found is expected for this test)');
        } else if (error) {
          setStatus('error');
          setMessage(`❌ Connection failed: ${error.message}`);
        } else {
          setStatus('connected');
          setMessage('✅ Supabase is fully connected!');
        }
      } catch (err: any) {
        setStatus('error');
        setMessage(`❌ Network error: ${err.message}`);
      }
    };
    test();
  }, []);

  return (
    <div style={{ padding: '20px', background: status === 'connected' ? '#1a2e00' : status === 'error' ? '#2e0000' : '#1e2020', borderRadius: '12px', border: `1px solid ${status === 'connected' ? '#c3f400' : status === 'error' ? '#ff4444' : '#444'}`, margin: '20px', color: '#fff', fontFamily: 'Inter, sans-serif', fontSize: '14px' }}>
      <strong>Supabase Status:</strong> {message}
    </div>
  );
};

export default SupabaseTest;
