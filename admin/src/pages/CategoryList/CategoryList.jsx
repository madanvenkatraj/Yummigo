import React, { useState, useEffect } from "react";
import "./CategoryList.css";
import axios from "axios";
import { toast } from "react-toastify";
import { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";

const CategoryList = ({ url }) => {
  const navigate = useNavigate();
  const { token, admin } = useContext(StoreContext);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deletingCategory, setDeletingCategory] = useState(null);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${url}/api/categories`);
      if (response.data.success) {
        setCategories(response.data.data);
      } else {
        toast.error("Failed to load categories");
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
      toast.error("Failed to load categories");
    } finally {
      setLoading(false);
    }
  };

  const deleteCategory = async (categoryId, categoryName) => {
    if (!window.confirm(`Are you sure you want to delete the category "${categoryName}"? This action cannot be undone.`)) {
      return;
    }

    setDeletingCategory(categoryId);
    try {
      const response = await axios.delete(`${url}/api/categories/${categoryId}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (response.data.success) {
        toast.success(`Category "${categoryName}" deleted successfully`);
        await fetchCategories(); // Refresh the list
      } else {
        toast.error(response.data.message || "Failed to delete category");
      }
    } catch (error) {
      console.error("Error deleting category:", error);
      toast.error(error.response?.data?.message || "Failed to delete category");
    } finally {
      setDeletingCategory(null);
    }
  };

  const editCategory = (categoryId) => {
    navigate(`/edit-category/${categoryId}`);
  };

  useEffect(() => {
    if (!admin && !token) {
      toast.error("Please Login First");
      navigate("/");
      return;
    }
    
    fetchCategories();
  }, [admin, token, navigate, url]);

  if (loading) {
    return (
      <div className="category-list">
        <h2>Category Management</h2>
        <div className="loading">Loading categories...</div>
      </div>
    );
  }

  return (
    <div className="category-list">
      <div className="category-header">
        <h2>Category Management</h2>
        <button 
          className="add-category-btn"
          onClick={() => navigate('/add-category')}
        >
          + Add New Category
        </button>
      </div>

      {categories.length === 0 ? (
        <div className="no-categories">
          <p>No categories found. Create your first category!</p>
          <button 
            className="add-category-btn"
            onClick={() => navigate('/add-category')}
          >
            Add Category
          </button>
        </div>
      ) : (
        <div className="categories-grid">
          {categories.map((category) => (
            <div key={category.id} className="category-card">
              <div className="category-image">
                {category.image ? (
                  <img 
                    src={`${url}/images/${category.image}`} 
                    alt={category.name}
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                ) : null}
                <div className="no-image" style={{ display: category.image ? 'none' : 'flex' }}>
                  <span>No Image</span>
                </div>
              </div>
              
              <div className="category-info">
                <h3>{category.name}</h3>
                <p className="category-description">
                  {category.description || "No description available"}
                </p>
                <div className="category-actions">
                  <button 
                    className="edit-btn"
                    onClick={() => editCategory(category.id)}
                  >
                    Edit
                  </button>
                  <button 
                    className="delete-btn"
                    onClick={() => deleteCategory(category.id, category.name)}
                    disabled={deletingCategory === category.id}
                  >
                    {deletingCategory === category.id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryList;
