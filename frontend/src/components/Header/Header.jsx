import React, { useContext, useEffect, useState } from "react";
import "./Header.css";
import { StoreContext } from "../../context/StoreContext";
import axios from "axios";

const Header = () => {
  const { url } = useContext(StoreContext);
  const [headerSettings, setHeaderSettings] = useState({
    headerImage: "header_img.jpg",
    headerTitle: "Order your favourite food here",
    headerDescription: "Choose from a diverse menu featuring a detectable array of dishes crafted with the finest ingredients and culinary expertise. Our mission is to satisfy your cravings and elevate your dining experience, one delicious meal at a time."
  });

  useEffect(() => {
    const fetchHeaderSettings = async () => {
      try {
        const response = await axios.get(`${url}/api/settings`);
        if (response.data.success) {
          const settings = response.data.data;
          setHeaderSettings({
            headerImage: settings.headerImage && settings.headerImage.trim() !== "" ? settings.headerImage : "header_img.jpg",
            headerTitle: settings.headerTitle || "Order your favourite food here",
            headerDescription: settings.headerDescription || "Choose from a diverse menu featuring a detectable array of dishes crafted with the finest ingredients and culinary expertise. Our mission is to satisfy your cravings and elevate your dining experience, one delicious meal at a time."
          });
        }
      } catch (error) {
        console.log("Using default header settings due to API error:", error.message);
        // Keep default values when API fails
      }
    };

    fetchHeaderSettings();
  }, [url]);

  const [imageError, setImageError] = useState(false);

  // Test if the custom image loads successfully
  useEffect(() => {
    if (headerSettings.headerImage && headerSettings.headerImage !== "header_img.jpg") {
      const img = new Image();
      img.onload = () => {
        setImageError(false);
      };
      img.onerror = () => {
        console.log("Custom header image failed to load, using default image");
        setImageError(true);
      };
      img.src = `${url}/images/${headerSettings.headerImage}`;
    } else {
      setImageError(false);
    }
  }, [headerSettings.headerImage, url]);

  // Use default image if there's an error or no custom image
  const currentHeaderImage = imageError || !headerSettings.headerImage || headerSettings.headerImage === "header_img.jpg" 
    ? "header_img.jpg" 
    : headerSettings.headerImage;

  return (
    <div 
      className="header"
      style={{
        background: `url('${url}/images/${currentHeaderImage}') no-repeat`,
        backgroundSize: 'cover',
        backgroundPosition: 'center center'
      }}
    >
      <div className="header-contents">
        <h2>{headerSettings.headerTitle}</h2>
        <p>{headerSettings.headerDescription}</p>
        <button>View Menu</button>
      </div>
    </div>
  );
};

export default Header;
