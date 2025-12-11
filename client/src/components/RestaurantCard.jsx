
// import React from "react";

// const RestaurantCard = ({ meal, handleOrderNow }) => {
//   if (!meal) return null;

//   const { idMeal, strMeal, strCategory, strArea, strMealThumb } = meal;

//   const handleClick = () => {
//     // open detailed meal page in future if needed
//     handleOrderNow(meal);
//   };

//   return (
//     <div
//       onClick={handleClick}
//       className="cursor-pointer bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden border border-transparent hover:border-orange-100"
//     >
//       {/* Image */}
//       <div className="relative">
//         <img
//           src={strMealThumb}
//           alt={strMeal}
//           className="w-full h-48 object-cover"
//         />
//         <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent"></div>

//         {/* Category badge */}
//         <div className="absolute bottom-2 left-2 bg-white/90 text-orange-600 text-sm font-semibold px-2 py-1 rounded-md shadow-sm">
//           🍽️ {strCategory}
//         </div>
//       </div>

//       {/* Info */}
//       <div className="p-4">
//         <h3 className="font-semibold text-lg text-gray-800 truncate">
//           {strMeal}
//         </h3>
//         <p className="text-gray-500 text-sm truncate">{strArea}</p>

//         <div className="flex items-center justify-between mt-3">
//           <button
//             onClick={(e) => {
//               e.stopPropagation();
//               handleOrderNow(meal);
//             }}
//             className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-medium px-4 py-1.5 rounded-full hover:scale-105 transition-transform"
//           >
//             Order Now
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default RestaurantCard;


import React from "react";
import { FaStar } from "react-icons/fa";

const RestaurantCard = ({ meal, handleOrderNow }) => {
  if (!meal) return null;

  const { idMeal, strMeal, strCategory, strArea, strMealThumb } = meal;

  const rating = (Math.random() * (5 - 3.5) + 3.5).toFixed(1); // random 3.5 - 5.0
  const cost = Math.floor(Math.random() * (500 - 150) + 150); // ₹150 - ₹500

  const handleClick = () => {
    handleOrderNow(meal);
  };

  return (
    <div
      onClick={handleClick}
      className="cursor-pointer bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden border border-transparent hover:border-orange-100"
    >
      {/* Image */}
      <div className="relative">
        <img
          src={strMealThumb}
          alt={strMeal}
          className="w-full h-48 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent"></div>

        {/* Category badge */}
        <div className="absolute bottom-2 left-2 bg-white/90 text-orange-600 text-sm font-semibold px-2 py-1 rounded-md shadow-sm">
          🍽️ {strCategory}
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-semibold text-lg text-gray-800 truncate">
          {strMeal}
        </h3>
        <p className="text-gray-500 text-sm truncate">{strArea}</p>

        {/* Rating & Cost */}
        <div className="flex items-center justify-between mt-2">
          {/* Rating */}
          <div className="flex items-center text-yellow-500">
            <FaStar className="mr-1 text-sm" />
            <span className="font-medium text-gray-700">{rating}</span>
          </div>

          {/* Cost */}
          <span className="text-gray-700 font-semibold">₹{cost}</span>
        </div>

        {/* Order Button */}
        <div className="flex items-center justify-between mt-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleOrderNow(meal);
            }}
            className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-medium px-4 py-1.5 rounded-full hover:scale-105 transition-transform"
          >
            Order Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;
