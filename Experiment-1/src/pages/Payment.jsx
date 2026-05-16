import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Payment({
  cart,
  setCart,
  orders,
  setOrders,
}) {

  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] =
    useState("");

  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  const handlePayment = (e) => {

    e.preventDefault();

    if (paymentMethod === "") {
      alert("Select Payment Method");
      return;
    }

    const newOrder = {
      id: Date.now(),
      items: cart,
      total: totalPrice,
      status: "Out for Delivery",
    };

    setOrders([...orders, newOrder]);

    setCart([]);

    if (paymentMethod === "cod") {

      alert(
        "Order Placed Successfully"
      );

    } else {

      alert(
        "Online Payment Successful"
      );

    }

    navigate("/tracking");
  };

  return (

    <div className="container mt-5">

      <div
        className="card p-4 mx-auto shadow"
        style={{ maxWidth: "500px" }}
      >

        <h2 className="text-center mb-4">
          Payment Page
        </h2>

        <h4 className="text-success text-center">

          Total Amount: ₹{totalPrice}

        </h4>

        <form onSubmit={handlePayment}>

          <div className="mt-4">

            <div className="form-check">

              <input
                type="radio"
                className="form-check-input"
                value="cod"
                name="payment"
                onChange={(e) =>
                  setPaymentMethod(
                    e.target.value
                  )
                }
              />

              <label className="form-check-label">
                Cash on Delivery
              </label>

            </div>

            <div className="form-check">

              <input
                type="radio"
                className="form-check-input"
                value="online"
                name="payment"
                onChange={(e) =>
                  setPaymentMethod(
                    e.target.value
                  )
                }
              />

              <label className="form-check-label">
                Online Payment
              </label>

            </div>

          </div>

          {paymentMethod === "online" && (

            <div className="mt-4">

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Card Number"
              />

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Card Holder Name"
              />

              <input
                type="password"
                className="form-control mb-3"
                placeholder="CVV"
              />

            </div>

          )}

          <button className="btn btn-success w-100 mt-4">

            Pay Now

          </button>

        </form>

        <button
          className="btn btn-secondary mt-3"
          onClick={() => navigate(-1)}
        >
          Back
        </button>

      </div>

    </div>
  );
}

export default Payment;