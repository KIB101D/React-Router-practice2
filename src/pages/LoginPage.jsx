import { useNavigate } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate();
  return (
    <div>
      Login Page
      <button onClick={() => navigate("/", { replace: true, state: "logged" })}>
        Log in
      </button>
      <button onClick={() => navigate("/", { replace: true, state: "" })}>
        Forgot login data
      </button>
    </div>
  );
}

export default LoginPage;
