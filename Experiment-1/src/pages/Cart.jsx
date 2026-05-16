import { useNavigate } from "react-router-dom";

function Cart({
  cart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
}) {

  const navigate = useNavigate();

  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  const handlePayment = () => {

    if (cart.length === 0) {
      alert("Cart is Empty");
      return;
    }

    alert(
      `Purchase Confirmed\nTotal Amount: ₹${totalPrice}`
    );

    navigate("/payment");
  };

  return (

    <div className="container mt-5">

      <h2 className="mb-4">
        Shopping Cart
      </h2>

      {cart.length === 0 ? (

        <h4 className="text-danger">
          Cart is Empty
        </h4>

      ) : (

        <>

          <table className="table table-bordered">

            <thead className="table-success">

              <tr>

                <th>Product</th>

                <th>Price</th>

                <th>Quantity</th>

                <th>Total</th>

                <th>Actions</th>

              </tr>

            </thead>

            <tbody>

              {cart.map((item) => (

                <tr key={item.id}>

                  <td>{item.name}</td>

                  <td>₹{item.price}</td>

                  <td>

                    <button
                      className="btn btn-sm btn-danger me-2"
                      onClick={() =>
                        decreaseQuantity(item.id)
                      }
                    >
                      -
                    </button>

                    {item.quantity}

                    <button
                      className="btn btn-sm btn-success ms-2"
                      onClick={() =>
                        increaseQuantity(item.id)
                      }
                    >
                      +
                    </button>

                  </td>

                  <td>
                    ₹{item.price * item.quantity}
                  </td>

                  <td>

                    <button
                      className="btn btn-warning"
                      onClick={() =>
                        removeFromCart(item.id)
                      }
                    >
                      Remove
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

          <h3 className="text-end">
            Total Price: ₹{totalPrice}
          </h3>

          <div className="text-end mt-4">

            <button
              className="btn btn-success btn-lg"
              onClick={handlePayment}
            >
              Pay Now
            </button>

          </div>

        </>

      )}

    </div>
  );
}

export default Cart;