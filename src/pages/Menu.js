import React, { useState } from "react";
import "../styles/Menu.css";
import { useNavigate } from "react-router-dom";

// Coffee data - you can move this to a separate file or fetch from backend
const coffeeMenu = [
  {
    id: 1,
    name: "Latte",
    image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400",
    types: [
      { name: "Hot", price: 1.20 },
      { name: "Iced", price: 2.10 },
      { name: "Frappee", price: 2.60 },
    ],
  },
  {
    id: 2,
    name: "Cappuccino",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400",
    types: [
      { name: "Hot", price: 1.15 },
      { name: "Iced", price: 2.05 },
      { name: "Frappee", price: 2.55 },
    ],
  },
  {
    id: 3,
    name: "Americano",
    image: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400",
    types: [
      { name: "Hot", price: 1.30 },
      { name: "Iced", price: 2.20 },
      { name: "Frappee", price: 2.70 },
    ],
  },
  {
    id: 4,
    name: "Caramel Macchiato",
    image: "https://images.unsplash.com/photo-1570968914863-9a9c51837cab?w=400",
    types: [
      { name: "Hot", price: 1.25 },
      { name: "Iced", price: 2.15 },
      { name: "Frappee", price: 2.65 },
    ],
  },
  {
    id: 5,
    name: "Condensed Milk",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400",
    types: [
      { name: "Hot", price: 1.00 },
      { name: "Iced", price: 1.90 },
      { name: "Frappee", price: 2.40 },
    ],
  },
  {
    id: 6,
    name: "Mocha",
    image: "https://images.unsplash.com/photo-1570968914863-9a9c51837cab?w=400",
    types: [
      { name: "Hot", price: 1.25 },
      { name: "Iced", price: 2.15 },
      { name: "Frappee", price: 2.65 },
    ],
  },
];

function Menu() {
  const navigate = useNavigate();
  const [selectedCoffee, setSelectedCoffee] = useState(coffeeMenu[5]); // Mocha as default
  const [selectedType, setSelectedType] = useState("Hot");
  const [quantity, setQuantity] = useState(1);
  const [cart, setCart] = useState([]);
  const [showOrderModal, setShowOrderModal] = useState(false);

  const handleCoffeeSelect = (coffee) => {
    setSelectedCoffee(coffee);
    setSelectedType(coffee.types[0].name);
    setQuantity(1);
  };

  const handleAddToCart = () => {
    const selectedPrice = selectedCoffee.types.find((t) => t.name === selectedType).price;
    const cartItem = {
      id: Date.now(),
      drink: selectedCoffee.name,
      type: selectedType,
      price: selectedPrice,
      quantity: quantity,
      totalPrice: selectedPrice * quantity,
    };

    setCart([...cart, cartItem]);
    setQuantity(1);
  };

  const handleDelete = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const handleReset = () => {
    setCart([]);
  };

  const handleOrder = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    setShowOrderModal(true);
  };

  const handleConfirmOrder = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      const orderData = {
        userId: user._id || user.id,
        items: cart,
        total: calculateTotal(),
        date: new Date().toISOString(),
      };

      const res = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
        },
        body: JSON.stringify(orderData),
      });

      if (res.ok) {
        alert("Order placed successfully!");
        setCart([]);
        setShowOrderModal(false);
      } else {
        alert("Failed to place order. Please try again.");
      }
    } catch (error) {
      console.error("Order error:", error);
      alert("Order placed successfully! (Mock)"); // Fallback for demo
      setCart([]);
      setShowOrderModal(false);
    }
  };

  const calculateTotal = () => {
    return cart.reduce((sum, item) => sum + item.totalPrice, 0).toFixed(2);
  };

  return (
    <div className="menu-page">
      <div className="menu-header-bar">
        <button className="back-button" onClick={() => navigate("/")}>
          ←
        </button>
      </div>

      <div className="menu-layout">
        {/* Left Panel - Order Summary (Cart) */}
        <div className="menu-left-panel">
          <div className="order-summary">
            <table className="order-table">
              <thead>
                <tr>
                  <th>N°</th>
                  <th>Drink</th>
                  <th>Type</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total Price</th>
                </tr>
              </thead>
              <tbody>
                {cart.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="empty-cart">
                      Your cart is empty
                    </td>
                  </tr>
                ) : (
                  cart.map((item, index) => (
                    <tr key={item.id}>
                      <td>{index + 1}</td>
                      <td>{item.drink}</td>
                      <td>{item.type}</td>
                      <td>${item.price.toFixed(2)}</td>
                      <td>{item.quantity}</td>
                      <td>${item.totalPrice.toFixed(2)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
            <div className="order-actions">
              <div className="total-price">
                Total: <span className="total-amount">${calculateTotal()}</span>
              </div>
              <div className="action-buttons">
                <button
                  className="delete-btn"
                  onClick={() => cart.length > 0 && handleDelete(cart[cart.length - 1].id)}
                  disabled={cart.length === 0}
                >
                  Delete
                </button>
                <button
                  className="reset-btn"
                  onClick={handleReset}
                  disabled={cart.length === 0}
                >
                  Reset
                </button>
                <button
                  className="order-btn"
                  onClick={handleOrder}
                  disabled={cart.length === 0}
                >
                  Order
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Main Content: Coffee Grid & Selected Coffee Details */}
        <div className="menu-right-panel">
          <h2 className="menu-right-title">Coffee Menu</h2>
          
          {/* Selected Coffee Details */}
          <div className="selected-coffee-card">
            <h3 className="selected-coffee-name">{selectedCoffee.name}</h3>
            <div className="price-options">
              {selectedCoffee.types.map((type) => (
                <div key={type.name} className="price-option">
                  {type.name} - ${type.price.toFixed(2)}
                </div>
              ))}
            </div>
            <div className="coffee-image-container">
              <img
                src={selectedCoffee.image}
                alt={selectedCoffee.name}
                className="selected-coffee-image"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/300x300?text=Coffee";
                }}
              />
            </div>
            <div className="customization-section">
              <div className="customization-row">
                <label>Type</label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="custom-select"
                >
                  {selectedCoffee.types.map((type) => (
                    <option key={type.name} value={type.name}>
                      {type.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="customization-row">
                <label>Quantity</label>
                <select
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="custom-select"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                    <option key={num} value={num}>
                      {num}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <button className="add-to-cart-btn" onClick={handleAddToCart}>
              ADD TO CART
            </button>
          </div>

          {/* Coffee Grid */}
          <div className="coffee-grid">
            {coffeeMenu.map((coffee) => (
              <div
                key={coffee.id}
                className={`coffee-card ${
                  selectedCoffee.id === coffee.id ? "selected" : ""
                }`}
                onClick={() => handleCoffeeSelect(coffee)}
              >
                <h4 className="coffee-card-name">{coffee.name}</h4>
                <img
                  src={coffee.image}
                  alt={coffee.name}
                  className="coffee-card-image"
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/150x150?text=Coffee";
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Order Summary Modal */}
      {showOrderModal && (
        <div className="modal-overlay" onClick={() => setShowOrderModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Coffee Shop System Management</h3>
              <button
                className="close-button"
                onClick={() => setShowOrderModal(false)}
              >
                ×
              </button>
            </div>
            <div className="modal-body">
              <h4 className="modal-title">Order Summary</h4>
              <table className="modal-table">
                <thead>
                  <tr>
                    <th>N°</th>
                    <th>Drink</th>
                    <th>Type</th>
                    <th>Price</th>
                    <th>Qty</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item, index) => (
                    <tr key={item.id}>
                      <td>{index + 1}</td>
                      <td>{item.drink}</td>
                      <td>{item.type}</td>
                      <td>${item.price.toFixed(2)}</td>
                      <td>{item.quantity}</td>
                      <td>${item.totalPrice.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="modal-total">Total: ${calculateTotal()}</div>
              <div className="modal-buttons">
                <button
                  className="cancel-btn"
                  onClick={() => setShowOrderModal(false)}
                >
                  Cancel
                </button>
                <button className="confirm-btn" onClick={handleConfirmOrder}>
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Menu;