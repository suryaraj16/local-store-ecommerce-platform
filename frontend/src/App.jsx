import "./App.css";

import { useState } from "react";

import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {

  const [cartItems, setCartItems] = useState([]);
  const [currentPage, setCurrentPage] = useState("home");

  const addToCart = (product) => {

    const existingItem = cartItems.find(
      (item) => item._id === product._id
    );

    if (existingItem) {

      const updatedCart = cartItems.map((item) =>
        item._id === product._id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

      setCartItems(updatedCart);

    } else {

      setCartItems([
        ...cartItems,
        {
          ...product,
          quantity: 1,
        },
      ]);
    }

    setCurrentPage("cart");
  };

  const removeFromCart = (id) => {

    const updatedCart = cartItems.filter(
      (item) => item._id !== id
    );

    setCartItems(updatedCart);
  };

  return (
    <div>

      {
        currentPage === "home" && (
          <Home
            addToCart={addToCart}
            goToCart={() => setCurrentPage("cart")}
            goToLogin={() => setCurrentPage("login")}
          />
        )
      }

      {
        currentPage === "cart" && (
          <Cart
            cartItems={cartItems}
            removeFromCart={removeFromCart}
            goToHome={() => setCurrentPage("home")}
          />
        )
      }

      {
        currentPage === "login" && (
          <Login
            goToHome={() => setCurrentPage("home")}
          />
        )
      }

      {
        currentPage === "register" && (
          <Register />
        )
      }

    </div>
  );
}

export default App;