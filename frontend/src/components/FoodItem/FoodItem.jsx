import React, { useContext } from "react";
import "./FoodItem.css";
import { assets } from "../../assets/assets";
import { StoreContext } from "../../context/StoreContext";

const FoodItem = ({ id, name, price, description, image, stockStatus = "Available", available = true }) => {
  const { cartItems, addToCart, removeFromCart, url } = useContext(StoreContext);
  
  const isOutOfStock = stockStatus === "Out of Stock";
  const isUnavailable = !available;
  const isDisabled = isOutOfStock || isUnavailable;

  return (
    <div className={`food-item ${isDisabled ? 'disabled' : ''}`}>
      <div className="food-item-img-container">
        <img src={image} alt={name} className="food-item-image" />
        {isDisabled ? (
          <div className="disabled-overlay">
            <span>{isOutOfStock ? 'Out of Stock' : 'Unavailable'}</span>
          </div>
        ) : !cartItems[id] ? (
          <img className="add" onClick={() => addToCart(id)} src={assets.add_icon_white} alt="Add" />
        ) : (
          <div className="food-item-counter">
            <img onClick={() => removeFromCart(id)} src={assets.remove_icon_red} alt="Remove" />
            <p>{cartItems[id]}</p>
            <img onClick={() => addToCart(id)} src={assets.add_icon_green} alt="Add" />
          </div>
        )}
      </div>
      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="Rating" />
        </div>
        <p className="food-item-desc">{description}</p>
        <div className="food-item-price-status">
          <p className="food-item-price">₹{price}</p>
          {isDisabled && (
            <span className="status-badge">
              {isOutOfStock ? 'Out of Stock' : 'Unavailable'}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default FoodItem;
