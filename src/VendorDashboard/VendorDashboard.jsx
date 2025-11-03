import React from 'react';
import { useNavigate } from 'react-router-dom';
import './VendorDashboard.css';

const VendorDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="vendor-dashboard">
      <header className="dashboard-header">
        <h1>Vendor Dashboard</h1>
        <p>Welcome to management portal</p>
      </header>
      <main className="dashboard-main">
        <div className="dashboard-section">
          <h2>Product Management</h2>
          <div className="dashboard-buttons">
            <button className="dashboard-btn" onClick={() => navigate('/AddProduct')}>Add Product</button>
            <button className="dashboard-btn">Update Product</button>
            <button className="dashboard-btn">Delete Product</button>
            <button className="dashboard-btn">View Products</button>
          </div>
        </div>
        <div className="dashboard-section">
          <h2>Analytics</h2>
          <p>Analyze your sales trends and product performance.</p>
          <button className="dashboard-btn">Analyze Sales</button>
        </div>
      </main>
      <footer className="dashboard-footer">
        <p>&copy; 2025 Vendor Dashboard. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default VendorDashboard;