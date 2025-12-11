
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AccountPage() {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Get logged-in user
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (err) {
        console.error("Error parsing user:", err);
      }
    }

    // Get order history
    const storedOrders = localStorage.getItem("orders");
    if (storedOrders) {
      try {
        const parsed = JSON.parse(storedOrders);
        // latest orders first
        setOrders(parsed.slice().reverse());
      } catch (err) {
        console.error("Error parsing orders:", err);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  // small helpers for “Swiggy-like” stats
  const totalOrders = orders.length;
  const totalSpent = orders.reduce(
    (sum, order) => sum + Number(order.total || 0),
    0
  );
  const lastOrderDate =
    orders.length > 0 && orders[0].date
      ? new Date(orders[0].date).toLocaleString()
      : null;

  // If user not logged in
  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
        <h1 className="text-3xl font-bold mb-4">My Account</h1>
        <p className="text-gray-600 mb-6 text-center max-w-md">
          You&apos;re not logged in. Please login to view your profile and order
          history.
        </p>
        <button
          onClick={() => navigate("/login")}
          className="px-6 py-3 rounded-full bg-gradient-to-r from-orange-400 to-red-500 text-white font-semibold hover:from-orange-500 hover:to-red-600 transition"
        >
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f7fb] py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            My Account
          </h1>
          <button
            onClick={handleLogout}
            className="px-5 py-2.5 rounded-full border border-red-500 text-red-500 font-semibold hover:bg-red-50 transition"
          >
            Logout
          </button>
        </div>

        {/* Top section: profile + stats */}
        <div className="grid grid-cols-1 lg:grid-cols-[2fr,3fr] gap-6 mb-8">
          {/* Profile card */}
          <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex gap-4 items-center">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-orange-500/90 flex items-center justify-center text-white text-2xl md:text-3xl font-bold">
              {user.name?.[0]?.toUpperCase() || "U"}
            </div>
            <div className="flex-1">
              <h2 className="text-xl md:text-2xl font-semibold text-gray-900">
                {user.name}
              </h2>
              <p className="text-sm text-gray-600 mt-1">{user.email}</p>
              <p className="text-sm text-gray-600">
                {user.phone ? `+91 ${user.phone}` : "Add your phone number"}
              </p>
              <p className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-green-700 bg-green-50 px-3 py-1 rounded-full">
                ★ FoodBite Member
              </p>
            </div>
          </section>

          {/* Quick stats – Swiggy-style */}
          <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Activity Summary
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-orange-50 rounded-xl p-3 flex flex-col">
                <span className="text-xs text-gray-500">Total Orders</span>
                <span className="mt-1 text-2xl font-bold text-orange-600">
                  {totalOrders}
                </span>
              </div>
              <div className="bg-emerald-50 rounded-xl p-3 flex flex-col">
                <span className="text-xs text-gray-500">Total Spent</span>
                <span className="mt-1 text-2xl font-bold text-emerald-600">
                  ₹{totalSpent.toFixed(2)}
                </span>
              </div>
              <div className="bg-blue-50 rounded-xl p-3 flex flex-col">
                <span className="text-xs text-gray-500">Last Order</span>
                <span className="mt-1 text-sm font-semibold text-blue-700">
                  {lastOrderDate || "No orders yet"}
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* Middle section: saved details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Saved info / like Swiggy's addresses & preferences */}
          <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">
              Saved Details
            </h2>
            <div className="space-y-2 text-sm text-gray-700">
              <p>
                <span className="font-medium">Primary Email:</span> {user.email}
              </p>
              <p>
                <span className="font-medium">Phone:</span>{" "}
                {user.phone ? `+91 ${user.phone}` : "Not added"}
              </p>
              <p>
                <span className="font-medium">Default Address:</span>{" "}
                {user.address || "No address added yet"}
              </p>
              <p className="text-xs text-gray-500 mt-2">
                (You can later extend this section with editing, multiple
                addresses, etc., just like Swiggy.)
              </p>
            </div>
          </section>

          {/* Small “Help / Support” style block */}
          <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">
              Account Settings
            </h2>
            <ul className="space-y-2 text-sm text-orange-600">
              <li className="flex justify-between">
                <span className="text-gray-700">Manage Profile</span>
                <span className="text-xs text-orange-500">Edit</span>
              </li>
              <li className="flex justify-between">
                <span className="text-gray-700">Saved Addresses</span>
                <span className="text-xs text-orange-500">Add New Address</span>
              </li>
              <li className="flex justify-between">
                <span className="text-gray-700">Payment Methods</span>
                <span className="text-xs text-orange-500">Choose Payment Methods</span>
              </li>
            </ul>
          </section>
        </div>

        {/* Order History */}
        <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mb-8">
          <h2 className="text-xl font-semibold mb-3 text-gray-900">
            Order History
          </h2>

          {orders.length === 0 ? (
            <p className="text-gray-600">
              You haven&apos;t placed any orders yet. Start adding items to your
              cart and place an order!
            </p>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="border border-gray-100 rounded-xl p-4 hover:shadow-md transition bg-gray-50"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div>
                      <p className="text-sm text-gray-500">
                        Order ID:{" "}
                        <span className="font-mono font-medium">
                          {order.id}
                        </span>
                      </p>
                      <p className="text-xs text-gray-400">
                        {order.date
                          ? new Date(order.date).toLocaleString()
                          : ""}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-800">
                        Amount: ₹{Number(order.total || 0).toFixed(2)}
                      </p>
                      <p className="text-xs text-green-700 font-medium">
                        Delivered
                      </p>
                    </div>
                  </div>

                  <div className="mt-2">
                    <p className="text-xs uppercase text-gray-500 mb-1">
                      Items
                    </p>
                    <ul className="text-sm text-gray-700 list-disc list-inside space-y-1">
                      {order.items?.map((item) => (
                        <li key={item.idMeal}>
                          {item.strMeal} × {item.quantity}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
