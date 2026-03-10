import React, { useState, useEffect } from "react";
import "./EditCategory.css";
import { assets } from "../../assets/assets";
import axios from "axios";
import { toast } from "react-toastify";
import { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate, useParams } from "react-router-dom";

const EditCategory = ({ url }) => {
  const navigate = useNavigate();
  const { categoryId } = useParams();
  const { token, admin } = useContext(StoreContext);
  const [image, setImage] = useState(false);
  const [currentImage, setCurrentImage] = useState("");
  const [data, setData] = useState({
    name: "",
    description: "",
  });
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData((data) => ({ ...data, [name]: value }));
  };

  const fetchCategory = async () => {
    try {
      const response = await axios.get(`${url}/api/categories/${categoryId}`);
      if (response.data.success) {
        const category = response.data.data;
        setData({
          name: category.name || "",
          description: category.description || "",
        });
        setCurrentImage(category.image || "");
      } else {
        toast.error("Failed to load category");
        navigate('/category-list');
      }
    } catch (error) {
      console.error("Error fetching category:", error);
      toast.error("Failed to load category");
      navigate('/category-list');
    } finally {
      setInitialLoading(false);
    }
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
      let imageFilename = currentImage; // Keep current image if no new image uploaded
      
      // Upload new image if selected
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

      // Update category with the uploaded image filename
      const categoryData = {
        name: data.name.trim(),
        description: data.description.trim(),
        image: imageFilename
      };

      const response = await axios.put(`${url}/api/categories/${categoryId}`, categoryData, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.data.success) {
        toast.success("Category updated successfully!");
        navigate('/category-list');
      } else {
        toast.error(response.data.message || "Failed to update category");
      }
    } catch (error) {
      console.error("Error updating category:", error);
      toast.error(error.response?.data?.message || "Failed to update category. Please try again.");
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
    
    if (categoryId) {
      fetchCategory();
    }
  }, [admin, token, navigate, categoryId, url]);

  if (initialLoading) {
    return (
      <div className="edit-category">
        <div className="loading">Loading category...</div>
      </div>
    );
  }

  return (
    <div className="edit-category">
      <div className="edit-header">
        <h2>Edit Category</h2>
        <button 
          className="back-btn"
          onClick={() => navigate('/category-list')}
        >
          ← Back to Categories
        </button>
      </div>

      <form onSubmit={onSubmitHandler} className="flex-col">
        <div className="add-img-upload flex-col">
          <p>Category image</p>
          <label htmlFor="image">
            <img
              src={
                image 
                  ? URL.createObjectURL(image) 
                  : currentImage 
                    ? `${url}/images/${currentImage}` 
                    : assets.upload_area
              }
              alt=""
              style={{ 
                maxWidth: '200px', 
                maxHeight: '200px', 
                objectFit: 'cover',
                border: image ? '2px solid #4CAF50' : 'none'
              }}
              onError={(e) => {
                e.target.src = assets.upload_area;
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
                toast.success("New image selected successfully!");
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
              New image: {image.name} ({(image.size / 1024).toFixed(1)} KB)
            </p>
          )}
          {currentImage && !image && (
            <p style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
              Current image: {currentImage}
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
        <div className="form-actions">
          <button 
            type="button" 
            className="cancel-btn" 
            onClick={() => navigate('/category-list')}
            disabled={loading}
          >
            Cancel
          </button>
          <button type="submit" className="update-btn" disabled={loading}>
            {loading ? "UPDATING..." : "UPDATE CATEGORY"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditCategory;
