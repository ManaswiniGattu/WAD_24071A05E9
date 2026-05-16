import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Catalogue from "./pages/Catalogue";
import Cart from "./pages/Cart";
import Payment from "./pages/Payment";
import DeliveryTracking from "./pages/DeliveryTracking";

function App() {

  const [cart, setCart] = useState([]);

  const [orders, setOrders] = useState([]);

  const [isLoggedIn, setIsLoggedIn] =
    useState(false);

  const addToCart = (product) => {

    const existingItem = cart.find(
      (item) => item.id === product.id
    );

    if (existingItem) {

      const updatedCart = cart.map((item) =>
        item.id === product.id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      );

      setCart(updatedCart);

    } else {

      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ]);

    }
  };

  const removeFromCart = (id) => {

    setCart(
      cart.filter((item) => item.id !== id)
    );
  };

  const increaseQuantity = (id) => {

    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {

    setCart(
      cart.map((item) =>
        item.id === id &&
        item.quantity > 1
          ? {
              ...item,
              quantity: item.quantity - 1,
            }
          : item
      )
    );
  };

  return (

    <BrowserRouter>

      <div className="app-container">

        <Navbar isLoggedIn={isLoggedIn} />

        <div className="content-wrap">

          <Routes>

            <Route
              path="/"
              element={
                <Home addToCart={addToCart} />
              }
            />

            <Route
              path="/catalogue"
              element={
                <Catalogue addToCart={addToCart} />
              }
            />

            <Route
              path="/login"
              element={
                <Login
                  setIsLoggedIn={setIsLoggedIn}
                />
              }
            />

            <Route
              path="/cart"
              element={
                <ProtectedRoute
                  isLoggedIn={isLoggedIn}
                >
                  <Cart
                    cart={cart}
                    removeFromCart={
                      removeFromCart
                    }
                    increaseQuantity={
                      increaseQuantity
                    }
                    decreaseQuantity={
                      decreaseQuantity
                    }
                  />
                </ProtectedRoute>
              }
            />

            <Route
              path="/payment"
              element={
                <ProtectedRoute
                  isLoggedIn={isLoggedIn}
                >
                  <Payment
                    cart={cart}
                    setCart={setCart}
                    orders={orders}
                    setOrders={setOrders}
                  />
                </ProtectedRoute>
              }
            />

            <Route
              path="/tracking"
              element={
                <ProtectedRoute
                  isLoggedIn={isLoggedIn}
                >
                  <DeliveryTracking
                    orders={orders}
                  />
                </ProtectedRoute>
              }
            />

          </Routes>

        </div>

        <Footer />

      </div>

    </BrowserRouter>
  );
}

export default App;