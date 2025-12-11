
import React, { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

export default function SignUp({ onClose }) {
  const primaryColor = "#ff4d2d";
  const borderColor = "#ddd";

  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("user");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSignUp = () => {
    const newErrors = {};
    if (!formData.fullName) newErrors.fullName = "Full Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.mobile) newErrors.mobile = "Mobile is required";
    if (!formData.password) newErrors.password = "Password is required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const userProfile = {
        ...formData,
        role,
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem("userProfile", JSON.stringify(userProfile));

      setSuccess("Account created successfully! 🎉");
      setFormData({ fullName: "", email: "", mobile: "", password: "" });

      // Automatically close modal after delay
      setTimeout(() => {
        if (onClose) onClose();
      }, 1500);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
      <div
        className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 relative animate-fadeIn"
        style={{ border: `1px solid ${borderColor}` }}
      >
        {/* Close button */}
        <button
          className="absolute top-4 right-4 text-gray-600 hover:text-orange-500 text-xl"
          onClick={onClose}
        >
          ×
        </button>

        <h1 className="text-3xl font-bold mb-2" style={{ color: primaryColor }}>
          FoodBite
        </h1>
        <p className="text-gray-600 mb-6 text-center">
          Create your account to enjoy delicious deliveries
        </p>

        {success && (
          <p className="text-green-600 text-center font-medium mb-3">{success}</p>
        )}

        {/* Full Name */}
        <InputField
          label="Full Name"
          name="fullName"
          placeholder="Enter your Full Name"
          value={formData.fullName}
          onChange={handleChange}
          error={errors.fullName}
        />

        {/* Email */}
        <InputField
          label="Email"
          name="email"
          placeholder="Enter your Email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          type="email"
        />

        {/* Mobile */}
        <InputField
          label="Mobile"
          name="mobile"
          placeholder="Enter your Mobile Number"
          value={formData.mobile}
          onChange={handleChange}
          error={errors.mobile}
          type="tel"
        />

        {/* Password */}
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-1">Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter your Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 pr-10 focus:outline-none focus:border-orange-500 transition"
            />
            <button
              type="button"
              className="absolute right-3 top-2.5 text-gray-500 hover:text-orange-500 transition"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
            </button>
          </div>
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password}</p>
          )}
        </div>

        {/* Role */}
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-1">Role</label>
          <div className="flex gap-2">
            {["user", "owner", "deliveryBoy"].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`flex-1 border rounded-lg px-3 py-2 text-center font-medium transition-all duration-200 transform hover:scale-105 ${
                  role === r
                    ? "bg-orange-500 text-white border-orange-500 shadow-lg"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Sign Up Button */}
        <button
          onClick={handleSignUp}
          className="w-full bg-gradient-to-r from-orange-400 to-red-500 text-white py-3 rounded-full font-semibold hover:from-orange-500 hover:to-red-600 transition mt-4 transform hover:scale-105"
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

function InputField({ label, name, value, onChange, error, type = "text", placeholder }) {
  return (
    <div className="mb-4">
      <label className="block text-gray-700 font-medium mb-1">{label}</label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:border-orange-500 transition"
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
