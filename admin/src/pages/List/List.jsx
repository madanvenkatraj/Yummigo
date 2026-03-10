import React, { useEffect, useState } from "react";
import "./List.css";
import axios from "axios";
import { toast } from "react-toastify";
import { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";

const List = ({ url }) => {
  const navigate = useNavigate();
  const { token, admin } = useContext(StoreContext);
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [updatingItem, setUpdatingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);

  const fetchList = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${url}/api/food/admin/list`);
      if (response.data.success) {
        setList(response.data.data);
      } else {
        toast.error("Failed to load food items");
      }
    } catch (error) {
      console.error("Error fetching food list:", error);
      toast.error("Failed to load food items");
    } finally {
      setLoading(false);
    }
  };

  const toggleAvailability = async (foodId, currentStatus) => {
    try {
      const response = await axios.post(
        `${url}/api/food/update`,
        { 
          id: foodId, 
          available: !currentStatus 
        },
        { 
          headers: { 
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          } 
        }
      );
      
      if (response.data.success) {
        toast.success(`Food item ${!currentStatus ? 'enabled' : 'disabled'} successfully`);
        await fetchList(); // Refresh the list
      } else {
        toast.error(response.data.message || "Failed to update food item");
      }
    } catch (error) {
      console.error("Error updating food item:", error);
      toast.error("Failed to update food item");
    }
  };

  const updatePrice = async (foodId, newPrice) => {
    setUpdatingItem(foodId);
    try {
      const response = await axios.post(
        `${url}/api/food/update`,
        { 
          id: foodId, 
          price: newPrice 
        },
        { 
          headers: { 
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          } 
        }
      );
      
      if (response.data.success) {
        toast.success(`Price updated successfully to ₹${newPrice}`);
        setEditingItem(null);
        await fetchList(); // Refresh the list
      } else {
        toast.error(response.data.message || "Failed to update price");
      }
    } catch (error) {
      console.error("Error updating price:", error);
      toast.error("Failed to update price");
    } finally {
      setUpdatingItem(null);
    }
  };

  const updateStockStatus = async (foodId, newStatus) => {
    setUpdatingItem(foodId);
    try {
      const response = await axios.post(
        `${url}/api/food/update`,
        { 
          id: foodId, 
          stockStatus: newStatus 
        },
        { 
          headers: { 
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          } 
        }
      );
      
      if (response.data.success) {
        toast.success(`Stock status updated to ${newStatus}`);
        await fetchList(); // Refresh the list
      } else {
        toast.error(response.data.message || "Failed to update stock status");
      }
    } catch (error) {
      console.error("Error updating stock status:", error);
      toast.error("Failed to update stock status");
    } finally {
      setUpdatingItem(null);
    }
  };

  const deleteFoodItem = async (foodId, foodName) => {
    // Show confirmation dialog
    const isConfirmed = window.confirm(`Are you sure you want to delete "${foodName}"? This action cannot be undone.`);
    
    if (!isConfirmed) {
      return;
    }

    setDeletingItem(foodId);
    try {
      const response = await axios.delete(
        `${url}/api/food/delete/${foodId}`,
        { 
          headers: { 
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          } 
        }
      );
      
      if (response.data.success) {
        toast.success(`"${foodName}" deleted successfully`);
        await fetchList(); // Refresh the list
      } else {
        toast.error(response.data.message || "Failed to delete food item");
      }
    } catch (error) {
      console.error("Error deleting food item:", error);
      toast.error("Failed to delete food item");
    } finally {
      setDeletingItem(null);
    }
  };

  useEffect(() => {
    if (!admin && !token) {
      toast.error("Please Login First");
      navigate("/");
      return;
    }
    fetchList();
  }, [admin, token, navigate, url]);

  if (loading) {
    return (
      <div className="list add flex-col">
        <p>All Food List</p>
        <div style={{ textAlign: 'center', padding: '20px' }}>
          Loading food items...
        </div>
      </div>
    );
  }

  return (
    <div className="list add flex-col">
      <p>All Food List</p>
      <div className="list-table">
        <div className="list-table-format title">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Stock Status</b>
          <b>Availability</b>
          <b>Actions</b>
        </div>
        {list.length === 0 ? (
          <div className="list-table-format" style={{ textAlign: 'center', padding: '20px' }}>
            <p>No food items found</p>
          </div>
        ) : (
          list.map((item, index) => {
            const isEditing = editingItem === item.id;
            const isUpdating = updatingItem === item.id;
            
            return (
              <div key={index} className="list-table-format">
                <div className="food-image">
                  <img 
                    src={item.image ? `${url}/images/${item.image}` : `${url}/images/food_1.png`} 
                    alt={item.name}
                    style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }}
                    onError={(e) => {
                      // Fallback to default image if the specified image fails to load
                      e.target.src = `${url}/images/food_1.png`;
                    }}
                  />
                </div>
                <div className="food-name">
                  <p>{item.name}</p>
                  <small style={{ color: '#666' }}>{item.description}</small>
                </div>
                <p>{item.category}</p>
                <div className="price-section">
                  {isEditing ? (
                    <div className="price-edit">
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        defaultValue={item.price}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            updatePrice(item.id, parseFloat(e.target.value));
                          }
                        }}
                        onBlur={(e) => {
                          if (e.target.value !== item.price.toString()) {
                            updatePrice(item.id, parseFloat(e.target.value));
                          } else {
                            setEditingItem(null);
                          }
                        }}
                        autoFocus
                        disabled={isUpdating}
                      />
                      <small>Press Enter or click outside to save</small>
                    </div>
                  ) : (
                    <div className="price-display" onClick={() => setEditingItem(item.id)}>
                      <p>₹{item.price}</p>
                      <small style={{ color: '#007bff', cursor: 'pointer' }}>Click to edit</small>
                    </div>
                  )}
                </div>
                <div className="stock-status">
                  <select
                    value={item.stockStatus || 'Available'}
                    onChange={(e) => updateStockStatus(item.id, e.target.value)}
                    disabled={isUpdating}
                    style={{
                      padding: '5px',
                      borderRadius: '4px',
                      border: '1px solid #ddd',
                      backgroundColor: item.stockStatus === 'Available' ? '#d4edda' : '#f8d7da',
                      color: item.stockStatus === 'Available' ? '#155724' : '#721c24'
                    }}
                  >
                    <option value="Available">Available</option>
                    <option value="Out of Stock">Out of Stock</option>
                  </select>
                </div>
                <div className="availability-status">
                  <span style={{ 
                    color: item.available ? '#28a745' : '#dc3545',
                    fontWeight: 'bold',
                    fontSize: '12px'
                  }}>
                    {item.available ? '✅ Active' : '❌ Inactive'}
                  </span>
                </div>
                <div className="actions">
                  <button 
                    onClick={() => toggleAvailability(item.id, item.available)} 
                    className="action-btn"
                    disabled={isUpdating || deletingItem === item.id}
                    style={{
                      background: item.available ? '#dc3545' : '#28a745',
                      color: 'white',
                      border: 'none',
                      padding: '8px 12px',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '12px',
                      marginRight: '5px'
                    }}
                  >
                    {item.available ? 'Disable' : 'Enable'}
                  </button>
                  <button 
                    onClick={() => deleteFoodItem(item.id, item.name)} 
                    className="action-btn"
                    disabled={isUpdating || deletingItem === item.id}
                    style={{
                      background: '#dc3545',
                      color: 'white',
                      border: 'none',
                      padding: '8px 12px',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '12px',
                      marginRight: '5px'
                    }}
                  >
                    {deletingItem === item.id ? 'Deleting...' : 'Delete'}
                  </button>
                  {(isUpdating || deletingItem === item.id) && (
                    <span style={{ fontSize: '12px', color: '#666' }}>
                      {isUpdating ? 'Updating...' : 'Deleting...'}
                    </span>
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

export default List;
