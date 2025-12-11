
import React, { useState, useEffect, useRef } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import RestaurantCard from "../components/RestaurantCard";
import QuantityModal from "../components/QuantityModal";
import Footer from "../components/Footer";
import BackToTop from "../components/BackToTop";
import SignUp from "../pages/SignUpPage";

export default function FoodDelivery({ cartItems, setCartItems }) {
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [meals, setMeals] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [quantityModal, setQuantityModal] = useState(null);
  const [showSignUp, setShowSignUp] = useState(false);
  const [currentBanner, setCurrentBanner] = useState(0);
  const categoriesRef = useRef(null);
  const navigate = useNavigate();

  const banners = [
    {
      image:
        "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1470&q=80",
      title: "Delicious Meals Delivered To You",
      subtitle: "Explore a wide variety of dishes from all over the world.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=1470&q=80",
      title: "Fresh Ingredients, Great Taste",
      subtitle: "Every dish prepared with the freshest ingredients.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1470&q=80",
      title: "Fast Delivery, Hot Meals",
      subtitle: "Get your favorite meals delivered to your doorstep in no time.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1470&q=80",
      title: "Taste the World",
      subtitle: "Experience global cuisines without leaving your home.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1543353071-087092ec393b?auto=format&fit=crop&w=1470&q=80",
      title: "Special Offers Every Day",
      subtitle: "Delicious meals at irresistible prices.",
    },
  ];

  // Auto-slide banners every 5s
  useEffect(() => {
    const interval = setInterval(
      () => setCurrentBanner((prev) => (prev + 1) % banners.length),
      5000
    );
    return () => clearInterval(interval);
  }, []);

  // Fetch categories
  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
      .then((res) => res.json())
      .then((data) =>
        setCategories([
          { strCategory: "All", strCategoryThumb: "" },
          ...data.categories,
        ])
      );
  }, []);

  // Fetch meals
  useEffect(() => {
    const url =
      activeCategory === "All"
        ? "https://www.themealdb.com/api/json/v1/1/search.php?s="
        : `https://www.themealdb.com/api/json/v1/1/filter.php?c=${activeCategory}`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => setMeals(data.meals || []));
  }, [activeCategory]);

  const filteredMeals = meals.filter((meal) =>
    meal.strMeal.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOrderNow = (meal) => setQuantityModal({ meal, quantity: 1 });

  const scrollCategories = (direction) => {
    if (categoriesRef.current) {
      categoriesRef.current.scrollBy({
        left: direction === "left" ? -200 : 200,
        behavior: "smooth",
      });
    }
  };

  const prevBanner = () =>
    setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length);
  const nextBanner = () =>
    setCurrentBanner((prev) => (prev + 1) % banners.length);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Navbar */}
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSignUpClick={() => setShowSignUp(true)}
      />
      {/* Banner */}
      <div className="relative w-full h-60 md:h-72 lg:h-80 rounded-lg overflow-hidden mb-6">
        <img
          src={banners[currentBanner].image}
          alt="Banner"
          className="w-full h-full object-cover transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 opacity-50"></div>

        Arrows
        {/*
        <button
          onClick={prevBanner}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 p-2 rounded-full hover:bg-opacity-80"
        >
          <FaArrowLeft />
        </button>
        <button
          onClick={nextBanner}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 p-2 rounded-full hover:bg-opacity-80"
        >
          <FaArrowRight />
        </button>
        */}
        {/* Text */}
        <div className="absolute inset-0 flex flex-col items-start justify-center px-6 md:px-12 text-white">
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4">
            {banners[currentBanner].title}
          </h1>
          <p className="mb-4 text-sm md:text-lg">
            {banners[currentBanner].subtitle}
          </p>
          <button
            className="bg-white text-red-500 font-semibold px-5 py-2 rounded-full shadow-md hover:scale-105 transition-transform"
            onClick={() => navigate("/cart")}
          >
            Order Now
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="flex items-center gap-2 px-4 py-4 bg-white shadow-sm rounded-md mb-4">
        <button
          onClick={() => scrollCategories("left")}
          className="p-2 rounded-full bg-gray-200 hover:bg-gray-300"
        >
          <FaArrowLeft />
        </button>

        <div
          ref={categoriesRef}
          className="flex gap-4 overflow-x-auto flex-1 scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {categories.map((category) => (
            <button
              key={category.strCategory}
              onClick={() => setActiveCategory(category.strCategory)}
              className={`flex flex-col items-center justify-center gap-1 px-2 py-2 rounded-lg transition-all duration-300 shrink-0 ${
                activeCategory === category.strCategory
                  ? "bg-gradient-to-r from-orange-400 to-red-500 text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {category.strCategoryThumb && (
                <img
                  src={category.strCategoryThumb}
                  alt={category.strCategory}
                  className="w-14 h-14 rounded-full object-cover mb-1 border-2 border-gray-200 hover:border-orange-400 transition-all"
                />
              )}
              <span className="text-sm font-medium">
                {category.strCategory}
              </span>
            </button>
          ))}
        </div>

        <button
          onClick={() => scrollCategories("right")}
          className="p-2 rounded-full bg-gray-200 hover:bg-gray-300"
        >
          <FaArrowRight />
        </button>
      </div>

      {/* Meals Grid */}
      <div className="w-full px-4 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredMeals.map((meal) => (
          <div
            key={meal.idMeal}
            className="transition-transform duration-300 ease-out hover:scale-[1.03]"
          >
            <RestaurantCard meal={meal} handleOrderNow={handleOrderNow} />
          </div>
        ))}
      </div>

      {/* Quantity Modal */}
      {quantityModal && (
        <QuantityModal
          quantityModal={quantityModal}
          setQuantityModal={setQuantityModal}
          cartItems={cartItems}
          setCartItems={setCartItems}
          onConfirm={() => navigate("/cart")}
        />
      )}

      {/* SignUp Modal */}
      {showSignUp && <SignUp onClose={() => setShowSignUp(false)} />}

      <Footer />
      <BackToTop />
    </div>
  );
}
