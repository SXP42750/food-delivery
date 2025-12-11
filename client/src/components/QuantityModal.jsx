import { FaTimes } from "react-icons/fa";
export default function QuantityModal({ quantityModal, setQuantityModal, cartItems, setCartItems }) {
  if (!quantityModal) return null;

  const { meal, quantity } = quantityModal;

  const handleQuantityChange = (delta) => {
    setQuantityModal({ ...quantityModal, quantity: Math.max(1, quantity + delta) });
  };

  const handleAddToCart = () => {
    const existing = cartItems.find(item => item.idMeal === meal.idMeal);
    if (existing) {
      setCartItems(cartItems.map(item =>
        item.idMeal === meal.idMeal ? { ...item, quantity: item.quantity + quantity } : item
      ));
    } else {
      setCartItems([...cartItems, { ...meal, quantity }]);
    }
    setQuantityModal(null);
  };
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-3xl w-11/12 md:w-1/2 lg:w-1/3 p-6 relative shadow-2xl animate-fadeIn">
        <button
          className="absolute top-4 right-4 text-gray-600 hover:text-red-500 text-xl"
          onClick={() => setQuantityModal(null)}
        >
          <FaTimes />
        </button>
        <img src={meal.strMealThumb} alt={meal.strMeal} className="w-full h-48 object-cover rounded-2xl mb-4" />
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{meal.strMeal}</h2>
        <p className="text-gray-500 mb-4">{meal.strCategory} • {meal.strArea}</p>

        <div className="flex items-center justify-between mb-4">
          <span className="font-semibold text-gray-700">Quantity</span>
          <div className="flex items-center gap-4">
            <button onClick={() => handleQuantityChange(-1)} className="px-3 py-1 bg-gray-200 rounded-full hover:bg-gray-300">-</button>
            <span className="text-lg font-medium">{quantity}</span>
            <button onClick={() => handleQuantityChange(1)} className="px-3 py-1 bg-gray-200 rounded-full hover:bg-gray-300">+</button>
          </div>
        </div>
        <button
          onClick={handleAddToCart}
          className="w-full py-3 rounded-full font-semibold text-white bg-gradient-to-r from-orange-400 to-red-500 hover:from-orange-500 hover:to-red-600 transition shadow-md"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
