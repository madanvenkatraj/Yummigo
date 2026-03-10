import React, { useState, useEffect } from "react";
import "./AddCategory.css";
import { assets } from "../../assets/assets";
import axios from "axios";
import { toast } from "react-toastify";
import { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";

const AddCategory = ({ url }) => {
  const navigate = useNavigate();
  const { token, admin } = useContext(StoreContext);
  const [image, setImage] = useState(false);
  const [data, setData] = useState({
    name: "",
    description: "",
  });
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
      toast.error("Category name is required");
      return;
    }

    if (!data.description || !data.description.trim()) {
      toast.error("Category description is required");
      return;
    }

    setLoading(true);
    
    try {
      let imageFilename = null; // Default no image
      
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

      // Create category with the uploaded image filename
      const categoryData = {
        name: data.name.trim(),
        description: data.description.trim(),
        image: imageFilename
      };

      const response = await axios.post(`${url}/api/categories`, categoryData, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.data.success) {
        toast.success("Category added successfully!");
        
        // Reset form
        setData({
          name: "",
          description: "",
        });
        setImage(false);
      } else {
        toast.error(response.data.message || "Failed to add category");
      }
    } catch (error) {
      console.error("Error adding category:", error);
      toast.error(error.response?.data?.message || "Failed to add category. Please try again.");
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
  }, [admin, token, navigate]);

  return (
    <div className="add-category">
      <form onSubmit={onSubmitHandler} className="flex-col">
        <div className="add-img-upload flex-col">
          <p>Upload category image (optional)</p>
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
        <div className="add-category-name flex-col">
          <p>Category name</p>
          <input
            onChange={onChangeHandler}
            value={data.name}
            type="text"
            name="name"
            placeholder="Type category name here"
            required
            disabled={loading}
          />
        </div>
        <div className="add-category-description flex-col">
          <p>Category description</p>
          <textarea
            onChange={onChangeHandler}
            value={data.description}
            name="description"
            rows="6"
            placeholder="Write category description here"
            required
            disabled={loading}
          ></textarea>
        </div>
        <button type="submit" className="add-btn" disabled={loading}>
          {loading ? "ADDING..." : "ADD"}
        </button>
      </form>
    </div>
  );
};

export default AddCategory;
