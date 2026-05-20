import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MobileContainer from "../components/MobileContainer";

function Signup() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {

    localStorage.setItem(
      "user",
      JSON.stringify(form)
    );

    navigate("/account");
  };

  return (
    <MobileContainer>

      <div className="form-page">

        <h2>Create your PopX account</h2>

        <input
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
        />

        <input
          name="phone"
          placeholder="Phone Number"
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email Address"
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <input
          name="company"
          placeholder="Company Name"
          onChange={handleChange}
        />

        <button
          className="primary-btn"
          onClick={handleSubmit}
        >
          Create Account
        </button>

      </div>

    </MobileContainer>
  );
}

export default Signup;