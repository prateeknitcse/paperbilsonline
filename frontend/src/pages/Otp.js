import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

function Otp() {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
  const mobile = localStorage.getItem("mobile");

  const verifyOtp = async () => {
  if (!otp) {
    alert("Enter OTP");
    return;
  }

  try {
    const res = await API.post("/auth/verify-otp", { mobile, otp });
    localStorage.setItem("token", res.data.token);
    navigate("/dashboard");
  } catch (err) {
    alert("Invalid OTP");
  }
};


 return (
  <div className="center">
    <div className="card">
      <h2 className="title">Enter OTP</h2>

      <input
        placeholder="Enter OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
      />

      <button onClick={verifyOtp}>Verify</button>
    </div>
  </div>
);

}

export default Otp;
