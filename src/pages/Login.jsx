import { useNavigate } from "react-router-dom";
import MobileContainer from "../components/MobileContainer";

function Login() {

  const navigate = useNavigate();

  return (
    <MobileContainer>

      <div className="form-page">

        <h2>Signin to your PopX account</h2>

        <input
          type="email"
          placeholder="Email Address"
        />

        <input
          type="password"
          placeholder="Password"
        />

        <button
          className="primary-btn"
          onClick={() => navigate("/account")}
        >
          Login
        </button>

      </div>

    </MobileContainer>
  );
}

export default Login;