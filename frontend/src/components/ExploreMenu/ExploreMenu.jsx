import React, { useState, useEffect } from "react";
import "./ExploreMenu.css";
import { menu_list } from "../../assets/assets";
import axios from "axios";

const ExploreMenu = ({category, setCategory}) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const url = "http://localhost:8081";

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(`${url}/api/categories`);
        if (response.data.success) {
          setCategories(response.data.data);
        } else {
          console.warn("Failed to fetch categories, using static data");
          setCategories(menu_list);
        }
      } catch (error) {
        console.warn("Error fetching categories, using static data:", error.message);
        setCategories(menu_list);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, [url]);

  if (loading) {
    return (
      <div className="explore-menu" id="explore-menu">
        <h1>Explore our menu</h1>
        <p className="explore-menu-text">
          Choose from a diverse menu featuring a detectable array of dishes. Our
          mission is to satisfy your cravings and elevate your dining experience,
          one delicious meal at a time.
        </p>
        <div className="explore-menu-list">
          <p>Loading categories...</p>
        </div>
        <hr/>
      </div>
    );
  }

  return (
    <div className="explore-menu" id="explore-menu">
      <h1>Explore our menu</h1>
      <p className="explore-menu-text">
        Choose from a diverse menu featuring a detectable array of dishes. Our
        mission is to satisfy your cravings and elevate your dining experience,
        one delicious meal at a time.
      </p>
      <div className="explore-menu-list">
        {categories.map((item, index) => {
          // Handle both backend category format and static menu_list format
          const categoryName = item.name || item.menu_name;
          const categoryImage = item.image ? `${url}/images/${item.image}` : item.menu_image;
          
          return (
            <div 
              onClick={() => setCategory(prev => prev === categoryName ? "All" : categoryName)} 
              key={index} 
              className="explore-menu-list-item"
            >
              <img 
                className={category === categoryName ? "active" : ""} 
                src={categoryImage} 
                alt={categoryName}
                onError={(e) => {
                  // Fallback to static image if backend image fails to load
                  e.target.src = item.menu_image || item.image;
                }}
              />
              <p>{categoryName}</p>
            </div>
          );
        })}
      </div>
      <hr/>
    </div>
  );
};

export default ExploreMenu;
