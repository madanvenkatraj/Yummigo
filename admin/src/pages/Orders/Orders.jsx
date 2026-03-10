import React from "react";
import "./Orders.css";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useEffect } from "react";
import { assets } from "../../assets/assets";
import { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";

const Orders = ({ url }) => {
  const navigate = useNavigate();
  const { token, admin } = useContext(StoreContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchAllOrder = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${url}/api/order/list`, {
        headers: { 
          'Authorization': token,
          'Content-Type': 'application/json'
        },
      });
      if (response.data.success) {
        setOrders(response.data.data);
        setLastUpdated(new Date());
      } else {
        toast.error("Failed to load orders");
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
      toast.error("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  const statusHandler = async (event, orderId) => {
    try {
      const response = await axios.post(
        `${url}/api/order/update`,
        {
          orderId: orderId.toString(),
          status: event.target.value,
        },
        { 
          headers: { 
            'Authorization': token,
            'Content-Type': 'application/json'
          } 
        }
      );
      if (response.data.success) {
        toast.success(response.data.message);
        await fetchAllOrder();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error("Error updating order status:", error);
      toast.error("Failed to update order status");
    }
  };

  useEffect(() => {
    if (!admin && !token) {
      toast.error("Please Login First");
      navigate("/");
      return;
    }
    
    // Initial fetch
    fetchAllOrder();
    
    // Auto-refresh every 15 seconds to catch user cancellations/deletions
    const interval = setInterval(() => {
      fetchAllOrder();
    }, 15000); // Refresh every 15 seconds

    return () => clearInterval(interval);
  }, [admin, token, navigate, url]);

  // Function to format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="order add">
        <h3>Order Page</h3>
        <div style={{ textAlign: 'center', padding: '20px' }}>
          Loading orders...
        </div>
      </div>
    );
  }

  return (
    <div className="order add">
      <div className="order-header">
        <h3>Order Page</h3>
        <small style={{ color: '#666', display: 'block', marginBottom: '10px' }}>
          Note: Cancelled orders are automatically hidden from this view
        </small>
        <div className="order-controls">
          <button 
            onClick={fetchAllOrder} 
            disabled={loading}
            className="refresh-btn"
          >
            {loading ? "Refreshing..." : "🔄 Refresh"}
          </button>
          {lastUpdated && (
            <small className="last-updated">
              Last updated: {lastUpdated.toLocaleTimeString()}
            </small>
          )}
        </div>
      </div>
      
      <div className="order-list">
        {orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <p>No active orders found</p>
            <small>Cancelled orders are hidden from this view</small>
          </div>
        ) : (
          orders.map((order, index) => (
            <div key={index} className="order-item">
              <div className="order-header-section">
              <img src={assets.parcel_icon} alt="" />
                <div className="order-number-section">
                  <h4 className="order-number">Order #{order.id}</h4>
                  <span className="order-date">Placed on {formatDate(order.orderDate)}</span>
                </div>
                <div className="order-amount-section">
                  <span className="order-amount">₹{order.amount}.00</span>
                </div>
              </div>
              
              <div className="order-details-section">
                <div className="order-items-section">
                  <h5>Order Items:</h5>
                  <p className="order-items-list">
                  {order.items.map((item, index) => {
                    if (index === order.items.length - 1) {
                      return item.name + " X " + item.quantity;
                    } else {
                        return item.name + " X " + item.quantity + ", ";
                    }
                  })}
                </p>
                </div>
                
                <div className="delivery-info-section">
                  <h5>🚚 Delivery Information:</h5>
                  <div className="customer-details">
                    <div className="customer-name">
                      <strong>Customer Name:</strong>
                      <span>{order.customerName || 'N/A'}</span>
                    </div>
                    <div className="customer-phone">
                      <strong>Phone Number:</strong>
                      <span>{order.phoneNumber || 'N/A'}</span>
                    </div>
                    <div className="customer-id">
                      <strong>Customer ID:</strong>
                      <span>{order.userId}</span>
                    </div>
                  </div>
                  <div className="delivery-address-details">
                    <h6>📍 Complete Address:</h6>
                    <div className="address-grid">
                      <div className="address-item">
                        <strong>Street:</strong>
                        <span>{order.street || 'N/A'}</span>
                      </div>
                      <div className="address-item">
                        <strong>City:</strong>
                        <span>{order.city || 'N/A'}</span>
                      </div>
                      <div className="address-item">
                        <strong>State:</strong>
                        <span>{order.state || 'N/A'}</span>
                      </div>
                      <div className="address-item">
                        <strong>ZIP/PIN Code:</strong>
                        <span>{order.zipCode || 'N/A'}</span>
                      </div>
                      <div className="address-item">
                        <strong>Country:</strong>
                        <span>{order.country || 'N/A'}</span>
                      </div>
                    </div>
                    <div className="full-address">
                      <strong>Full Address:</strong>
                    <p>{order.address}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="order-actions-section">
                <div className="order-status-control">
                  <label htmlFor={`status-${order.id}`}>Update Status:</label>
                <select
                    id={`status-${order.id}`}
                  onChange={(event) => statusHandler(event, order.id)}
                  value={order.status}
                  className="order-status-select"
                >
                    <option value="Pending">⏳ Pending</option>
                    <option value="Processing">👨‍🍳 Processing</option>
                    <option value="Out for delivery">🚚 Out for delivery</option>
                    <option value="Delivered">✅ Delivered</option>
                    <option value="Cancelled">❌ Cancelled</option>
                </select>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Orders;
