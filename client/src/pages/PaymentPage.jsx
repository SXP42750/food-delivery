
// // new one
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   FaMoneyBillWave,
//   FaCreditCard,
//   FaUniversity,
//   FaCheckCircle,
// } from "react-icons/fa";

// export default function PaymentPage() {
//   const [selectedMethod, setSelectedMethod] = useState("");
//   const [expanded, setExpanded] = useState(""); // For UPI expansion
//   const [toast, setToast] = useState(null);
//   const navigate = useNavigate();

//   const showToast = (message, variant = "info") => {
//     setToast({ message, variant });
//     setTimeout(() => setToast(null), 2000);
//   };

//   const handleConfirm = () => {
//     if (!selectedMethod) {
//       showToast("Please select a payment method before proceeding!", "error");
//       return;
//     }
//     showToast(`Payment method selected: ${selectedMethod}`, "success");

//     setTimeout(() => navigate("/order-success"), 1200);
//   };

//   const paymentMethods = [
//     {
//       id: "cod",
//       name: "Cash on Delivery",
//       icon: <FaMoneyBillWave className="text-orange-500 text-2xl" />,
//       description: "Pay with cash when your order arrives.",
//     },
//     {
//       id: "card",
//       name: "Credit / Debit Card",
//       icon: <FaCreditCard className="text-red-500 text-2xl" />,
//       description: "Use your Visa, Mastercard, or RuPay card.",
//     },
//     {
//       id: "upi",
//       name: "UPI / Razorpay / Wallets",
//       icon: <FaUniversity className="text-orange-500 text-2xl" />,
//       description: "Pay using Google Pay, PhonePe, or Razorpay.",
//       subOptions: ["Google Pay", "PhonePe", "Paytm", "Razorpay"],
//     },
//   ];

//   const handleClick = (method) => {
//     setSelectedMethod(method.name);

//     if (method.id === "upi") {
//       setExpanded(expanded === "upi" ? "" : "upi");
//     } else {
//       setExpanded(""); // collapse UPI when selecting others
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">

//       {/* Toast message */}
//       {toast && (
//         <div
//           className={`fixed top-5 left-1/2 -translate-x-1/2 px-5 py-3 rounded-lg shadow-lg text-white text-sm
//           ${toast.variant === "error" ? "bg-red-600" : toast.variant === "success" ? "bg-orange-600" : "bg-gray-800"}`}
//         >
//           {toast.message}
//         </div>
//       )}

//       {/* Main white card */}
//       <div className="w-full max-w-2xl bg-white rounded-2xl shadow-md p-6">

//         <h1 className="text-3xl font-bold mb-6 text-center text-gray-900">
//           Select Payment Method
//         </h1>

//         <div className="space-y-4">
//           {paymentMethods.map((method) => {
//             const isSelected = selectedMethod === method.name;
//             const isExpanded = expanded === method.id;

//             return (
//               <div key={method.id}>
                
//                 {/* Main payment row */}
//                 <button
//                   type="button"
//                   onClick={() => handleClick(method)}
//                   className={`w-full flex items-center justify-between rounded-2xl border px-5 py-4 text-left transition
//                   ${
//                     isSelected
//                       ? "border-orange-500 bg-orange-50 shadow-sm"
//                       : "border-gray-300 hover:border-orange-300 bg-white"
//                   }`}
//                 >
//                   <div className="flex items-center gap-4">
//                     {method.icon}
//                     <div>
//                       <h2 className="font-semibold text-gray-900">{method.name}</h2>
//                       <p className="text-sm text-gray-600">{method.description}</p>
//                     </div>
//                   </div>

//                   {isSelected ? (
//                     <FaCheckCircle className="text-orange-500 text-xl" />
//                   ) : (
//                     <span className="inline-block w-4 h-4 rounded-full border border-gray-300" />
//                   )}
//                 </button>

//                 {/* Expandable UPI list */}
//                 {method.subOptions && isExpanded && (
//                   <div className="ml-14 mt-3 space-y-3">
//                     {method.subOptions.map((option) => (
//                       <div
//                         key={option}
//                         className="border border-gray-300 rounded-xl px-4 py-2 bg-gray-50 cursor-pointer hover:bg-gray-100 transition"
//                         onClick={() => {
//                           showToast(`${option} selected`, "success");
//                           setSelectedMethod(option);
//                         }}
//                       >
//                         {option}
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             );
//           })}
//         </div>

//         <button
//           onClick={handleConfirm}
//           className="mt-8 w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-full text-lg transition"
//         >
//           Confirm & Place Order
//         </button>
//       </div>
//     </div>
//   );
// }



import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaMoneyBillWave,
  FaCreditCard,
  FaUniversity,
  FaCheckCircle,
} from "react-icons/fa";

export default function PaymentPage() {
  const [selectedMain, setSelectedMain] = useState("");      // cod / card / upi
  const [expanded, setExpanded] = useState("");              // which section is open
  const [selectedUpi, setSelectedUpi] = useState("");        // googlepay / phonepe etc
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  const showToast = (message, variant = "info") => {
    setToast({ message, variant });
    setTimeout(() => setToast(null), 2000);
  };

  const handleConfirm = () => {
    if (!selectedMain) {
      showToast("Please select a payment method", "error");
      return;
    }

    let finalMethod = "";
    if (selectedMain === "upi" && selectedUpi) {
      finalMethod = `UPI - ${selectedUpi}`;
    } else if (selectedMain === "upi") {
      showToast("Choose a UPI app", "error");
      return;
    } else if (selectedMain === "cod") {
      finalMethod = "Cash on Delivery";
    } else if (selectedMain === "card") {
      finalMethod = "Card";
    }

    showToast(`Payment method: ${finalMethod}`, "success");

    setTimeout(() => {
      navigate("/order-success");
    }, 1200);
  };

  const paymentMethods = [
    {
      id: "cod",
      name: "Cash on Delivery",
      icon: <FaMoneyBillWave className="text-orange-500 text-2xl" />,
      description: "Pay with cash when your order arrives.",
    },
    {
      id: "card",
      name: "Credit / Debit Card",
      icon: <FaCreditCard className="text-red-500 text-2xl" />,
      description: "Use your Visa, Mastercard, or RuPay card.",
    },
    {
      id: "upi",
      name: "UPI / Razorpay / Wallets",
      icon: <FaUniversity className="text-orange-500 text-2xl" />,
      description: "Pay using Google Pay, PhonePe, Paytm or Razorpay.",
    },
  ];

  const upiOptions = [
    { id: "Google Pay", short: "GP" },
    { id: "PhonePe", short: "PP" },
    { id: "Paytm", short: "PT" },
    { id: "Razorpay", short: "RZ" },
  ];

  const handleMainClick = (id) => {
    setSelectedMain(id);
    if (id === "upi") {
      setExpanded(expanded === "upi" ? "" : "upi");
    } else {
      setExpanded("");
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f7] flex items-center justify-center px-4">
      {/* Toast */}
      {toast && (
        <div
          className={`fixed top-5 left-1/2 -translate-x-1/2 px-5 py-3 rounded-xl shadow-lg text-white text-sm md:text-base
          ${
            toast.variant === "error"
              ? "bg-red-600"
              : toast.variant === "success"
              ? "bg-orange-600"
              : "bg-gray-800"
          }`}
        >
          {toast.message}
        </div>
      )}

      {/* Main card */}
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-lg p-6 md:p-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-6 text-center text-gray-900">
          Select Payment Method
        </h1>

        <div className="space-y-4">
          {paymentMethods.map((method) => {
            const isSelected = selectedMain === method.id;
            const isUPI = method.id === "upi";
            const isExpanded = expanded === "upi";

            return (
              <div key={method.id}>
                {/* Main method row */}
                <button
                  type="button"
                  onClick={() => handleMainClick(method.id)}
                  className={`w-full flex items-center justify-between rounded-2xl border px-5 py-4 text-left transition
                  ${
                    isSelected
                      ? "border-orange-500 bg-orange-50 shadow-[0_0_0_1px_rgba(249,115,22,0.1)]"
                      : "border-gray-200 bg-white hover:bg-orange-50/40 hover:border-orange-300"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="shrink-0 p-2 rounded-full bg-orange-50">
                      {method.icon}
                    </div>
                    <div>
                      <h2 className="font-semibold text-gray-900">
                        {method.name}
                      </h2>
                      <p className="text-sm text-gray-600">
                        {method.description}
                      </p>
                    </div>
                  </div>

                  {isSelected ? (
                    <FaCheckCircle className="text-orange-500 text-xl" />
                  ) : (
                    <span className="inline-block w-4 h-4 rounded-full border border-gray-300" />
                  )}
                </button>

                {/* UPI options grid */}
                {isUPI && isExpanded && (
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 pl-3 sm:pl-12 pr-1">
                    {upiOptions.map((opt) => {
                      const active = selectedUpi === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setSelectedUpi(opt.id);
                            setSelectedMain("upi");
                          }}
                          className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-sm md:text-base font-medium transition
                          ${
                            active
                              ? "border-orange-500 bg-white shadow-sm"
                              : "border-gray-200 bg-gray-50 hover:bg-white hover:border-orange-300"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-8 h-8 flex items-center justify-center rounded-full bg-orange-100 text-xs font-semibold text-orange-700">
                              {opt.short}
                            </span>
                            <span className="text-gray-800">{opt.id}</span>
                          </div>
                          {active && (
                            <FaCheckCircle className="text-orange-500 text-lg" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <button
          onClick={handleConfirm}
          className="mt-8 w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-full text-lg transition shadow-md"
        >
          Confirm &amp; Place Order
        </button>
      </div>
    </div>
  );
}
