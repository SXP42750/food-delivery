
// import React, { useState } from "react";
// import { FaMapMarkerAlt, FaSearch, FaTimes, FaShoppingCart } from "react-icons/fa";
// import { useNavigate, Link } from "react-router-dom";

// export default function Navbar({ searchQuery, setSearchQuery, onSignUpClick }) {
//   const [location, setLocation] = useState("Hyderabad");
//   const [isEditingLocation, setIsEditingLocation] = useState(false);
//   const navigate = useNavigate();

//   return (
//     <header className="bg-white shadow-md px-6 py-3 flex flex-col md:flex-row items-center justify-between gap-4 sticky top-0 z-50">
      
//       {/* Logo */}
//       <Link to="/" className="flex items-center gap-2">
//         <h1 className="text-2xl font-bold text-orange-500">RestroBite</h1>
//       </Link>

//       {/* Location & Search */}
//       <div className="flex items-center gap-4 flex-1 max-w-2xl mt-2 md:mt-0">
//         {/* Location */}
//         <div
//           className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 shadow-sm cursor-pointer hover:shadow-md transition-all duration-300 bg-white relative"
//           onClick={() => setIsEditingLocation(true)}
//         >
//           <FaMapMarkerAlt className="text-red-500 text-lg md:text-xl" />
//           {isEditingLocation ? (
//             <>
//               <input
//                 type="text"
//                 value={location}
//                 onChange={(e) => setLocation(e.target.value)}
//                 className="outline-none text-gray-700 font-medium"
//                 autoFocus
//               />
//               <FaTimes
//                 className="ml-2 text-gray-400 hover:text-red-500 cursor-pointer"
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   setIsEditingLocation(false);
//                 }}
//               />
//             </>
//           ) : (
//             <span className="font-medium text-gray-700">{location}</span>
//           )}
//         </div>

//         {/* Search */}
//         <div className="flex items-center flex-1 rounded-full px-4 py-2 bg-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
//           <FaSearch className="text-gray-400 text-lg md:text-xl" />
//           <input
//             type="text"
//             placeholder="Search for restaurant or dish"
//             className="flex-1 ml-3 outline-none bg-transparent text-gray-700 placeholder-gray-400"
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//           />
//         </div>
//       </div>

//       {/* Buttons */}
//       <div className="flex gap-3 mt-2 md:mt-0 items-center">
//         <button
//           onClick={() => navigate("/cart")}
//           className="flex items-center gap-2 px-4 py-2 rounded-full text-white bg-gradient-to-r from-orange-400 to-red-500 hover:from-orange-500 hover:to-red-600 transition duration-300 shadow-lg font-semibold"
//         >
//           <FaShoppingCart />
//           Cart
//         </button>

//         <button
//           onClick={() => navigate("/login")}
//           className="px-4 py-2 rounded-full font-semibold text-orange-500 border border-orange-500 hover:bg-orange-50 transition duration-300 shadow-sm"
//         >
//           Login
//         </button>

//        {/* <button
//           onClick={onSignUpClick}
//           className="px-4 py-2 rounded-full font-semibold text-white bg-gradient-to-r from-orange-400 to-red-500 hover:from-orange-500 hover:to-red-600 transition duration-300 shadow-lg"
//         >
//           Sign Up
//         </button> */}

//         <button
//           onClick={() => navigate ("/account")}
//           className="px-4 py-2 rounded-full font-semibold text-white bg-gradient-to-r from-orange-400 to-red-500 hover:from-orange-500 hover:to-red-600 transition duration-300 shadow-lg"
//           >
//           Profile
//         </button>
//       </div>
//     </header>
//   );
// }


// new one 

// src/components/Navbar.jsx
import React, { useState, useEffect } from "react";
import {
  FaMapMarkerAlt,
  FaSearch,
  FaTimes,
  FaShoppingCart,
} from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar({ searchQuery, setSearchQuery }) {
  const [location, setLocation] = useState("Hyderabad");
  const [isEditingLocation, setIsEditingLocation] = useState(false);
  const [user, setUser] = useState(null); // ✅ for login/profile

  const navigate = useNavigate();
  const { cartItems } = useCart();

  // ✅ calculate cart item count
  const cartCount = cartItems.reduce(
    (acc, item) => acc + (item.quantity || 0),
    0
  );

  // ✅ read user from localStorage on first render
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (err) {
        console.error("Error parsing user from localStorage:", err);
        setUser(null);
      }
    }
  }, []);

  return (
    <header className="bg-white shadow-md px-6 py-3 flex flex-col md:flex-row items-center justify-between gap-4 sticky top-0 z-50">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2">
        <h1 className="text-2xl font-bold text-orange-500">RestroBite</h1>
      </Link>

      {/* Location & Search */}
      <div className="flex items-center gap-4 flex-1 max-w-2xl mt-2 md:mt-0">
        {/* Location */}
        <div
          className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 shadow-sm cursor-pointer hover:shadow-md transition-all duration-300 bg-white relative"
          onClick={() => setIsEditingLocation(true)}
        >
          <FaMapMarkerAlt className="text-red-500 text-lg md:text-xl" />
          {isEditingLocation ? (
            <>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="outline-none text-gray-700 font-medium"
                autoFocus
              />
              <FaTimes
                className="ml-2 text-gray-400 hover:text-red-500 cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsEditingLocation(false);
                }}
              />
            </>
          ) : (
            <span className="font-medium text-gray-700">{location}</span>
          )}
        </div>

        {/* Search */}
        <div className="flex items-center flex-1 rounded-full px-4 py-2 bg-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
          <FaSearch className="text-gray-400 text-lg md:text-xl" />
          <input
            type="text"
            placeholder="Search for restaurant or dish"
            className="flex-1 ml-3 outline-none bg-transparent text-gray-700 placeholder-gray-400"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-3 mt-2 md:mt-0 items-center">
        {/* Cart with count */}
        <button
          onClick={() => navigate("/cart")}
          className="flex items-center gap-2 px-4 py-2 rounded-full text-white bg-gradient-to-r from-orange-400 to-red-500 hover:from-orange-500 hover:to-red-600 transition duration-300 shadow-lg font-semibold relative"
        >
          <div className="relative">
            <FaShoppingCart className="text-lg" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </div>
          Cart
        </button>

        {/* Login button → only when NOT logged in */}
        {!user && (
          <button
            onClick={() => navigate("/login")}
            className="px-4 py-2 rounded-full font-semibold text-orange-500 border border-orange-500 hover:bg-orange-50 transition duration-300 shadow-sm"
          >
            Login
          </button>
        )}

        {/* Profile button → only when logged in */}
        {user && (
          <button
            onClick={() => navigate("/account")}
            className="flex items-center gap-2 px-4 py-2 rounded-full font-semibold text-white bg-gradient-to-r from-orange-400 to-red-500 hover:from-orange-500 hover:to-red-600 transition duration-300 shadow-lg"
          >
            {/* Circle with first letter of name */}
            <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold">
              {user?.name?.[0]?.toUpperCase() || "U"}
            </span>
            <span>Profile</span>
          </button>
        )}
      </div>
    </header>
  );
}

