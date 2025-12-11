import React from "react";
import { FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function CartPage({ cartItems, setCartItems }) {
  const navigate = useNavigate();

  const handleRemove = (idMeal) => {
    setCartItems(cartItems.filter((item) => item.idMeal !== idMeal));
  };

  const total = cartItems.reduce((sum, item) => sum + item.quantity * 1, 0);

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h2 className="text-2xl font-semibold mb-4">Your Cart is Empty 😕</h2>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-3 bg-gradient-to-r from-orange-400 to-red-500 text-white rounded-full font-semibold hover:from-orange-500 hover:to-red-600 transition"
        >
          Go Back to Menu
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-6">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        Your Cart 🛒
      </h2>

      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-3xl p-6">
        {/* Cart Items */}
        <div className="flex flex-col gap-4 max-h-[60vh] overflow-y-auto">
          {cartItems.map((item) => (
            <div
              key={item.idMeal}
              className="flex justify-between items-center border-b pb-3"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.strMealThumb}
                  alt={item.strMeal}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div>
                  <p className="font-semibold text-gray-800">{item.strMeal}</p>
                  <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                </div>
              </div>
              <button
                onClick={() => handleRemove(item.idMeal)}
                className="text-red-500 hover:text-red-600"
              >
                <FaTimes />
              </button>
            </div>
          ))}
        </div>

        {/* Total Section */}
        <div className="mt-6 flex justify-between font-semibold text-lg text-gray-800">
          <span>Total</span>
          <span>₹{total}</span>
        </div>

        {/* Checkout Button */}
        <button
          onClick={() =>
            navigate("/checkout", { state: { cartItems, total } })
          } // Navigate to CheckoutPage with cart data
          className="w-full mt-6 py-3 rounded-full bg-gradient-to-r from-orange-400 to-red-500 text-white font-semibold hover:from-orange-500 hover:to-red-600 transition"
        >
          Checkout
        </button>
      </div>
    </div>
  );
}
