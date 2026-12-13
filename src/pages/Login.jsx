import { useState } from "react";
import { useAuth } from "../auth";
import { useNavigate, useLocation } from "react-router";
function Login() {
  const { login } = useAuth();
  const [name, setName] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button
        onClick={() => {
          login(name);
          navigate(location.state?.from?.pathname || "/movies", {
            replace: true,
          });
        }}
      >
        login
      </button>{" "}
    </div>
  );
}
export default Login;
