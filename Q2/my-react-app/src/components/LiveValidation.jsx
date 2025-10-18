import { useState } from "react";

export default function LiveValidation() {
  const [email, setEmail] = useState("");
  const isValid = email.includes("@");

  return (
    <div>
      <h3>Live Validation</h3>
      <input
        type="text"
        className="form-control"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <p className={isValid ? "text-success" : "text-danger"}>
        {isValid ? "Valid email" : "Invalid email"}
      </p>
    </div>
  );
}
