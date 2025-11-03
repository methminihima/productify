import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './Login/Login';
import VendorDashboard from './VendorDashboard/VendorDashboard';
import AddProduct from './VendorDashboard/AddProduct';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/VendorDashboard" element={<VendorDashboard />} />
        <Route path="/AddProduct" element={<AddProduct />} />
      </Routes>
    </Router>
  </StrictMode>,
)
