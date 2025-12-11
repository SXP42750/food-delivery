import React from "react";
import { useNavigate } from "react-router-dom";

export default function CheckoutPage() {
  const navigate = useNavigate();

  const handleProceedToPayment = () => {
    navigate("/payment");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-6">
      <div className="max-w-2xl w-full bg-white shadow-lg rounded-3xl p-8">
        <h1 className="text-2xl font-bold text-center mb-6">Checkout</h1>

        {/* Delivery Address */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-2">Delivery Address</h2>
          <textarea
            placeholder="Enter your delivery address here..."
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-orange-400 outline-none"
          />
        </div>

        {/* Order Summary */}
        <div className="mb-6 border-t pt-4">
          <h2 className="text-lg font-semibold mb-2">Order Summary</h2>
          <div className="flex justify-between text-gray-700 mb-1">
            <span>Items Total</span>
            <span>₹450</span>
          </div>
          <div className="flex justify-between text-gray-700 mb-1">
            <span>Delivery Charge</span>
            <span>₹30</span>
          </div>
          <div className="flex justify-between font-bold text-lg mt-2">
            <span>Total</span>
            <span>₹480</span>
          </div>
        </div>

        {/* Proceed Button */}
        <button
          onClick={handleProceedToPayment}
          className="w-full bg-gradient-to-r from-orange-400 to-red-500 text-white py-3 rounded-full font-semibold hover:from-orange-500 hover:to-red-600 transition"
        >
          Proceed to Payment
        </button>
      </div>
    </div>
  );
}
