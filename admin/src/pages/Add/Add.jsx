import React, { useState } from "react";
import "./Add.css";
import { assets } from "../../assets/assets";
import axios from "axios";
import { toast } from "react-toastify";
import { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import { useEffect } from "react";
import {useNavigate } from "react-router-dom";

const Add = ({url}) => {
  const navigate=useNavigate();
  const {token,admin} = useContext(StoreContext);
  const [image, setImage] = useState(false);
  const [data, setData] = useState({
    name: "",
    description: "",
    price: "",
    category: "Pizza",
  });
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData((data) => ({ ...data, [name]: value }));
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    
    if (!token) {
      toast.error("Please login first");
      return;
    }

    // Validate required fields
    if (!data.name || !data.name.trim()) {
      toast.error("Product name is required");
      return;
    }

    if (!data.description || !data.description.trim()) {
      toast.error("Product description is required");
      return;
    }

    if (!data.price || data.price <= 0) {
      toast.error("Valid price is required");
      return;
    }

    if (!data.category) {
      toast.error("Product category is required");
      return;
    }

    setLoading(true);
    
    try {
      let imageFilename = "food_1.png"; // Default image
      
      // Upload image if selected
      if (image) {
        const formData = new FormData();
        formData.append('image', image);
        
        try {
          const uploadResponse = await axios.post(`${url}/api/food/upload-image`, formData, {
            headers: {
              'Content-Type': 'multipart/form-data',
              'Authorization': `Bearer ${token}`
            }
          });
          
          if (uploadResponse.data.success) {
            imageFilename = uploadResponse.data.filename;
            toast.success("Image uploaded successfully!");
          } else {
            toast.error("Failed to upload image: " + uploadResponse.data.message);
            setLoading(false);
            return;
          }
        } catch (error) {
          toast.error("Failed to upload image: " + (error.response?.data?.message || error.message));
          setLoading(false);
          return;
        }
      }

      // Create food item with the uploaded image filename
      const foodItem = {
        name: data.name,
        description: data.description,
        price: Number(data.price),
        image: imageFilename,
        category: data.category,
        available: true
      };

      const response = await axios.post(`${url}/api/food/add`, foodItem, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.data.success) {
        toast.success("Food item added successfully!");
        
        // Reset form
        setData({
          name: "",
          description: "",
          price: "",
          category: categories.length > 0 ? categories[0].name : "Pizza",
        });
        setImage(false);
      } else {
        toast.error(response.data.message || "Failed to add food item");
      }
    } catch (error) {
      console.error("Error adding food item:", error);
      toast.error(error.response?.data?.message || "Failed to add food item. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!admin && !token) {
      toast.error("Please Login First");
      navigate("/");
      return;
    }
    
    // Load categories from backend
    const loadCategories = async () => {
      try {
        const response = await axios.get(`${url}/api/categories`);
        if (response.data.success) {
          setCategories(response.data.data);
          // Set default category if available
          if (response.data.data.length > 0 && !data.category) {
            setData(prev => ({ ...prev, category: response.data.data[0].name }));
          }
        }
      } catch (error) {
        console.error("Error loading categories:", error);
        toast.error("Failed to load categories");
      }
    };
    
    loadCategories();
  }, [admin, token, navigate, url]);

  return (
    <div className="add">
      <form onSubmit={onSubmitHandler} className="flex-col">
        <div className="add-img-upload flex-col">
          <p>Upload image</p>
          <label htmlFor="image">
            <img
              src={image ? URL.createObjectURL(image) : assets.upload_area}
              alt=""
              style={{ 
                maxWidth: '200px', 
                maxHeight: '200px', 
                objectFit: 'cover',
                border: image ? '2px solid #4CAF50' : 'none'
              }}
            />
          </label>
          <input
            onChange={(e) => {
              const file = e.target.files[0];
              if (file) {
                // Validate file type
                if (!file.type.startsWith('image/')) {
                  toast.error("Please select an image file");
                  return;
                }
                // Validate file size (max 5MB)
                if (file.size > 5 * 1024 * 1024) {
                  toast.error("Image size should be less than 5MB");
                  return;
                }
                setImage(file);
                toast.success("Image selected successfully!");
              }
            }}
            type="file"
            id="image"
            hidden
            accept="image/*"
            disabled={loading}
          />
          {image && (
            <p style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
              Selected: {image.name} ({(image.size / 1024).toFixed(1)} KB)
            </p>
          )}
        </div>
        <div className="add-product-name flex-col">
          <p>Product name</p>
          <input
            onChange={onChangeHandler}
            value={data.name}
            type="text"
            name="name"
            placeholder="Type here"
            required
            disabled={loading}
          />
        </div>
        <div className="add-product-description flex-col">
          <p>Product description</p>
          <textarea
            onChange={onChangeHandler}
            value={data.description}
            name="description"
            rows="6"
            placeholder="Write content here"
            required
            disabled={loading}
          ></textarea>
        </div>
        <div className="add-category-price">
          <div className="add-category flex-col">
            <p>Product category</p>
            {categories.length === 0 ? (
              <div style={{color: 'red'}}>Loading categories...</div>
            ) : (
            <select
              name="category"
              required
              onChange={onChangeHandler}
              value={data.category}
              disabled={loading}
            >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.name}>{cat.name}</option>
                ))}
            </select>
            )}
          </div>
          <div className="add-price flex-col">
            <p>Product price</p>
            <input
              onChange={onChangeHandler}
              value={data.price}
              type="Number"
              name="price"
              placeholder="₹"
              required
              disabled={loading}
              min="0"
              step="0.01"
            />
          </div>
        </div>
        <button type="submit" className="add-btn" disabled={loading}>
          {loading ? "ADDING..." : "ADD"}
        </button>
      </form>
    </div>
  );
};

export default Add;
