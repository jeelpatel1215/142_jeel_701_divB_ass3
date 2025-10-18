import { useState } from "react";

export default function ConditionalRendering() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <div>
      <h3>Conditional Rendering Example</h3>
      {isLoggedIn ? <p>Welcome User!</p> : <p>Please log in.</p>}
      <button onClick={() => setIsLoggedIn(!isLoggedIn)} className="btn btn-primary mt-2">
        Toggle Login
      </button>
    </div>
  );
}
