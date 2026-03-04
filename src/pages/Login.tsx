import { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { setUser } = useContext(AppContext);
  const [username, setUsername] = useState<string>("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!username) return;

    const user = { username };
    localStorage.setItem("user", JSON.stringify(user));
    setUser(user);
    navigate("/");
  };

  return (
    <div className="container">
      <h1>Login 🔐</h1>

      <input
        type="text"
        placeholder="Usuario"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <button onClick={handleLogin}>Entrar</button>
    </div>
  );
};

export default Login;