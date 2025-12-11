import React from "react";
import { useNavigate } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";

export default function OrderSuccess() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <FaCheckCircle className="text-green-600 text-6xl mb-4" />
      <h1 className="text-3xl font-bold mb-2">Order Placed Successfully!</h1>
      <p className="text-gray-600 mb-6">
        Thank you for your order. We'll deliver it soon 🚀
      </p>
      <button
        onClick={() => navigate("/")}
        className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition"
      >
        Back to Home
      </button>
    </div>
  );
}



// new one 


// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { FaCheckCircle } from "react-icons/fa";

// export default function OrderSuccess() {
//   const navigate = useNavigate();

//   return (
//     <div className="flex flex-col items-center justify-center h-screen text-center">
//       <FaCheckCircle className="text-red-600 text-6xl mb-4" />
//       <h1 className="text-3xl font-bold mb-2 text-orange-600">
//         Order Placed Successfully!
//       </h1>
//       <p className="text-gray-600 mb-6">
//         Thank you for your order. We'll deliver it soon 🚀
//       </p>
//       <button
//         onClick={() => navigate("/")}
//         className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition"
//       >
//         Back to Home
//       </button>
//     </div>
//   );
// }
