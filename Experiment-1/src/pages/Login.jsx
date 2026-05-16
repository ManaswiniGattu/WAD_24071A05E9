import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setIsLoggedIn }) {

  const [email, setEmail] = useState("");

  const [password, setPassword] =
    useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {

    e.preventDefault();

    if (
      email.endsWith("@gmail.com") &&
      password.length >= 4
    ) {

      alert("Login Successful");

      setIsLoggedIn(true);

      navigate("/");

    } else {

      alert(
        "Enter a valid Gmail and Password"
      );

    }
  };

  return (

    <div className="container mt-5">

      <div
        className="card p-4 mx-auto shadow"
        style={{ maxWidth: "400px" }}
      >

        <h2 className="text-center mb-4">
          Login
        </h2>

        <form onSubmit={handleLogin}>

          <div className="mb-3">

            <label>Email</label>

            <input
              type="email"
              className="form-control"
              placeholder="Enter Gmail"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
            />

          </div>

          <div className="mb-3">

            <label>Password</label>

            <input
              type="password"
              className="form-control"
              placeholder="Enter Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
            />

          </div>

          <button className="btn btn-success w-100">

            Login

          </button>

        </form>

      </div>

    </div>
  );
}

export default Login;