import React, { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const register = async () => {
    try {
      await api.post("/register", {
        name: name,
        email: email,
        password: password,
      });
      alert("Registration successful");
      navigate("/login");
    } catch {
      alert("Registration failed");
    }
  };

  return (
    <div className="container mt-5">
      <h3>Register</h3>

      <input className="form-control mb-2"
        placeholder="Name"
        onChange={(e) => setName(e.target.value)} />

      <input className="form-control mb-2"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)} />

      <input type="password"
        className="form-control mb-2"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)} />

      <button className="btn btn-primary" onClick={register}>
        Register
      </button>
    </div>
  );
}

export default Register;
