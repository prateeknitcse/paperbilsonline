import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

function Login() {
  const [mobile, setMobile] = useState("");
  const navigate = useNavigate();

  const sendOtp = async () => {
  if (mobile.length !== 10) {
    alert("Enter valid 10-digit mobile number");
    return;
  }

  try {
    await API.post("/auth/send-otp", { mobile });
    localStorage.setItem("mobile", mobile);
    navigate("/otp");
  } catch (err) {
    alert("Failed to send OTP");
  }
};


    return (
    <div className="center">
      <div className="card">
        <h2 className="title">Login with Mobile</h2>

        <input
          placeholder="Enter Mobile Number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
        />

        <button onClick={sendOtp}>Send OTP</button>
      </div>
    </div>
  );
}

export default Login;
