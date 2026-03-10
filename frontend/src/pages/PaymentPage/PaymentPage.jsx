// PaymentPage.jsx
import React, { useContext, useState } from "react";
import "./PaymentPage.css";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

// ✅ Import images from assets
import paytm from "../../assets/paytm.png";
import amazonpay from "../../assets/amazonpay.png";
import gpay from "../../assets/gpay.png";

const PaymentPage = () => {
  const { cartItems, food_list, getTotalCartAmount, token, url, setCartItems } =
    useContext(StoreContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);

  // Get address from navigation state
  const address = location.state?.address;

  const handlePayment = async () => {
    if (!token) {
      toast.error("Please login first");
      navigate("/");
      return;
    }

    if (getTotalCartAmount() === 0) {
      toast.error("Cart is empty");
      navigate("/cart");
      return;
    }

    if (!address) {
      toast.error("Address information is missing");
      navigate("/order");
      return;
    }

    setLoading(true);

    try {
      // Extract user ID from token
      const userId = token.replace("token_", "");

      // Prepare order items
      const items = food_list
        .filter((item) => cartItems[item._id] > 0)
        .map((item) => ({
          foodId: item._id,
          name: item.name,
          quantity: cartItems[item._id],
          price: item.price,
        }));

      // Create order data
      const orderData = {
        userId: userId,
        amount: getTotalCartAmount() + 40, // Including delivery fee
        address: `${address.street}, ${address.city}, ${address.state} ${address.zipcode}, ${address.country}`,
        items: items,
        // Detailed delivery information
        customerName: `${address.firstName} ${address.lastName}`,
        phoneNumber: address.phone,
        street: address.street,
        city: address.city,
        state: address.state,
        zipCode: address.zipcode,
        country: address.country,
      };

      // Create order in database
      const response = await axios.post(`${url}/api/order/create`, orderData, {
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
      });

      if (response.data.success) {
        const orderId = response.data.orderId;
        toast.success(
          `Order #${orderId} placed successfully! Redirecting to your orders...`
        );

        // Clear cart
        setCartItems({});

        // Navigate to orders page after a short delay
        setTimeout(() => {
          navigate("/myorders");
        }, 2000);
      } else {
        toast.error(response.data.message || "Failed to place order");
      }
    } catch (error) {
      console.error("Order creation error:", error);
      if (error.response) {
        toast.error(error.response.data?.message || "Failed to place order");
      } else {
        toast.error("Network error. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="payment-page">
      <h2>Payment details</h2>

      <div className="payment-container">
        {/* Payment Form */}
        <div className="payment-form">
          <div className="payment-methods">
            <img src={gpay} alt="Gpay" />
            <img src={paytm} alt="Paytm" />
            <img src={amazonpay} alt="Amazon Pay" />
          </div>

          <input type="text" placeholder="Card number" />
          <div className="multi-input">
            <input type="text" placeholder="Valid Thru (MM/YY)" />
            <input type="text" placeholder="CVV" />
          </div>
          <input type="text" placeholder="Card holder name" />
          <label className="checkbox">
            <input type="checkbox" /> Save card detail?
          </label>

          <button
            className="pay-btn"
            onClick={handlePayment}
            disabled={loading}
          >
            {loading ? "Processing..." : "Pay now"}
          </button>
        </div>

        {/* Order Summary */}
        <div className="order-summary">
          <h3>Your order list</h3>
          {food_list.map((item) =>
            cartItems[item._id] > 0 ? (
              <div className="order-item" key={item._id}>
                <div>
                  <p>{item.name}</p>
                  <span>x{cartItems[item._id]}</span>
                </div>
                <p>₹{item.price * cartItems[item._id]}</p>
              </div>
            ) : null
          )}
          <hr />
          <div className="order-item">
            <div>
              <p>Delivery Fee</p>
            </div>
            <p>₹{getTotalCartAmount() === 0 ? 0 : 40}</p>
          </div>
          <div className="order-total">
            <b>Total:</b>
            <b>₹{getTotalCartAmount() + 40}</b>
          </div>
        </div>
      </div>
      <p className="secure-msg">
        The operation is safe. Payment system is PCI DSS certified.
      </p>
    </div>
  );
};

export default PaymentPage;
