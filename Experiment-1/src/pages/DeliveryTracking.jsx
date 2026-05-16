import { useNavigate } from "react-router-dom";

function DeliveryTracking({ orders }) {

  const navigate = useNavigate();

  if (orders.length === 0) {

    return (

      <div className="container mt-5 text-center">

        <div className="card p-5 shadow">

          <h2>Delivery Tracking</h2>

          <h4 className="text-danger mt-4">

            No Active Orders

          </h4>

          <button
            className="btn btn-secondary mt-4"
            onClick={() => navigate(-1)}
          >
            Back
          </button>

        </div>

      </div>
    );
  }

  return (

    <div className="container mt-5">

      <h2 className="text-center mb-5">

        Active Orders

      </h2>

      {orders.map((order) => (

        <div
          className="card p-4 shadow mb-5"
          key={order.id}
        >

          <h4 className="mb-4">

            Order ID: {order.id}

          </h4>

          <table className="table table-bordered">

            <thead className="table-success">

              <tr>

                <th>Product</th>

                <th>Quantity</th>

                <th>Price</th>

              </tr>

            </thead>

            <tbody>

              {order.items.map((item) => (

                <tr key={item.id}>

                  <td>{item.name}</td>

                  <td>{item.quantity}</td>

                  <td>
                    ₹{item.price * item.quantity}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

          <h4 className="text-success text-end">

            Total: ₹{order.total}

          </h4>

          <div className="mt-4">

            <h5>
              Delivery Status:
            </h5>

            <p className="text-primary fs-5">

              {order.status}

            </p>

            <div className="progress">

              <div
                className="progress-bar progress-bar-striped progress-bar-animated"
                style={{ width: "20%" }}
              >
                20%
              </div>

            </div>

          </div>

        </div>

      ))}

      <button
        className="btn btn-secondary"
        onClick={() => navigate(-1)}
      >
        Back
      </button>

    </div>
  );
}

export default DeliveryTracking;