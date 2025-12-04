import { useAuth } from "../Context/AuthContext";

const Login = () => {
  const { login } = useAuth();

  const handleLogin = () => {
    login({ name: "John Doe", role: "admin" });
  };

  return (
    <div>
      <h2>Login</h2>
      <button onClick={handleLogin}>Login Now</button>
    </div>
  );
};

export default Login;
