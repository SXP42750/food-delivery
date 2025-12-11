
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./styles/App.css";
import FoodDelivery from "./pages/FoodDelivery";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckOutPage"; 
import LoginPage from "./pages/LoginPage";
import SignUp from "./pages/SignUpPage";
import PaymentPage from "./pages/PaymentPage";
import OrderSuccess from "./pages/OrderSuccess";
import AccountPage from "./pages/AccountPage";

function App() {
  const [cartItems, setCartItems] = useState([]);

  return (
    <Router>
      <Routes>
        {/* Home / Menu Page / Account*/}
        <Route
          path="/"
          element={<FoodDelivery cartItems={cartItems} setCartItems={setCartItems} />}
        />
        <Route path="/account" element={<AccountPage />} />

        {/* Cart Page */}
        <Route
          path="/cart"
          element={<CartPage cartItems={cartItems} setCartItems={setCartItems} />}
        />

        {/* Checkout Page */}
        <Route
          path="/checkout"
          element={<CheckoutPage cartItems={cartItems} setCartItems={setCartItems} />}
        />

        {/* Auth Pages */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUp />} />

        {/* Payment and Order Success */}
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/order-success" element={<OrderSuccess />} />
      </Routes>
    </Router>
  );
}

export default App;
