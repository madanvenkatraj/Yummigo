import { createContext, useState, useEffect } from "react";
import { toast } from "react-toastify";
import { food_list as staticFoodList } from "../assets/assets"; // Fallback static data
import axios from "axios";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const [cartItems, setCartItems] = useState({});
  const [token, setToken] = useState(() => {
    // Initialize token from localStorage
    return localStorage.getItem("token") || "";
  });
  const [searchQuery, setSearchQuery] = useState("");
  const url = import.meta.env.VITE_API_BASE || "http://localhost:8081";

  // ✅ Dynamic food list from backend API
  const [food_list, setFoodList] = useState(staticFoodList);
  const [loadingFood, setLoadingFood] = useState(false);

  // Function to fetch food data from backend
  const fetchFoodList = async () => {
    setLoadingFood(true);
    try {
      const response = await axios.get(`${url}/api/food/list`);
      if (response.data.success) {
        // Transform backend data to match frontend format
        const transformedFoodList = response.data.data.map(food => ({
          _id: food.id.toString(), // Convert Long to string for frontend compatibility
          name: food.name,
          image: food.image ? `${url}/images/${food.image}` : food.image, // Add base URL for images
          price: food.price,
          description: food.description,
          category: food.category,
          available: food.available,
          stockStatus: food.stockStatus || "Available"
        }));
        setFoodList(transformedFoodList);
        console.log("✅ Food list updated from backend:", transformedFoodList.length, "items");
      } else {
        console.warn("⚠️ Failed to fetch food list from backend, using static data");
        setFoodList(staticFoodList);
      }
    } catch (error) {
      console.warn("⚠️ Error fetching food list from backend, using static data:", error.message);
      setFoodList(staticFoodList);
    } finally {
      setLoadingFood(false);
    }
  };

  // Update localStorage when token changes
  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
  }, [token]);

  // Fetch food list on component mount and periodically
  useEffect(() => {
    fetchFoodList();
    
    // Refresh food list every 30 seconds to sync with admin changes
    const interval = setInterval(fetchFoodList, 30000);
    
    return () => clearInterval(interval);
  }, [url]);

  const addToCart = async (itemId) => {
    // Check if item is out of stock or unavailable
    const itemInfo = food_list.find((product) => product._id === itemId);
    if (!itemInfo) {
      toast.error("Item not found!");
      return;
    }
    
    if (itemInfo.stockStatus === "Out of Stock") {
      toast.error("This item is out of stock!");
      return;
    }
    
    if (!itemInfo.available) {
      toast.error("This item is currently unavailable!");
      return;
    }

    if (!cartItems[itemId]) {
      setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }

    if (token) {
      toast.success("Item added to cart");
    }
  };

  const removeFromCart = async (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));

    if (token) {
      toast.success("Item removed from cart");
    }
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        let itemInfo = food_list.find((product) => product._id === item);
        totalAmount += itemInfo.price * cartItems[item];
      }
    }
    return totalAmount;
  };

  const contextValue = {
    food_list,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    url,
    token,
    setToken,
    searchQuery,
    setSearchQuery,
    loadingFood,
    fetchFoodList, // Function to manually refresh food list
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
