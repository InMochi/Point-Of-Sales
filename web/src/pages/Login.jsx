import { useState } from "react";
import { Link } from "react-router-dom";
import { login } from "../services/authService";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login({ email, password });

      navigate("/");
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("login gagal cek pasword/email");
    }
  };

  return (
    <div className="min-h-screen bg-red-500 flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 w-96 rounded-xl shadow"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Please Enter your Email"
          className="border w-full p-2 mb-3 rounded"
          required
        />

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Please Enter your Password"
          className="border w-full p-2 mb-4 rounded"
          required
        />

        <button
          type="submit"
          className="bg-blue-500 text-white w-full py-2 rounded"
        >
          Login
        </button>
        <Link to="/register">Register</Link>
      </form>
    </div>
  );
}

export default Login;
