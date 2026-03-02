import React from 'react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="container" style={{ maxWidth: '600px' }}>
      <div style={{ textAlign: 'left' }}>
        <h1 style={{ color: '#2c3e50', marginBottom: '20px' }}>User Dashboard</h1>
        
        <div style={{ 
          background: '#f9f9f9', 
          padding: '20px', 
          borderRadius: '8px', 
          borderLeft: '5px solid #3498db' 
        }}>
          <h3>Account Information</h3>
          <hr style={{ margin: '15px 0', opacity: '0.2' }} />
          
          <p><strong>Email:</strong> {user?.email}</p>
          <p><strong>Account Status:</strong> <span style={{ color: 'green' }}>Active</span></p>
          <p><strong>Member Since:</strong> {new Date().toLocaleDateString()}</p>
        </div>

        <div style={{ marginTop: '30px' }}>
          <h4>Welcome back, {user?.email.split('@')[0]}!</h4>
          <p style={{ color: '#666' }}>
            This is your private area. You can only see this page because you are logged in.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;