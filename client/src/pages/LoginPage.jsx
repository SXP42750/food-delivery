
// import React, { useState } from "react";
// import { FcGoogle } from "react-icons/fc";
// import { MdEmail } from "react-icons/md";
// import { FaTimes } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";

// export default function LoginPage({ onClose }) {
//   const [phone, setPhone] = useState("");
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   const handleSendOtp = async (e) => {
//     e.preventDefault();
//     if (!/^\d{10}$/.test(phone)) {
//       alert("Please enter a valid 10-digit phone number.");
//       return;
//     }

//     setLoading(true);
//     try {
//       // Simulate OTP API (replace this with real API/Firebase)
//       await new Promise((res) => setTimeout(res, 1500));
//       alert(`OTP sent successfully to +91 ${phone}`);
//     } catch (err) {
//       alert("Failed to send OTP. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSignUpNavigate = () => {
//     navigate("/signup");
//     if (onClose) onClose();
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
//       <div className="bg-white rounded-xl shadow-xl w-full max-w-md relative p-6 animate-fadeIn">
//         {/* Close Button */}
//         <button
//           onClick={onClose}
//           className="absolute top-4 right-4 text-gray-600 hover:text-orange-500 text-xl"
//         >
//           <FaTimes />
//         </button>

//         <h1 className="text-3xl font-bold mb-6 text-orange-500 text-center">
//           Login
//         </h1>

//         {/* Phone Input */}
//         <form onSubmit={handleSendOtp} className="flex flex-col gap-4">
//           <div className="flex items-center border rounded-lg overflow-hidden">
//             <span className="bg-gray-100 px-3 py-2 text-gray-700 border-r">
//               🇮🇳 +91
//             </span>
//             <input
//               type="tel"
//               placeholder="Enter phone number"
//               value={phone}
//               onChange={(e) => setPhone(e.target.value)}
//               className="flex-1 px-3 py-2 outline-none"
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-orange-500 text-white py-2 rounded-md font-semibold hover:bg-orange-600 transition disabled:opacity-50"
//           >
//             {loading ? "Sending OTP..." : "Send One Time Password"}
//           </button>
//         </form>

//         {/* Divider */}
//         <div className="flex items-center my-4">
//           <div className="flex-1 h-px bg-gray-300"></div>
//           <span className="mx-3 text-gray-500 text-sm">or</span>
//           <div className="flex-1 h-px bg-gray-300"></div>
//         </div>

//         {/* Continue with Email */}
//         <button className="w-full flex items-center justify-center gap-2 border rounded-md py-2 font-medium text-gray-700 hover:bg-gray-100 transition">
//           <MdEmail className="text-orange-500 text-lg" />
//           Continue with Email
//         </button>

//         {/* Google Sign-In */}
//         <button className="w-full flex items-center justify-center gap-2 border rounded-md py-2 mt-3 font-medium text-gray-700 hover:bg-gray-100 transition">
//           <FcGoogle className="text-lg" />
//           Sign in with Google
//         </button>

//         {/* Footer */}
//         <p className="text-center text-sm text-gray-600 mt-5">
//           New to FoodBite?{" "}
//           <button
//             type="button"
//             onClick={handleSignUpNavigate}
//             className="text-orange-500 font-medium hover:underline"
//           >
//             Create account
//           </button>
//         </p>
//       </div>
//     </div>
//   );
// }


// new one 


import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { MdEmail } from "react-icons/md";
import { FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function LoginPage({ onClose }) {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const [showEmailForm, setShowEmailForm] = useState(false); // ✅ to toggle email form
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!/^\d{10}$/.test(phone)) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }

    setLoading(true);
    try {
      // Simulate OTP API (replace this with real API/Firebase)
      await new Promise((res) => setTimeout(res, 1500));
      alert(`OTP sent successfully to +91 ${phone}`);
    } catch (err) {
      alert("Failed to send OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSignUpNavigate = () => {
    navigate("/signup");
    if (onClose) onClose();
  };

  // ✅ when user clicks "Continue with Email"
  const handleEmailClick = () => {
    setShowEmailForm(true);
  };

  // ✅ handle email login (fake login for now)
  const handleEmailLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    // TODO: replace with real API call
    // For now, we just simulate a successful login
    const fakeUser = {
      name: email.split("@")[0], // take part before @ as name
      email,
    };

    localStorage.setItem("user", JSON.stringify(fakeUser));

    alert("Logged in successfully!");

    if (onClose) onClose();
    navigate("/"); // go back to home, navbar will show Profile
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md relative p-6 animate-fadeIn">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-orange-500 text-xl"
        >
          <FaTimes />
        </button>

        <h1 className="text-3xl font-bold mb-6 text-orange-500 text-center">
          Login
        </h1>

        {/* Phone Input */}
        <form onSubmit={handleSendOtp} className="flex flex-col gap-4">
          <div className="flex items-center border rounded-lg overflow-hidden">
            <span className="bg-gray-100 px-3 py-2 text-gray-700 border-r">
              🇮🇳 +91
            </span>
            <input
              type="tel"
              placeholder="Enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="flex-1 px-3 py-2 outline-none"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-500 text-white py-2 rounded-md font-semibold hover:bg-orange-600 transition disabled:opacity-50"
          >
            {loading ? "Sending OTP..." : "Send One Time Password"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-4">
          <div className="flex-1 h-px bg-gray-300"></div>
          <span className="mx-3 text-gray-500 text-sm">or</span>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        {/* Continue with Email */}
        <button
          type="button"
          onClick={handleEmailClick}
          className="w-full flex items-center justify-center gap-2 border rounded-md py-2 font-medium text-gray-700 hover:bg-gray-100 transition"
        >
          <MdEmail className="text-orange-500 text-lg" />
          Continue with Email
        </button>

        {/* ✅ Email Login Form (shown after click) */}
        {showEmailForm && (
          <form
            onSubmit={handleEmailLogin}
            className="mt-4 flex flex-col gap-3 border rounded-lg p-3 bg-gray-50"
          >
            <input
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-3 py-2 rounded-md border outline-none"
              required
            />
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="px-3 py-2 rounded-md border outline-none"
              required
            />
            <button
              type="submit"
              className="w-full bg-orange-500 text-white py-2 rounded-md font-semibold hover:bg-orange-600 transition"
            >
              Login with Email
            </button>
          </form>
        )}

        {/* Google Sign-In (can later hook real Google auth) */}
        <button className="w-full flex items-center justify-center gap-2 border rounded-md py-2 mt-3 font-medium text-gray-700 hover:bg-gray-100 transition">
          <FcGoogle className="text-lg" />
          Sign in with Google
        </button>

        {/* Footer */}
        <p className="text-center text-sm text-gray-600 mt-5">
          New to FoodBite?{" "}
          <button
            type="button"
            onClick={handleSignUpNavigate}
            className="text-orange-500 font-medium hover:underline"
          >
            Create account
          </button>
        </p>
      </div>
    </div>
  );
}
