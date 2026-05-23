import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {

    if (username === "admin" && password === "1234") {

      localStorage.setItem("isLoggedIn", "true");

      navigate("/dashboard");

    } else {

      alert("Invalid Credentials");

    }
  };

  return (

    <div style={{
      textAlign: "center",
      marginTop: "150px",
      fontFamily: "Arial"
    }}>

      <h1>HMS Login</h1>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{
          padding: "10px",
          margin: "10px",
          width: "250px"
        }}
      />

      <br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{
          padding: "10px",
          margin: "10px",
          width: "250px"
        }}
      />

      <br />

      <button
        onClick={handleLogin}
        style={{
          padding: "10px 20px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Login
      </button>

    </div>
  );
}

export default Login;