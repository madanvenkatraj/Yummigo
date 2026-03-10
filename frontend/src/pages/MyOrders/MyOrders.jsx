import React, { useContext, useEffect, useState } from "react";
import "./MyOrders.css";
import { StoreContext } from "../../context/StoreContext";
import axios from "axios";
import { assets } from "../../assets/assets";
import { toast } from "react-toastify";

const MyOrders = () => {
  const { url, token } = useContext(StoreContext);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [cancellingOrder, setCancellingOrder] = useState(null);
  const [deletingOrder, setDeletingOrder] = useState(null);

  const fetchOrders = async () => {
    if (!token) return;
    
    setLoading(true);
    try {
      const response = await axios.post(
        url + "/api/order/userorders",
        {},
        { headers: { token } }
      );
      if (response.data.success) {
        setData(response.data.data);
        setLastUpdated(new Date());
        toast.success("Orders refreshed successfully!");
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

  const cancelOrder = async (orderId) => {
    if (!token) {
      toast.error("Please login first");
      return;
    }

    setCancellingOrder(orderId);
    try {
      const response = await axios.post(
        url + "/api/order/cancel",
        { orderId: orderId },
        { headers: { token } }
      );
      
      if (response.data.success) {
        toast.success("Order cancelled successfully!");
        await fetchOrders(); // Refresh orders after cancellation
      } else {
        toast.error(response.data.message || "Failed to cancel order");
      }
    } catch (error) {
      console.error("Error cancelling order:", error);
      if (error.response) {
        toast.error(error.response.data?.message || "Failed to cancel order");
      } else {
        toast.error("Network error. Please try again.");
      }
    } finally {
      setCancellingOrder(null);
    }
  };

  const deleteOrder = async (orderId) => {
    if (!token) {
      toast.error("Please login first");
      return;
    }

    // Show confirmation dialog
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this order? This action cannot be undone."
    );
    
    if (!confirmed) {
      return;
    }

    setDeletingOrder(orderId);
    try {
      const response = await axios.delete(
        url + "/api/order/delete",
        { 
          data: { orderId: orderId },
          headers: { token } 
        }
      );
      
      if (response.data.success) {
        toast.success("Order permanently deleted!");
        await fetchOrders(); // Refresh orders after deletion
      } else {
        toast.error(response.data.message || "Failed to delete order");
      }
    } catch (error) {
      console.error("Error deleting order:", error);
      if (error.response) {
        toast.error(error.response.data?.message || "Failed to delete order");
      } else {
        toast.error("Network error. Please try again.");
      }
    } finally {
      setDeletingOrder(null);
    }
  };

  // Auto-refresh orders every 30 seconds
  useEffect(() => {
    if (token) {
      fetchOrders();
      
      const interval = setInterval(() => {
        fetchOrders();
      }, 30000); // Refresh every 30 seconds

      return () => clearInterval(interval);
    }
  }, [token]);

  // Function to get status color
  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'pending':
        return '#ffa500'; // Orange
      case 'processing':
        return '#007bff'; // Blue
      case 'out for delivery':
        return '#28a745'; // Green
      case 'delivered':
        return '#28a745'; // Green
      case 'cancelled':
        return '#dc3545'; // Red
      default:
        return '#6c757d'; // Gray
    }
  };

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

  return (
    <div className="my-orders">
      <div className="my-orders-header">
        <h2>My Orders</h2>
        <div className="my-orders-controls">
          <button 
            onClick={fetchOrders} 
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
      
      <div className="container">
        {data.length === 0 ? (
          <div className="no-orders">
            <p>No orders found</p>
            <small>Your order history will appear here</small>
          </div>
        ) : (
          data.map((order, index) => {
            const canCancel = order.status.toLowerCase() === 'pending';
            const canDelete = order.status.toLowerCase() === 'pending' || order.status.toLowerCase() === 'cancelled';
            const isCancelling = cancellingOrder === order.id;
            const isDeleting = deletingOrder === order.id;
            
            return (
              <div key={index} className="my-orders-order">
                <div className="order-header">
                  <img src={assets.parcel_icon} alt="" />
                  <div className="order-info">
                    <h4>Order Summary</h4>
                    <p className="order-date">
                      {formatDate(order.orderDate)}
                    </p>
                  </div>
                </div>
                
                <div className="order-items">
                  <div className="order-items-chips">
                    {order.items.map((item, index) => (
                      <span key={index} className="order-item-chip">
                        <strong>{item.name}</strong>
                        <span className="qty"> × {item.quantity}</span>
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="order-details">
                  <div className="order-amount">
                    <span>Total Amount:</span>
                    <strong>₹{order.amount}.00</strong>
                  </div>
                  <div className="order-items-count">
                    <span>Items:</span>
                    <strong>{order.items.length}</strong>
                  </div>
                  <div className="order-address">
                    <span>Delivery Address:</span>
                    <p>{order.address}</p>
                  </div>
                </div>
                
                <div className="order-status">
                  <span>&#x25cf;</span>
                  <b style={{ color: getStatusColor(order.status) }}>
                    {order.status}
                  </b>
                </div>
                
                <div className="order-actions">
                  <button 
                    onClick={fetchOrders}
                    disabled={loading}
                    className="track-btn"
                  >
                    {loading ? "Updating..." : "Track Order"}
                  </button>
                  
                  {canCancel && (
                    <button 
                      onClick={() => cancelOrder(order.id)}
                      disabled={isCancelling}
                      className="cancel-btn"
                    >
                      {isCancelling ? "Cancelling..." : "❌ Cancel Order"}
                    </button>
                  )}
                  
                  {canDelete && (
                    <button 
                      onClick={() => deleteOrder(order.id)}
                      disabled={isDeleting}
                      className="delete-btn"
                    >
                      {isDeleting ? "Deleting..." : "🗑️ Delete Permanently"}
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default MyOrders;
